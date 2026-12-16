#!/usr/bin/env python3
"""Moon Mirror only. Offline plan by default. Each --send authorizes one native CLI invocation."""
import argparse
import hashlib
from http.client import HTTPException
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
from urllib.request import Request, HTTPRedirectHandler, build_opener

ROOT = Path(__file__).resolve().parents[1]
ARTIFACT = ROOT / 'moon-contract/build/compilation_artifact.json'
ARTIFACT_SHA = 'c05dbcfea4d80b8f7f45895ca7213b456a59d95934f5af49416e69a480b1314b'
CODE_SHA = '5926f169c6dfc49ee3d9e5c2f302cd204b57768851315bac1bc43a60509f5b54'
COORD = 'https://coordinator-stg.psy-protocol.xyz'
SERVICES = 'https://services-stg.psy-protocol.xyz'
REALMS = [f'https://realm{i}-stg.psy-protocol.xyz' for i in range(2)]
PER_REALM = 1 << 20
PINNED = {
    'magic': '0x1337CF514544CF69', 'users_per_realm': PER_REALM,
    'coordinator_configs': [{'id': 0, 'rpc_url': [COORD]}],
    'realm_configs': [{'id': i, 'rpc_url': [url]} for i, url in enumerate(REALMS)],
    'api_services_url': [SERVICES], 'prove_proxy_url': ['https://prove-stg.psy-protocol.xyz'],
}


class Stop(Exception):
    pass


def require(ok, message):
    if not ok:
        raise Stop(message)


def emit(**fields):
    print(json.dumps({'network': 'Psy Staging', **fields}, sort_keys=True), flush=True)


def receipt(path):
    require(path.is_file() and not path.is_symlink(), 'No safe receipt at ' + path.name + '.')
    return json.loads(path.read_bytes())


def positive(n):
    return type(n) is int and n > 0


def digest(value):
    require(isinstance(value, str) and re.fullmatch(r'(?:0x)?[0-9a-fA-F]{64}', value),
            'Malformed 32-byte field.')
    return value.lower()[-64:]


def score(moves):
    require(isinstance(moves, str) and re.fullmatch('[LR-]{12}', moves), 'Expected 12 L/R/- choices.')
    packed = hits = streak = points = 0
    for i, (choice, target) in enumerate(zip(moves, 'LRLLRLRRLLRR')):
        packed |= '-LR'.index(choice) << (2 * i)
        if choice == target:
            points += 100 + 10 * min(3, streak)
            hits += 1
            streak += 1
        else:
            streak = 0
    return dict(packed=packed, catches=hits, points=points, win=hits >= 9)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise Stop('Unexpected Staging redirect.')


def fetch(url, payload=None):
    req = Request(url, data=None if payload is None else json.dumps(payload).encode(),
                  headers={'Content-Type': 'application/json'})
    with build_opener(NoRedirect).open(req, timeout=15) as response:
        return json.load(response)


def rpc(host, method, params):
    data = fetch(host, {'jsonrpc': '2.0', 'id': 1, 'method': 'psy_' + method, 'params': params})
    require(not data.get('error') and data.get('result') is not None, 'Staging read failed: ' + method)
    return data['result']


def checkpoint():
    cp = rpc(COORD, 'get_latest_checkpoint_id', [])
    require(positive(cp), 'Invalid checkpoint.')
    return cp


def leaf(uid, cp, cid, index):
    raw = rpc(REALMS[uid // PER_REALM], 'get_user_contract_state_tree_leaf_hash', [cp, uid, cid, index])
    packed = int(digest(raw), 16)
    return [(packed >> (64 * i)) & ((1 << 64) - 1) for i in range(4)]


def state(uid, cp, cid):
    words = leaf(uid, cp, cid, 0) + leaf(uid, cp, cid, 1)
    number, moves, catches, points, best, wins, played, won = words
    require(number < 2**32 and moves < 2**24 and catches <= 12 and points <= best <= 1500
            and wins <= number and played <= cp and won <= 1, 'Unexpected Moon Mirror state.')
    return words


def deployment(work, uid, wait=False):
    require((work / 'deploy.json').exists(),
            'Missing deploy.json. Inspect wallet activity before considering another deployment.')
    tx = digest(receipt(work / 'deploy.json')['tx_hash'])
    for i in range(20 if wait else 1):
        if i:
            time.sleep(3)
        try:
            item = fetch(SERVICES + '/api/v1/transaction/hash/' + tx).get('data')
        except OSError:
            continue
        if not item:
            continue
        require(item['content_hash'] == tx and item['tx_type'] == 'DeployContract'
                and item['owner_user_id'] == uid, 'Deployment hash, owner or type mismatch.')
        if item['status'] == 'included':
            break
    else:
        raise Stop('Deployment inclusion not observed. Use confirm later with the same --work.')
    cid, cp = item['result']['contract_id'], item['included_checkpoint_id']
    require(positive(cid) and positive(cp), 'Invalid inclusion record.')
    expected = receipt(work / 'ready.json')['deploy_contract']['code_definition']
    now = checkpoint()
    require(now >= cp, 'Coordinator has not reached the inclusion checkpoint.')
    for at in dict.fromkeys([cp, now]):
        live = rpc(COORD, 'get_contract_code_definition', [at, cid])
        require(live == expected and live['state_tree_height'] == 3 and len(live['functions']) == 1,
                'Staging code differs from the deployment file.')
        method = live['functions'][0]
        require([method[k] for k in ('method_id', 'num_inputs', 'num_outputs', 'vm_type')] ==
                [643843111, 2, 0, 1] and hashlib.sha256(bytes(method['code'])).hexdigest() == CODE_SHA,
                'Wrong Moon Mirror method or bytecode.')
    before = state(uid, now, cid)
    emit(action='deployment_verified', uid=uid, contract_id=cid, tx_hash=tx, checkpoint=cp,
         read_checkpoint=now, current_round=before[0], code_sha256=CODE_SHA)
    return cid, before


def native(cli, args, out):
    require(not out.exists() and not out.is_symlink(), 'Result file already exists.')
    # Credentials remain inside the operator-configured native signer.
    proc = subprocess.run([cli, *args, '--result-file', str(out)], stdin=subprocess.DEVNULL,
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    require(proc.returncode == 0, 'Native ' + args[0] + ' failed. Output suppressed. '
            + ('Use confirm before any retry.' if args[0] in ('deploy-contract', 'call') else 'Check signer setup.'))
    return receipt(out)


def preflight(uid, folder):
    cli = os.environ.get('PSY_STAGING_CLI', 'psy_user_cli')
    path = os.environ.get('PSY_CONFIG_PATH')
    require(path, 'Set PSY_CONFIG_PATH to a reviewed Psy Staging configuration.')
    settings = json.loads(Path(path).expanduser().read_bytes())
    name = settings['defaultNetwork']
    net = settings['networks'][name]
    require(all(net.get(k) == v for k, v in PINNED.items()), 'Only pinned Psy Staging is allowed.')
    # Freeze the selected network for both account lookup and submission.
    cfg = folder / 'network.json'
    cfg.write_text(json.dumps({'defaultNetwork': name, 'networks': {name: net}}))
    config = ['--rpc-config', str(cfg)]
    info = native(cli, ['wallet', 'info'], folder / 'wallet-info.json')
    key = digest(info['public_key_hash'])
    account = native(cli, ['get-user-id', *config, '--pub-key', key], folder / 'lookup.json')
    discover = uid is None
    if discover:
        uid = account.get('user_id')
    require(positive(uid) and uid < len(REALMS)*PER_REALM and
            account['status'] == 'registered' and account['user_id'] == uid and
            digest(account['public_key_hash']) == key, 'Signer does not match --uid.')
    cp = checkpoint()
    pilot = rpc(REALMS[uid // PER_REALM], 'get_user_leaf_data', [cp, uid])
    require(pilot['user_id'] == uid and int(digest(pilot['public_key']), 16), 'Unregistered pilot.')
    require(leaf(uid, cp, 0, 0)[0] > 0, 'No test PSY for fees.')
    return (cli, config, uid) if discover else (cli, config)


def submit(work, name, details, cli, args):
    result = work / (name + '.json')
    marker = work / (name + '.started')
    require(not marker.exists() and not result.exists() and not result.is_symlink(),
            'Attempt already recorded. Use confirm. Never resubmit an uncertain transaction.')
    # Reserve this action atomically, including across crashes or simultaneous invocations.
    with marker.open('x') as handle:
        json.dump(details, handle)
        handle.flush()
        os.fsync(handle.fileno())
    return native(cli, args, result)


def confirm_settlement(work, uid, cid, expected):
    name = 'settle-' + str(expected)
    intent = receipt(work / (name + '.started'))
    require(intent['uid'] == uid and intent['contract_id'] == cid and intent['expected_round'] == expected,
            'Attempt belongs to another pilot, contract or round.')
    result = score(intent['moves'])
    path = work / (name + '.json')
    if not path.exists():
        cp = checkpoint()
        observed = state(uid, cp, cid)
        emit(action='receipt_missing', read_checkpoint=cp, current_round=observed[0],
             matching_state=observed[:4] == [expected+1, result['packed'], result['catches'], result['points']])
        raise Stop('No confirmed native receipt. Inspect wallet activity. Do not resend.')
    tx = receipt(path)
    cp = tx['confirmed_checkpoint']
    require(positive(cp) and tx['status'] == 'confirmed' and tx['user_id'] == uid,
            'Native receipt is not confirmed for this pilot.')
    tx_hash = digest(tx['transaction_hash'])
    actual = state(uid, cp, cid)
    win = int(result['win'])
    want = [expected+1, result['packed'], result['catches'], result['points'],
            max(intent['best'], result['points']), intent['wins'] + win, actual[6], win]
    require(actual == want and 0 < actual[6] <= cp, 'Receipt and historical game state disagree.')
    emit(action='settled', uid=uid, contract_id=cid, checkpoint=cp, transaction_hash=tx_hash,
         round=expected+1, best=actual[4], wins=actual[5], **result)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument('action', choices=['plan', 'deploy', 'confirm', 'settle'], nargs='?', default='plan')
    parser.add_argument('--uid', type=int)
    parser.add_argument('--work', type=Path, help='Dedicated receipt directory outside the source and site.')
    parser.add_argument('--expected-round', type=int, help='Current round before settlement.')
    parser.add_argument('--moves', help='12 L/R/- choices. Use --moves=------------ for all timeouts.')
    parser.add_argument('--send', action='store_true', help='Authorize one deploy or one settlement.')
    args = parser.parse_args(argv)
    action, uid, n = args.action, args.uid, args.expected_round
    require(not args.send or action in ('deploy', 'settle'), 'Only deploy or settle accepts --send.')
    require(n is None or 0 <= n < 2**32-1, 'Invalid expected round.')
    require(action != 'deploy' or (n is None and args.moves is None), 'Deploy takes no moves or round.')
    require(action != 'confirm' or args.moves is None, 'Confirm reads the stored attempt.')
    require(action != 'settle' or (n is not None and args.moves is not None), 'Specify --moves and --expected-round.')
    artifact = ARTIFACT.read_bytes()
    require(hashlib.sha256(artifact).hexdigest() == ARTIFACT_SHA, 'Unreviewed compilation artifact.')
    moves = score(args.moves) if args.moves is not None else {}
    if not args.send and action != 'confirm':
        emit(action='offline_plan', operation=action, artifact_sha256=ARTIFACT_SHA, method='settle_moon',
             expected_round=n, **moves)
        return
    require(positive(uid) and uid < 2*PER_REALM and args.work, 'Provide --uid and --work.')
    work = args.work.expanduser().resolve()
    require(work != ROOT and ROOT not in work.parents, 'Keep --work outside the starter and public site.')
    if action == 'deploy':
        work.mkdir(mode=0o700, parents=True, exist_ok=True)
        require(not any(work.iterdir()), 'Deploy requires an empty directory. Use confirm for an existing attempt.')
    else:
        cid, before = deployment(work, uid)
        if action == 'confirm':
            if n is not None:
                confirm_settlement(work, uid, cid, n)
            return
        require(before[0] == n, 'Stale round. Check the deployment and last settlement.')
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        cli, config = preflight(uid, folder)
        if action == 'deploy':
            source = folder / 'compilation_artifact.json'
            source.write_bytes(artifact)
            args = ['deploy-contract', *config, '--contract-path', str(source),
                    '--output-path', str(work / 'ready.json'), '--is-deploy', '--user-id', str(uid)]
            tx = submit(work, 'deploy', {'uid': uid, 'sha256': ARTIFACT_SHA}, cli, args)
            emit(action='deploy_submitted', uid=uid, tx_hash=digest(tx['tx_hash']))
            deployment(work, uid, wait=True)
        else:
            intent = dict(uid=uid, contract_id=cid, expected_round=n, moves=args.moves,
                          best=before[4], wins=before[5])
            call = ['call', *config, '--contract-id', str(cid), '--method-name', 'settle_moon',
                    '--inputs', json.dumps([n, moves['packed']]), '--wait-until-confirmation']
            submit(work, 'settle-' + str(n), intent, cli, call)
            confirm_settlement(work, uid, cid, n)


if __name__ == '__main__':
    os.umask(0o077)
    try:
        main()
    except Stop as exc:
        sys.exit(str(exc))
    except (OSError, HTTPException, ValueError, KeyError, TypeError, IndexError, OverflowError, AttributeError):
        sys.exit('Could not verify configuration, RPC response or receipt. Use confirm before any retry.')
