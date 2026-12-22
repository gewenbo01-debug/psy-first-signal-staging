#!/usr/bin/env python3
"""Authorize and fund one dedicated Moon Pass account in a single Staging transaction.

The default plan only reads the release and public invitation. With --send, use
the same private session directory, PSY_STAGING_CLI, PSY_CONFIG_PATH and
MOON_SESSION_PASSWORD as moon_session.py. Configure the owner's native signer
separately as for moon-staging.py. Never pass credentials on the command line.

The delegate UID is permanent. Revocation stops settlement but cannot recover
funds. Use --claim-from for one pending faucet transfer, or pair --incoming-from
with --incoming-nano for an ordinary pending transfer to this owner. The native
claim collects all pending funds from that sender. The amount is checked before
and after submission. Avoid concurrent transfers. After an uncertain result
use moon_session.py status and inspect owner activity. Never resend blindly.
"""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

import moon_session as m
from moon_session import require, uint

FAUCET = 'https://faucet-stg.psy-protocol.xyz'
OPERATORS = frozenset({1690536, 379816, 1428392, 904104, 1952680,
                       248744, 1297320, 773032, 1821608, 510888})
FUND = 1_000_064_000
MAX_FELT = 0xffffffff00000000


def calls(cid, delegate, source):
    result = [
        dict(contract_id=cid, method_name='authorize_moon', inputs=[0, delegate]),
        dict(contract_id=0, method_name='transfer', inputs=[delegate, FUND]),
    ]
    if source is not None:
        result.insert(0, dict(contract_id=0, method_name='claim', inputs=[source]))
    return result


def faucet_inward(source, owner, cp):
    if source is None:
        return 0
    cfg = m.rpc(FAUCET, 'get_psy_faucet_config', [])
    ids = cfg['operator_user_ids']
    require(cfg['enabled'] is True and type(ids) is list and
            source in OPERATORS and source in [uint(n, m.MAX_UID) for n in ids],
            'Faucet operator is not active on Psy Staging.')
    amount = cfg['amount']
    require(isinstance(amount, str) and re.fullmatch('[1-9][0-9]{0,18}', amount)
            and m.inward(source, owner, cp) == int(amount),
            'Expected exactly one pending Staging faucet transfer to this owner.')
    return int(amount)


def owner_cli(wallet, args, filename):
    # Only the external native owner signer receives its own configuration.
    # Session signer, policy, shell startup files and unrelated variables stay out.
    env = dict(wallet.env)
    for name in ('KEYSTORE_PATH', 'WALLET_PASSWORD', 'PRIVATE_KEY'):
        if name in os.environ:
            env[name] = os.environ[name]
    require(bool(env.get('KEYSTORE_PATH')) != bool(env.get('PRIVATE_KEY')),
            'Configure exactly one native owner signer.')
    if env.get('KEYSTORE_PATH'):
        require(Path(env['KEYSTORE_PATH']).is_absolute(), 'Use an absolute owner keystore path.')
    output = wallet.folder / filename
    require(not output.exists() and not output.is_symlink())
    proc = subprocess.run([wallet.cli, *args, '--result-file', str(output)], env=env,
                          stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                          shell=False, cwd=wallet.folder, timeout=300)
    require(proc.returncode == 0, 'Native owner CLI failed. Inspect activity before any retry.')
    return m.load(output)


def claimed_total(owner, source, cp):
    slot = 4 + source * 2
    return m.leaf(owner, cp, 0, slot // 4)[slot % 4]


def live(work, folder, invite, source, expected=None):
    owner, cid, delegate = (invite[k] for k in ('owner', 'cid', 'delegate'))
    marker, receipt = work / 'grant.started', work / 'grant.json'
    require(not any(p.exists() or p.is_symlink() for p in (marker, receipt)),
            'Grant attempt already recorded. Check owner activity and session status.')
    m.protect(work / 'session.json')
    session = m.load(work / 'session.json')
    key = m.public_key(session['key'])
    require(session == dict(owner=owner, cid=cid, key=key)
            and type(session['owner']) is int and type(session['cid']) is int,
            'Wrong session owner or deployment.')
    wallet = m.Wallet(work, folder, owner, cid)
    network, cfg = m.config(folder)
    require(wallet.identity() == key and wallet.lookup(key, cfg, 0) == delegate,
            'The registered SD account or its exact Moon Pass policy does not match.')
    fingerprint = wallet.fingerprint()
    signer = owner_cli(wallet, ['wallet', 'info'], 'owner-info.json')
    owner_key = m.public_key(signer['public_key_hash'])
    require(owner_key != key and wallet.lookup(owner_key, cfg, 1) == owner,
            'The configured native signer does not match the owner.')
    cp = m.checkpoint(cid)
    require(473476 <= cp < m.sd.MAX_U32 - 360, 'Unexpected checkpoint for Moon Pass.')
    require(m.account(owner, cp) == owner_key and m.account(delegate, cp, fingerprint) == key,
            'Staging account identity changed.')
    require(m.leaf(owner, cp, cid, 0) == [0]*4, 'An initial grant already exists.')
    require(m.leaf(delegate, cp, cid, 1) == [0]*4, 'The delegate has already minted.')
    sent = 3 + delegate*2
    require(m.inward(owner, delegate, cp) == 0 and m.leaf(owner, cp, 0, sent//4)[sent%4] == 0,
            'Prior session funding detected. Check status before taking any action.')
    if expected is None:
        incoming = faucet_inward(source, owner, cp)
    else:
        require(wallet.lookup(m.account(source, cp), cfg, 2) == source,
                'Incoming sender is not registered on Psy Staging.')
        incoming = m.inward(source, owner, cp)
        require(incoming == expected, 'Unclaimed amount differs from --incoming-nano.')
    previous = claimed_total(owner, source, cp) if source is not None else 0
    available = m.leaf(owner, cp, 0, 0)[0] + incoming
    require(available <= MAX_FELT, 'The incoming transfer would overflow the owner balance.')
    require(available >= FUND + m.sd.MAX_FEE, 'Insufficient test PSY for funding and the owner fee allowance.')
    bundle = calls(cid, delegate, source)
    file = folder / 'owner-calls.json'
    m.reserve(file, bundle)
    # Exclusive, durable reservation before the only command that can submit.
    m.reserve(marker, dict(checkpoint=cp, calls=bundle, incoming=incoming,
                           previouslyClaimed=previous, policyFingerprint=fingerprint, **invite))
    result = owner_cli(wallet, ['call', *cfg, '--contract-calls-file', str(file),
                                '--wait-until-confirmation'], 'owner-result.json')
    confirmed = uint(result['confirmed_checkpoint'])
    require(result['status'] == 'confirmed' and result['network'] == network
            and uint(result['user_id'], m.MAX_UID) == owner and cp < confirmed,
            'No confirmed owner receipt. Check wallet activity. Do not resend.')
    tx = m.public_key(result['transaction_hash'])
    m.reserve(receipt, dict(transactionHash=tx, confirmedCheckpoint=confirmed, **invite))
    require(m.checkpoint(cid) >= confirmed, 'Coordinator has not confirmed the grant yet.')
    nonce, actual, deadline, start = m.leaf(owner, confirmed, cid, 0)
    require(nonce == 1 and actual == delegate and cp <= start <= confirmed <= deadline
            and deadline == start + 360 and m.inward(owner, delegate, confirmed) == FUND
            and (source is None or (m.inward(source, owner, confirmed) == 0
                 and claimed_total(owner, source, confirmed) == previous + incoming)),
            'Confirmed state differs from the grant plan. Do not resend.')
    return dict(action='grant_confirmed', transactionHash=tx, checkpoint=confirmed,
                nonce=nonce, deadline=deadline, inward=FUND, claimed=incoming, policyFingerprint=fingerprint, **invite)


def run(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument('--owner', required=True, type=int, help='Owner Staging user ID')
    parser.add_argument('--work', required=True, type=Path, help='Private registered Moon session directory')
    parser.add_argument('--claim-from', type=int, metavar='UID', help='Claim one pending faucet transfer first')
    parser.add_argument('--incoming-from', type=int, metavar='UID', help='Registered non-faucet sender to claim from')
    parser.add_argument('--incoming-nano', type=int, metavar='AMOUNT', help='Exact unclaimed amount in nanoPSY')
    parser.add_argument('--send', action='store_true', help='Submit one owner transaction after verification')
    args = parser.parse_args(argv)
    owner, cid = uint(args.owner, m.MAX_UID), m.release()
    work = args.work.expanduser()
    require(work.is_absolute() and not work.is_symlink(), 'Use an absolute private work directory.')
    work = work.resolve(strict=True)
    require(work != m.ROOT and m.ROOT not in work.parents, 'Keep the session outside the project.')
    m.protect(work, directory=True)
    invite = m.load(work / 'invitation.json')
    delegate = uint(invite['delegate'], m.MAX_UID)
    require(invite == dict(cid=cid, owner=owner, delegate=delegate) and delegate != owner
            and type(invite['owner']) is int and type(invite['cid']) is int,
            'Invitation does not match this owner and release.')
    require(args.claim_from is None or args.claim_from in OPERATORS - {owner, delegate},
            'Only a distinct Staging faucet operator can be claimed from.')
    require((args.incoming_from is None) == (args.incoming_nano is None),
            'Use --incoming-from and --incoming-nano together.')
    source = args.claim_from
    if args.incoming_from is not None:
        require(source is None, 'Choose either --claim-from or --incoming-from.')
        source = uint(args.incoming_from, m.MAX_UID)
        uint(args.incoming_nano, MAX_FELT)
        require(source not in OPERATORS and source not in (owner, delegate),
                'Use a distinct non-faucet sender for --incoming-from.')
    require(FUND == m.sd.MAX_FEE, 'Delegate fee policy changed.')
    if not args.send:
        return dict(action='offline_plan', calls=calls(cid, delegate, source),
                    incomingFrom=args.incoming_from, incomingNano=args.incoming_nano,
                    funding=FUND, ownerFeeAllowance=m.sd.MAX_FEE, permanentDelegate=True, **invite)
    with tempfile.TemporaryDirectory() as temp:
        return live(work, Path(temp), invite, source, args.incoming_nano)


if __name__ == '__main__':
    os.umask(0o077)
    try:
        print(json.dumps(dict(network='Psy Staging', **run()), sort_keys=True))
    except m.Stop as error:
        sys.exit(str(error))
    except Exception:
        sys.exit('Unable to verify the grant or receipt. Check owner activity and session status before any retry.')
