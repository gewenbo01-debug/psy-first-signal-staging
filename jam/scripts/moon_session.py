#!/usr/bin/env python3
"""Manage a dedicated Moon Pass SD wallet on Psy Staging.

From a private terminal, set PSY_STAGING_CLI to the absolute mcp-16 executable,
PSY_CONFIG_PATH to the Staging configuration, and MOON_SESSION_PASSWORD to an
independent session password. Keep --work outside the project and back it up.
Only invitation.json is meant for the public site. Never use an owner's key.

create, register and settle print offline plans unless --send is present.
create --send creates an encrypted wallet locally. register --send submits
registration once. status looks up registration and prepares the invitation.
settle --file REQUEST --send claims inbound test PSY and settles both replays
in one transaction. confirm only reads the recorded attempt and public state.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import select
import signal
import stat
import subprocess
import sys
import tempfile
import termios
import time
from urllib.request import Request, HTTPRedirectHandler, build_opener

import moon_policy as sd

ROOT = Path(__file__).resolve().parents[1]
PASS = ROOT / 'moon-pass'
URL = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#moon-mirror?pass='
SCHEMA = 'psy.moon-pass.v1'
MAX_UID = 2**21 - 1
DEPLOYED = 473476
ARTIFACT = '761b1a31664b2dbdff1b26770aec3c526680574cba7af8d5931b589878b74327'
MANIFEST = 'c73eb9469f18dd54533ba9bc98a932c19b6c82c428cb5888bca66bc6b7b1c272'
METHODS = {'authorize_moon': 3901050046, 'revoke_moon': 2984929841, 'settle_moon_pass': sd.SETTLE}
PROGRAM = {
    3901050046: (2, 'db42b8d9cf03fd27e8ca2ff4904c3d918af25a3f7b63c0bd7991135f9a8dfae8'),
    2984929841: (1, 'a1b553d5d9e94c5cc5437de5b6eadfe84e3a6b191e9884266c45729df3391f6e'),
    sd.SETTLE: (4, '673b99a921ba1d690c1df1bff51a568f70e4428cd4b9d1ae7f708f820f77ec42'),
}


def host(service):
    return f'https://{service}-stg.psy-protocol.xyz'


COORD = host('coordinator')
REALMS = [host('realm0'), host('realm1')]
NETWORK = {
    'magic': '0x1337CF514544CF69', 'users_per_realm': 2**20,
    'global_user_tree_height': 32, 'realm_user_tree_height': 20, 'group_realm_height': 1,
    'coordinator_configs': [{'id': 0, 'rpc_url': [COORD]}],
    'realm_configs': [{'id': i, 'rpc_url': [url]} for i, url in enumerate(REALMS)],
    'api_services_url': [host('services')], 'prove_proxy_url': [host('prove')],
    'faucet_rpc_url': [host('faucet')],
    'fees': {'register_user_fee': 0, 'deploy_contract_fee': 0, 'guta_fee': sd.BASE_FEE, 'da_fee': 1000}
}


class Stop(Exception):
    pass


def require(ok, message='Unexpected release, session or Staging data.'):
    if not ok:
        raise Stop(message)


def uint(n, maximum=sd.MAX_U32, minimum=1):
    require(type(n) is int and minimum <= n <= maximum, 'Invalid numeric field.')
    return n


def digest(value):
    require(isinstance(value, str) and re.fullmatch(r'(?:0x)?[a-fA-F0-9]{64}', value))
    return value[-64:].lower()


def public_key(value):
    value = digest(value)
    require(int(value, 16) != 0)
    return value


def unique(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), 'Duplicate JSON key.')
    return result


def parse(data):
    return json.loads(data.decode('utf8'), object_pairs_hook=unique)


def load(file, limit=16384):
    with os.fdopen(os.open(file, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), 'rb') as stream:
        require(stat.S_ISREG(os.fstat(stream.fileno()).st_mode))
        data = stream.read(limit + 1)
    require(len(data) <= limit, 'The file is too large.')
    return parse(data)


def reserve(file, value):
    """An exclusive intent survives a CLI crash or an uncertain confirmation."""
    try:
        fd = os.open(file, os.O_CREAT | os.O_WRONLY | os.O_EXCL, 0o600)
    except FileExistsError:
        raise Stop('Attempt already recorded. Use status or confirm before any further action.') from None
    with os.fdopen(fd, 'w') as stream:
        json.dump(value, stream, sort_keys=True)
        stream.flush()
        os.fsync(stream.fileno())
    directory = os.open(file.parent, os.O_RDONLY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)


def release():
    data = load(PASS / 'deployment.json')
    require(data.get('network') == 'Psy Staging' and data['cid'] == 1657
            and data['checkpoint'] == DEPLOYED and data['owner'] == 994800
            and data['tx'] == '66e0d98549ecd7e8f2d0f3771617717d261b56a28ec3e625d6bf8518073381c5'
            and data['codeSha256'] == {name: PROGRAM[key][1] for name, key in METHODS.items()}
            and data['methods'] == METHODS and data['artifactSha256'] == ARTIFACT
            and hashlib.sha256((PASS / 'build/compilation_artifact.json').read_bytes()).hexdigest() == ARTIFACT
            and hashlib.sha256((PASS / 'collection.json').read_bytes()).hexdigest() == MANIFEST,
            'Unrecognized Moon Pass deployment.')
    return uint(data['cid'])


def score(run):
    uint(run, sd.MAX_RUN, 0)
    hits = points = streak = 0
    for i, target in enumerate('LRLLRLRRLLRR'):
        side = (run >> (2*i)) & 3
        require(side != 3, 'Invalid replay choice.')
        if side == (1 if target == 'L' else 2):
            hits += 1
            points += 100 + 10 * streak
            streak = min(3, streak + 1)
        else:
            streak = 0
    require(hits >= 9, 'Each replay must have at least nine hits.')
    return points


def request(data, owner, cid):
    require(type(data) is dict and set(data) == {'schema', 'cid', 'owner', 'delegate', 'nonce', 'runs'}
            and data['schema'] == SCHEMA and uint(data['cid']) == cid
            and uint(data['owner'], MAX_UID) == owner and uint(data['delegate'], MAX_UID) != owner
            and uint(data['nonce']) and type(data['runs']) is list and len(data['runs']) == 2,
            'Invalid Moon Pass request or account.')
    for run in data['runs']:
        score(run)
    return data


def calls(data):
    return sd.calls(data['owner'], data['cid'], data['nonce'], *data['runs'])


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise Stop('Unexpected Staging redirect.')


def rpc(server, method, args):
    query = {'jsonrpc': '2.0', 'id': 1, 'method': 'psy_' + method, 'params': args}
    req = Request(server, data=json.dumps(query).encode(), headers={'Content-Type': 'application/json'})
    with build_opener(NoRedirect).open(req, timeout=15) as response:
        answer = parse(response.read(4_000_000))
    require(answer.get('jsonrpc') == '2.0' and answer['id'] == 1 and answer.get('error') is None
            and answer.get('result') is not None, 'Staging RPC unavailable.')
    return answer['result']


def checkpoint(cid):
    cp = uint(rpc(COORD, 'get_latest_checkpoint_id', []), minimum=DEPLOYED)
    code = rpc(COORD, 'get_contract_code_definition', [cp, cid])
    functions = code['functions']
    require(code['state_tree_height'] == 4 and len(functions) == 3
            and {m['method_id'] for m in functions} == PROGRAM.keys(), 'Unrecognized live Moon Pass code.')
    for m in functions:
        count, expected = PROGRAM[m['method_id']]
        require((m['num_inputs'], m['num_outputs'], m['vm_type']) == (count, 0, 1)
                and hashlib.sha256(bytes(m['code'])).hexdigest() == expected, 'Moon Pass code changed.')
    return cp


def registration(uid, cp, expected):
    # mcp-16 reverses the 21 UID bits when addressing the registration tree.
    index = int(f'{uid:021b}'[::-1], 2)
    info = rpc(COORD, 'get_public_key_for_user_id', [uid])
    proof = rpc(COORD, 'get_user_registration_tree_merkle_proof', [cp, index])
    roots = rpc(COORD, 'get_checkpoint_global_state_roots', [cp])
    fingerprint = public_key(info['fingerprint'])
    require(expected is None or fingerprint == expected, 'Registered policy fingerprint mismatch.')
    param = public_key(info['public_key_param'])
    root, value = public_key(proof['root']), public_key(proof['value'])
    require(type(proof['index']) is int and proof['index'] == index and
            root == public_key(roots['user_registration_tree_root']) and
            type(proof['siblings']) is list and len(proof['siblings']) == 32, 'Invalid registration proof.')
    siblings = [digest(x) for x in proof['siblings']]
    for item in [fingerprint, param, value, root, *siblings]:
        require(all(int(item[i:i+16], 16) < 0xffffffff00000001 for i in range(0, 64, 16)))
    data = [fingerprint, param, dict(index=index, value=value, root=root, siblings=siblings)]
    script = """
    import {twoToOneHex, isMerkleProofValid} from './src/poseidon.js'
    const [fingerprint,param,proof] = JSON.parse(process.argv[1])
    console.log(JSON.stringify(twoToOneHex(fingerprint,param).slice(-64)===proof.value &&
      isMerkleProofValid(proof)))
    """
    require(public_node(script, data) is True, 'Staging registration proof does not match the checkpoint.')
    return value


def account(uid, cp, fingerprint=None):
    uint(uid, MAX_UID)
    uint(cp)
    record = rpc(REALMS[uid >> 20], 'get_user_leaf_data', [cp, uid])
    key = digest(record['public_key'])
    if key == '0' * 64:
        # An untouched account has no active Realm key yet. Only the verified
        # registration tree may establish ownership at this checkpoint.
        require(record['user_id'] == uid and type(record['nonce']) is int and record['nonce'] == 0 and
                type(record['last_checkpoint_id']) is int and record['last_checkpoint_id'] == 0,
                'Unexpected empty Realm account.')
        return registration(uid, cp, fingerprint)
    require(record['user_id'] == uid, 'Unconfirmed Staging account.')
    if fingerprint is not None:
        require(key == registration(uid, cp, fingerprint), 'Registration and active account disagree.')
    return key


def leaf(uid, cp, cid, index):
    raw = rpc(REALMS[uid >> 20], 'get_user_contract_state_tree_leaf_hash', [cp, uid, cid, index])
    data = int(digest(raw), 16)
    words = [(data >> (64*i)) & (2**64 - 1) for i in range(4)]
    require(all(w < 0xffffffff00000001 for w in words), 'Noncanonical state.')
    return words


def inward(owner, delegate, cp):
    # Same two cumulative counters as mcp-16 RpcProvider.get_claim_amount.
    def slot(uid, i):
        return leaf(uid, cp, 0, i // 4)[i % 4]
    amount = slot(owner, 3 + delegate * 2) - slot(delegate, 4 + owner * 2)
    require(amount >= 0, 'Inconsistent incoming transfer state.')
    return amount


def safe_path(name):
    path = Path(os.environ.get(name, ''))
    require(path.is_absolute() and path.is_file(), f'Set {name} to an absolute file path.')
    return path.resolve(strict=True)


def config(folder):
    data = load(safe_path('PSY_CONFIG_PATH'), 1024*1024)
    name = data['defaultNetwork']
    require(isinstance(name, str) and re.fullmatch('[a-zA-Z0-9._-]{1,80}', name))
    net = data['networks'][name]
    require(all(net.get(k) == v for k, v in NETWORK.items()), 'Only the pinned Psy Staging cluster is allowed.')
    frozen = dict(NETWORK)
    for k in ('p2p', 'native_currency', 'native_currency_decimal', 'native_currency_name', 'nostr_relay_url', 'whitelist'):
        if k in net:
            frozen[k] = net[k]
    path = folder / 'network.json'
    reserve(path, {'defaultNetwork': name, 'networks': {name: frozen}})
    return name, ['--rpc-config', str(path)]


def protect(path, directory=False):
    s = path.lstat()
    require(s.st_uid == os.getuid() and not s.st_mode & 0o077
            and (stat.S_ISDIR(s.st_mode) if directory else stat.S_ISREG(s.st_mode) and s.st_nlink == 1),
            'Use an owner-only directory (0700) and regular private files (0600).')


def password():
    secret = os.environ.get('MOON_SESSION_PASSWORD', '')
    require(re.fullmatch(r'[ -~]{12,128}', secret) and secret.strip(),
            'Set MOON_SESSION_PASSWORD to an independent password of 12–128 printable ASCII characters.')
    return secret


def create_prompt(argv, env, folder, secret):
    """wallet create takes its secret only via /dev/tty or argv. Use a private PTY."""
    pid, fd = os.forkpty()
    if not pid:
        try:
            os.chdir(folder)
            os.execve(argv[0], argv, env)
        finally:
            os._exit(1)
    try:
        deadline = time.monotonic() + 90
        prompt = b''
        sent = False
        while time.monotonic() < deadline:
            finished, status = os.waitpid(pid, os.WNOHANG)
            if finished:
                pid = None
                require(sent and status == 0, 'Local wallet creation failed. Inspect your private directory.')
                return
            if not sent and b'Enter password for wallet:' in prompt and not termios.tcgetattr(fd)[3] & termios.ECHO:
                data = secret.encode('ascii') + b'\n'
                require(os.write(fd, data) == len(data))
                sent = True
            if select.select([fd], [], [], 0.05)[0]:
                try:
                    chunk = os.read(fd, 4096)
                except OSError:
                    chunk = b''
                if not sent:
                    prompt = (prompt + chunk)[-512:]
        raise Stop('Wallet creation timed out. Inspect your private directory.')
    finally:
        os.close(fd)
        if pid:
            try:
                os.kill(pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            os.waitpid(pid, 0)


class Wallet:
    def __init__(self, work, folder, owner, cid):
        self.cli = str(safe_path('PSY_STAGING_CLI'))
        self.folder = folder
        self.key = work / 'session.keystore'
        self.policy = folder / 'policy.json'
        reserve(self.policy, sd.policy(owner, cid))
        self.env = {'HOME': str(folder), 'TMPDIR': str(folder), 'PATH': '/usr/bin:/bin', 'RUST_LOG': 'off'}

    def run(self, args, result, *, signer=False, create=False):
        argv = [self.cli, *args, '--result-file', str(result)]
        env = dict(self.env)
        require(not result.exists() and not result.is_symlink(), 'Existing CLI receipt. Use status or confirm.')
        if create:
            create_prompt(argv, env, self.folder, password())
        else:
            if signer:
                protect(self.key)
                env.update(KEYSTORE_PATH=str(self.key), WALLET_PASSWORD=password())
                argv.extend(['--sign-type', 'sd-key-dpn', '--sd-key-definition', str(self.policy)])
            proc = subprocess.run(argv, shell=False, env=env, cwd=self.folder, timeout=240,
                                  stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            require(proc.returncode == 0, 'Native CLI failed. Check status or confirm before any retry.')
        return load(result)

    def identity(self):
        info = self.run(['wallet', 'info'], self.folder / 'identity.json', signer=True)
        require(info['keystore_path'] == str(self.key), 'Unexpected session keystore.')
        return public_key(info['public_key_hash'])

    def fingerprint(self):
        result = subprocess.run([self.cli, 'wallet', 'sd-key-policy-fingerprint', '--definition', str(self.policy)],
                                shell=False, env=self.env, cwd=self.folder, timeout=60, stdin=subprocess.DEVNULL,
                                stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        require(result.returncode == 0, 'Could not compile the Moon Pass policy fingerprint.')
        return public_key(result.stdout.decode('ascii').strip())

    def lookup(self, key, cfg, index):
        result = self.run(['get-user-id', *cfg, '--pub-key', key], self.folder / f'lookup-{index}.json')
        require(public_key(result['public_key_hash']) == key)
        if result.get('status') == 'not_registered' and result['user_id'] is None:
            return None
        require(result['status'] == 'registered', 'Unknown registration state.')
        return uint(result['user_id'], MAX_UID)


def public_node(script, data):
    result = subprocess.check_output(['node', '--input-type=module', '-e', script, json.dumps(data)],
                                     cwd=ROOT, env={'PATH': os.environ['PATH']}, timeout=10,
                                     stdin=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return parse(result)


def commitments(cid, owner):
    # Reuse the browser's exact Poseidon implementation, with only public inputs.
    script = """
    import {twoToOne} from './src/poseidon.js'
    const [cid,owner,metadata] = JSON.parse(process.argv[1])
    const hash=xs=>twoToOne(xs.slice(0,4).map(BigInt),xs.slice(4).map(BigInt)).map(String)
    console.log(JSON.stringify([hash([cid,1,0,0,owner,0,0,0]),hash(metadata)]))
    """
    data = [cid, owner, [int(MANIFEST[i:i+8], 16) for i in range(0, 64, 8)]]
    return [list(map(int, row)) for row in public_node(script, data)]


def verify_mint(work, invite, cp, network, key):
    cid, owner, delegate = (invite[x] for x in ('cid', 'owner', 'delegate'))
    records = [leaf(delegate, cp, cid, i) for i in range(1, 5)]
    minted, runs, token, metadata = records
    require(minted[0] == owner, 'No matching mint confirmed. Do not resend a pending transaction.')
    nonce = uint(minted[1])
    intent = load(work / f'settle-{nonce}.started')
    require(type(intent) is dict and set(intent) == {'request', 'key', 'cp', 'deadline'},
            'Unexpected settlement reservation.')
    data = request(intent['request'], owner, cid)
    require(data['delegate'] == delegate and data['nonce'] == nonce and intent['key'] == key)
    before = uint(intent['cp'], minimum=DEPLOYED)
    deadline = uint(intent['deadline'])
    scores = list(map(score, data['runs']))
    # Execution can use the preflight ledger head. A real receipt must still
    # show inclusion at a later checkpoint, no later than our confirmed read.
    require(before < deadline <= before + 360 and before <= minted[2] <= min(cp, deadline)
            and minted[3] == sum(scores)
            and runs == data['runs'] + scores and [token, metadata] == commitments(cid, owner),
            'Confirmed Moon Pass records differ from the request.')
    receipt = work / f'settle-{nonce}.json'
    tx = None
    require(not receipt.is_symlink(), 'Unexpected receipt path.')
    if receipt.exists() and receipt.stat().st_size:
        result = load(receipt)
        require(type(result) is dict and result.get('network', network) == network and
                uint(result.get('user_id', delegate), MAX_UID) == delegate and
                result.get('status') in ('confirmed', 'pending', 'submitted', 'interrupted'),
                'CLI receipt contradicts the session.')
        if result['status'] == 'confirmed':
            included = uint(result.get('confirmed_checkpoint'))
            require(result.get('network') == network and result.get('user_id') == delegate
                    and before < included <= cp and minted[2] <= included,
                    'CLI receipt contradicts the mint checkpoint.')
            tx = public_key(result.get('transaction_hash'))
            if included != cp:
                require(records == [leaf(delegate, included, cid, i) for i in range(1, 5)],
                        'Mint not present at the claimed inclusion checkpoint.')
        else:
            require(result.get('confirmed_checkpoint') is None, 'Conflicting CLI receipt status.')
            if result.get('transaction_hash') is not None:
                public_key(result['transaction_hash'])
    output = dict(action='mint_confirmed', pending=False, nonce=nonce, checkpoint=minted[2], scores=scores,
                  tokenId=''.join(f'{v:016x}' for v in reversed(token)), transactionHash=tx, **invite)
    if tx is None:
        output['warning'] = ('The mint matches the saved request on Psy Staging. The CLI receipt is incomplete, '
                             'so the transaction hash is unverified. Do not resubmit.')
    return output


def registered(work, wallet, cfg, key, cid, owner, action):
    delegate = wallet.lookup(key, cfg, 0)
    if delegate is None and action == 'register':
        cp = checkpoint(cid)
        require(account(owner, cp) != key and leaf(owner, cp, cid, 0)[1] == 0,
                'Owner already has a dedicated delegate. Recover the original session.')
        reserve(work / 'register.started', dict(publicKey=key, cid=cid, owner=owner))
        result = wallet.run(['register-user', *cfg], work / 'registration.json', signer=True)
        require(public_key(result['public_key_hash']) == key and result['status'] in ('pending', 'registered'))
        for i in range(1, 11):
            time.sleep(3)
            delegate = wallet.lookup(key, cfg, i)
            if delegate is not None:
                break
    return delegate


def live(action, work, owner, cid, data, folder):
    wallet = Wallet(work, folder, owner, cid)
    base = {'owner': owner, 'cid': cid}
    path = work / 'session.json'
    if action == 'create':
        require(not any(p != folder for p in work.iterdir()), 'Create requires an empty, private directory.')
        password()
        reserve(work / 'create.started', base)
        created = wallet.run(['wallet', 'create', '--output', str(wallet.key)], folder / 'created.json', create=True)
        require(created['created'] is True and created['keystore_path'] == str(wallet.key))
        key = wallet.identity()
        reserve(path, {**base, 'key': key})
        return dict(action='created', publicKey=key, **base)

    protect(path)
    identity = load(path)
    key = public_key(identity['key'])
    require(identity == {**base, 'key': key}, 'Wrong session owner or deployment.')
    network, cfg = config(folder)
    if action in ('register', 'settle'):
        require(wallet.identity() == key, 'The wallet or policy differs from the original session.')
    fingerprint = wallet.fingerprint()
    delegate = registered(work, wallet, cfg, key, cid, owner, action)
    if delegate is None:
        require(action in ('register', 'status'), 'Check registration with status.')
        stage = 'registration_pending' if (work / 'register.started').exists() else 'unregistered'
        return dict(action=stage, policyFingerprint=fingerprint, pending=False, **base)
    require(delegate != owner and (data is None or data['delegate'] == delegate), 'Wrong session delegate.')
    invite = {**base, 'delegate': delegate}
    cp = checkpoint(cid)
    require(account(owner, cp) != key and account(delegate, cp, fingerprint) == key, 'Staging identity mismatch.')
    if action == 'confirm':
        return dict(policyFingerprint=fingerprint, **verify_mint(work, invite, cp, network, key))
    grant = leaf(owner, cp, cid, 0)
    require(grant[1] in (0, delegate), 'The owner is already paired with a different delegate.')
    nonce, _, deadline, start = grant
    require(grant == [0]*4 or (grant[1] == delegate and 0 < nonce <= sd.MAX_U32
            and 0 < start <= cp and deadline in (0, start+360) and deadline <= sd.MAX_U32),
            'Invalid grant state.')
    minted = leaf(delegate, cp, cid, 1)
    if any(minted):
        require(action == 'status', 'This delegate has already minted. Use confirm.')
        return dict(policyFingerprint=fingerprint, **verify_mint(work, invite, cp, network, key))
    amount = inward(owner, delegate, cp)
    if action in ('register', 'status'):
        invitation = work / 'invitation.json'
        if invitation.exists():
            require(load(invitation) == invite, 'Existing invitation does not match this session.')
        else:
            reserve(invitation, invite)
        pending = (work / f'settle-{nonce}.started').exists()
        return dict(action='registered', url=URL + f'{owner}.{delegate}', checkpoint=cp, nonce=nonce,
                    policyFingerprint=fingerprint, pending=pending,
                    deadline=deadline, active=cp < deadline, inward=amount, required=sd.MAX_FEE, **invite)

    require(action == 'settle' and nonce == data['nonce'] and grant[1] == delegate and cp < deadline,
            'Missing, stale, revoked or expired grant. Check the owner wallet.')
    require(amount >= sd.MAX_FEE, f'The owner must first send at least {sd.MAX_FEE} base units to this delegate.')
    expected = commitments(cid, owner)
    require(len(expected) == 2 and all(len(x) == 4 for x in expected), 'Token verification unavailable.')
    tx_file = folder / 'calls.json'
    reserve(tx_file, calls(data))
    latest = uint(rpc(COORD, 'get_latest_checkpoint_id', []))
    require(cp <= latest < deadline, 'Grant expired. Renew it in the owner wallet.')
    if latest > cp:
        require(leaf(owner, latest, cid, 0) == grant and leaf(delegate, latest, cid, 1) == [0]*4
                and inward(owner, delegate, latest) >= sd.MAX_FEE,
                'The grant, mint or incoming funding changed. Check status.')
        cp = latest
    reserve(work / f'settle-{nonce}.started', dict(request=data, key=key, cp=cp, deadline=deadline))
    wallet.run(['call', *cfg, '--contract-calls-file', str(tx_file), '--wait-until-confirmation'],
               work / f'settle-{nonce}.json', signer=True)
    return dict(policyFingerprint=fingerprint, **verify_mint(work, invite, checkpoint(cid), network, key))


def run(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument('action', choices=['create', 'register', 'status', 'settle', 'confirm'])
    parser.add_argument('--owner', type=int, required=True, help='Owner Staging user ID, never an owner secret')
    parser.add_argument('--work', type=Path, required=True, help='Private session directory outside Arcade')
    parser.add_argument('--file', type=Path, help='Browser settlement request JSON, only with settle')
    parser.add_argument('--send', action='store_true', help='Allow exactly one create, registration or settlement')
    options = parser.parse_args(argv)
    action, owner = options.action, uint(options.owner, MAX_UID)
    require(not options.send or action not in ('confirm', 'status'), 'Read-only commands do not use --send.')
    require((options.file is not None) == (action == 'settle'), 'Use --file only and always with settle.')
    cid = release()
    data = request(load(options.file, 4096), owner, cid) if options.file else None
    if action not in ('confirm', 'status') and not options.send:
        return dict(action='offline_plan', operation=action, cid=cid, owner=owner, policy=sd.policy(owner, cid),
                    requiredInward=sd.MAX_FEE, calls=calls(data) if data else [])
    work = options.work.expanduser()
    require(work.is_absolute() and not work.is_symlink(), 'Use an absolute, private work directory.')
    work = work.resolve()
    require(work != ROOT and ROOT not in work.parents, 'Keep the private session outside the Arcade project.')
    if action == 'create':
        work.mkdir(mode=0o700, parents=True, exist_ok=True)
    protect(work, directory=True)
    with tempfile.TemporaryDirectory(dir=work) as tmp:
        return live(action, work, owner, cid, data, Path(tmp))


if __name__ == '__main__':
    os.umask(0o077)
    try:
        print(json.dumps({'network': 'Psy Staging', **run()}, sort_keys=True))
    except Stop as error:
        sys.exit(str(error))
    except Exception:
        sys.exit('Could not verify session, release, Staging state or receipt. Check status or confirm before any retry.')
