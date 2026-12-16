"""Deploy one generated game and settle its first round on Psy Staging.

stage() checks local native receipts against public history by default. send=True
allows a fresh deployment and its first settlement. Never delete an attempt
marker to retry a failed operation. verify() requires no wallet or receipts.
The public checks attest to code and historical state. txHash comes from the
native confirmation, since the public index does not cover every user call.
"""
import hashlib
from http.client import HTTPException
import importlib.util
import json
import os
from pathlib import Path
import sys
import tempfile
import time


def _sibling(name):
    spec = importlib.util.spec_from_file_location(name, Path(__file__).resolve().with_name(name + '.py'))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


rules = _sibling('rules_contract')
chain = _sibling('moon-staging')
require = chain.require


def _report(event, **fields):
    print(json.dumps(dict(event=event, **fields)), file=sys.stderr, flush=True)


def _canonical(obj):
    return json.dumps(obj, sort_keys=True, allow_nan=False, separators=(',', ':'))


def _build(game, uid, moves, out, html=None):
    require(chain.positive(uid) and uid < chain.PER_REALM * len(chain.REALMS), 'Invalid Staging pilot.')
    require(type(moves) is int and moves >= 0, 'Expected packed moves.')
    require(isinstance(game['id'], str) and game['id'].strip(), 'Missing release ID.')
    definition = game['rules']
    rules.validate_rules(definition)
    score = rules.score(definition, moves)
    binding = rules.binding_hash(game, html) if html is not None else None
    extra = [binding] if binding else []
    manifest = rules.compile_rules(definition, out, *extra)
    rules.simulate_check(definition, out, *extra)
    artifact = out / 'build/compilation_artifact.json'
    digest = hashlib.sha256(artifact.read_bytes()).hexdigest()
    require(not artifact.is_symlink() and digest == manifest['artifact_sha256'],
            'Generated artifact digest mismatch.')
    release = dict(uid=uid, moves=moves, artifactHash=digest,
                   codeHash=chain.digest(manifest['code_sha256']), methodId=manifest['method_id'])
    if binding:
        release['binding'] = binding
    intent = dict(id=game['id'], rulesHash=hashlib.sha256(_canonical(definition).encode()).hexdigest(),
                  **release)
    return artifact, release, intent, score


def _deployment(tx, uid, wait):
    for i in range(40 if wait else 1):
        if i:
            time.sleep(3)
        try:
            data = chain.fetch(chain.SERVICES + '/api/v1/transaction/hash/' + tx).get('data')
        except (OSError, HTTPException):
            continue
        if not data:
            continue
        require(data['content_hash'] == tx and data['tx_type'] == 'DeployContract'
                and data['owner_user_id'] == uid, 'Wrong deploy hash, transaction type or owner.')
        if data['status'] == 'included':
            cid, cp = data['result']['contract_id'], data['included_checkpoint_id']
            require(chain.positive(cid) and chain.positive(cp), 'Invalid deployment receipt.')
            _report('deployment_included', cid=cid, deployHash=tx, deployCp=cp)
            return dict(cid=cid, deployHash=tx, deployCp=cp)
    raise chain.Stop('Deployment inclusion not observed. Keep the same workspace and check again.')


def _code(release, cp, ready=None):
    live = chain.rpc(chain.COORD, 'get_contract_code_definition', [cp, release['cid']])
    require(ready is None or live == ready, 'On-chain code differs from the native deployment file.')
    require(live['state_tree_height'] == 3 and len(live['functions']) == 1,
            'Unexpected game storage or method count.')
    f = live['functions'][0]
    require([f[k] for k in ('method_id', 'num_inputs', 'num_outputs', 'vm_type')]
            == [release['methodId'], 2, 0, 1] and isinstance(f['code'], list)
            and hashlib.sha256(bytes(f['code'])).hexdigest() == release['codeHash'],
            'On-chain method or bytecode differs from this release.')
    return live


def _slots(release, cp):
    uid, cid = release['uid'], release['cid']
    return chain.leaf(uid, cp, cid, 0) + chain.leaf(uid, cp, cid, 1)


def _history(release, score, tx, cp, ready):
    require(chain.positive(cp) and cp > release['deployCp'] and tx != release['deployHash'],
            'Invalid settlement checkpoint or transaction hash.')
    _code(release, cp, ready)
    require(_slots(release, cp - 1) == [0] * 8, 'First round must start with all eight slots empty.')
    slots = _slots(release, cp)
    execution = slots[6]
    points, win = score['points'], int(score['win'])
    require(0 < execution <= cp and slots == [
        1, release['moves'], score['state'], points, points, win, execution, win
    ], 'Historical state does not match the scored first round.')
    return dict(**release, txHash=tx, cp=cp, execution=execution, state=score['state'],
                points=points, win=bool(win))


def verify(game, proof, html=None):
    """Recompile, verify the public deployment and compare all slots at cp-1 and cp."""
    with tempfile.TemporaryDirectory() as tmp:
        _, release, _, score = _build(game, proof['uid'], proof['moves'], Path(tmp), html)
    deploy = chain.digest(proof['deployHash'])
    tx = chain.digest(proof['txHash'])
    release.update(_deployment(deploy, release['uid'], wait=False))
    ready = _code(release, release['deployCp'])
    expected = _history(release, score, tx, proof['cp'], ready)
    require(_canonical(expected) == _canonical(proof), 'Proof differs from the verified release.')
    return expected


def _recorded(work, name, intent):
    """A partial attempt blocks resubmission, including after process death."""
    marker, receipt = work / (name + '.started'), work / (name + '.json')
    if not marker.exists() and not marker.is_symlink():
        require(not receipt.exists() and not receipt.is_symlink(), 'Found a receipt without its intent.')
        return False
    require(_canonical(chain.receipt(marker)) == _canonical(intent),
            'Workspace belongs to a different release, pilot, deployment or playthrough.')
    require(receipt.is_file() and not receipt.is_symlink(),
            'Uncertain ' + name + ' attempt. Inspect wallet activity. Do not resend.')
    return True


def _send(work, name, intent, args):
    with tempfile.TemporaryDirectory() as tmp:
        cli, config = chain.preflight(intent['uid'], Path(tmp))
        return chain.submit(work, name, intent, cli, [args[0], *config, *args[1:]])


def discover_uid():
    with tempfile.TemporaryDirectory() as tmp:
        return chain.preflight(None, Path(tmp))[2]


def _attach(artifact, release, entry):
    # Generate the unsigned deployment command locally. Only the explicitly
    # authorized subsequent submission may broadcast a deployment.
    require('IS_DEPLOY' not in os.environ, 'Unset IS_DEPLOY for local preparation.')
    with tempfile.TemporaryDirectory() as tmp:
        temp = Path(tmp)
        cli, config = chain.preflight(release['uid'], temp)
        ready = temp/'ready.json'
        chain.native(cli, ['deploy-contract', *config, '--contract-path', str(artifact),
                           '--output-path', str(ready), '--user-id', str(release['uid'])],
                     temp/'prepared.json')
        method = chain.receipt(ready)['deploy_contract']['code_definition']['functions'][0]
        require(hashlib.sha256(bytes(method['code'])).hexdigest() == release['codeHash'],
                'Wallet produced different contract code.')
        tx = _sibling('arcade_metadata').register(artifact, ready, entry)
        _report('metadata_registered', binding=entry['binding'], deployHash=tx)
        return chain.digest(tx)


def verify_metadata(release, entry, wait=False):
    url = chain.SERVICES+'/api/v1/get/contract/info?contract_id='+str(release['cid'])
    for i in range(20 if wait else 1):
        if i:
            time.sleep(3)
        try:
            record = chain.fetch(url).get('data')
        except (OSError,HTTPException):
            continue
        if not record:
            continue
        require((record['contract_id'], record['deployer'], record['checkpoint_id']) ==
                (release['cid'], release['uid'], release['deployCp']), 'Incorrect public deployment record.')
        require(_canonical(record['metadata'].get('psy_arcade_v2')) == _canonical(entry),
                'Missing or altered game metadata. Do not deploy again.')
        return
    raise chain.Stop('Waiting for public game metadata. Keep this workspace.')


def stage(game, workspace, uid, moves, send=False, html=None):
    """Use a dedicated external directory per release. Only explicit True authorizes new writes."""
    require(type(send) is bool, 'send must be a boolean.')
    work = Path(workspace).expanduser().resolve()
    require(work != chain.ROOT and chain.ROOT not in work.parents,
            'Keep the receipt workspace outside the project and public site.')
    if send:
        work.mkdir(mode=0o700, parents=True, exist_ok=True)
    require(work.is_dir(), 'No staging workspace found.')
    with tempfile.TemporaryDirectory() as tmp:
        artifact, release, intent, score = _build(game, uid, moves, Path(tmp), html)
        entry = None
        registered = None
        if html is not None:
            require(score['win'] and moves == sum(c*4**i for i,c in enumerate(game['solution'])),
                    'The author must confirm the exact winning route.')
            entry = {k:release[k] for k in ('binding','codeHash','artifactHash')}
            entry.update(game=game, html=html)
        fresh = not _recorded(work, 'deploy', intent)
        if fresh:
            require(send and not any(work.iterdir()), 'Deployment needs explicit send and an empty workspace.')
            if entry:
                registered = _attach(artifact, release, entry)
            deployed = _send(work, 'deploy', intent, [
                'deploy-contract', '--contract-path', str(artifact), '--output-path', str(work / 'ready.json'),
                '--is-deploy', '--user-id', str(uid)])
        else:
            deployed = chain.receipt(work / 'deploy.json')
    tx = chain.digest(deployed['tx_hash'])
    require(registered is None or registered == tx, 'Deployment hash differs from registered metadata.')
    _report('deployment_receipt', deployHash=tx)
    release.update(_deployment(tx, uid, wait=fresh))
    ready = chain.receipt(work / 'ready.json')['deploy_contract']['code_definition']
    require(isinstance(ready, dict), 'Missing code in the native deployment file.')
    _code(release, release['deployCp'], ready)
    if entry:
        verify_metadata(release, entry, wait=fresh)
        _report('indexed_release', cid=release['cid'], uid=uid)
    intent.update(release)
    if _recorded(work, 'settle', intent):
        settled = chain.receipt(work / 'settle.json')
    else:
        require(send, 'No settlement receipt. Read-only check stopped before signing.')
        head = chain.checkpoint()
        require(head >= release['deployCp'], 'Coordinator has not reached the deployment checkpoint.')
        _code(release, head, ready)
        require(_slots(release, head) == [0] * 8, 'This pilot already has game state.')
        settled = _send(work, 'settle', intent, [
            'call', '--contract-id', str(release['cid']), '--method-name', 'settle_game',
            '--inputs', json.dumps([0, moves]), '--wait-until-confirmation'])
    require(settled['status'] == 'confirmed' and settled['user_id'] == uid,
            'Missing native confirmation for this pilot. Do not resend.')
    tx = chain.digest(settled['transaction_hash'])
    cp = settled['confirmed_checkpoint']
    require(chain.positive(cp), 'Missing settlement inclusion checkpoint.')
    _report('settlement_receipt', cid=release['cid'], txHash=tx, cp=cp)
    return _history(release, score, tx, cp, ready)
