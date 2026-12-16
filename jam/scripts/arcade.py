#!/usr/bin/env python3
"""Test a game and open it in Psy Arcade with browser. Native launch --send uses the author wallet."""
import argparse
import base64
import hashlib
from html import escape
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import publish_game as publisher
import rules_contract as compiler
import stage_game as staging

ROOT = Path(__file__).resolve().parents[1]
META = ('id', 'title', 'pitch', 'genre', 'crew')
BROWSER_URL = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html'


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def info(message):
    print(message, file=sys.stderr, flush=True)


def canonical(obj):
    return (json.dumps(obj, sort_keys=True, ensure_ascii=False, allow_nan=False,
                       separators=(',', ':')) + '\n').encode()


def unique(pairs):
    require(len(pairs) == len(dict(pairs)), 'Duplicate JSON field.')
    return dict(pairs)


def read(path, limit):
    require(path.is_file() and not path.is_symlink() and path.stat().st_size <= limit,
            'Missing, oversized or unsafe ' + path.name)
    return path.read_text(encoding='utf-8')


def source(path):
    game = json.loads(read(path/'game.json', 65536), object_pairs_hook=unique)
    return dict(game=game, html=read(path/'scene.html', 49152), proof=None)


def isolated(command, data=None):
    env = {k: os.environ[k] for k in ('HOME','PATH','LANG','TMPDIR','PLAYWRIGHT_BROWSERS_PATH') if k in os.environ}
    return subprocess.run(command, cwd=ROOT, env=env, input=data, stdout=subprocess.PIPE,
                          check=True, timeout=210).stdout


def validate(entry, preview):
    # Use the host's own schema before running a browser or touching a signer.
    require(isinstance(entry, dict) and (entry.get('proof') is None) == preview, 'Unexpected proof status.')
    html = entry['html']
    require(isinstance(html, str) and html.strip() and len(html.encode()) <= 49152, 'Invalid scene size.')
    require(not re.search(r'<\s*(?:base|a|form|frame|iframe|object|embed|link|portal)\b|'
                          r'<meta\b[^>]*http-equiv|<script\b[^>]*\bsrc\s*=|\b(?:localStorage|sessionStorage|'
                          r'XMLHttpRequest|WebSocket|indexedDB)\b|\b(?:fetch|import|window\.open)\s*\(',
                          html, re.I), 'Use a self-contained scene without navigation, storage or networking.')
    code = """
import fs from 'node:fs'
import {validateEntry,evaluate} from './src/creator-rules.js'
import {creatorId} from './src/creator-catalog.js'
import {catalog} from './src/library.js'
const entry=JSON.parse(fs.readFileSync(0,'utf8'))
const {game:g}=validateEntry(entry,entry.proof===null)
if(!creatorId(g.id)||catalog.some(i=>i.id===g.id))throw Error('Reserved Arcade ID')
console.log(evaluate(g.rules,g.solution).moves)
"""
    moves = int(isolated(['node','--input-type=module','-e',code], canonical(entry)))
    game = entry['game']
    rules = game['rules']
    compiler.validate_rules(rules)
    require(all(type(i) is int for i in game['solution']) and compiler.score(rules, moves)['win'],
            'The supplied solution must win.')
    if not preview:
        publisher.encode_entry(entry)
    return moves


def preview_files(entry, folder):
    # Only public assets enter this temporary HTTP root. Keep work and game directories private.
    for name in ['index.html', 'style.css', 'sky-relay.js']:
        shutil.copyfile(ROOT/'dist'/name, folder/name)
    shutil.copytree(ROOT/'dist/assets', folder/'assets')
    games = folder/'games'
    games.mkdir()
    game = entry['game']
    data = canonical(entry)
    row = {k: game[k] for k in META}
    row.update(sha256=hashlib.sha256(data).hexdigest(), max=game['rules']['turns']*999)
    if entry['proof'] is not None:
        require(publisher.listing(entry) == row and publisher.encode_entry(entry) == data,
                'Preview and publication bytes disagree.')
    (games/'index.json').write_bytes(canonical([row]))
    (games/(game['id']+'.json')).write_bytes(data)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def play(url, entry, output, moves, listed, community=False):
    with tempfile.TemporaryDirectory() as temp:
        definition = Path(temp)/'rules.json'
        definition.write_bytes(canonical(entry['game']))
        args = [sys.executable, '-B', 'scripts/play_game.py', url, definition, '--output', output]
        if community:
            args.extend(['--community-id',str(entry['proof']['cid'])])
        observed = int(isolated(args + (['--listed'] if listed else [])))
        require(observed == moves, 'Browser replay differs from the scored solution.')
        return observed


def test(entry, output, moves, serve=False):
    isolated(['node', 'scripts/build.mjs'])
    with tempfile.TemporaryDirectory() as temp:
        preview_files(entry, Path(temp))
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=temp)) as server:
            url = 'http://127.0.0.1:%s/' % server.server_port
            if serve:
                info(url+'#'+entry['game']['id'])
                server.serve_forever()
                return
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                return play(url, entry, output, moves, entry['proof'] is not None)
            finally:
                server.shutdown()
                thread.join()


def reserve(work, entry, uid):
    intent = canonical(dict(uid=uid, sha256=hashlib.sha256(canonical(entry)).hexdigest()))
    path = work/'intent.json'
    try:
        with path.open('xb') as f:
            f.write(intent)
            f.flush()
            os.fsync(f.fileno())
    except FileExistsError:
        require(not path.is_symlink() and path.read_bytes() == intent,
                'This release is frozen. Restore the original source, signer and workspace.')


def check_circuit(game, binding, manifest):
    # Fail before signing if the independent browser verifier cannot reproduce this release.
    code = """
import {releaseCode} from './src/arcade-circuit.js'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
const [rules,hash]=JSON.parse(fs.readFileSync(0,'utf8'))
console.log(createHash('sha256').update(releaseCode(rules,hash)).digest('hex'))
"""
    actual = isolated(['node','--input-type=module','-e',code],
                      canonical([game['rules'],binding])).decode().strip()
    require(actual == manifest['code_sha256'], 'Browser and native compilers disagree. No signing.')


def launch(args, work, entry, played, result):
    game = entry['game']
    room = work/'community'
    saved = room/'intent.json'
    if saved.exists():
        uid = json.loads(read(saved, 4096))['uid']
        require(args.uid is None or args.uid == uid, 'Wrong signer for this release.')
    else:
        require(args.send, 'No release to recover. New launches require --send.')
        uid = args.uid if args.uid is not None else staging.discover_uid()
    require(type(uid) is int and 0 < uid < 2**21, 'Invalid Staging user.')
    room.mkdir(exist_ok=True, mode=0o700)
    reserve(room, entry, uid)
    proof = staging.stage(game, room/'chain', uid, played, send=args.send, html=entry['html'])
    entry['proof'] = proof
    validate(entry, False)
    ready = room/'release.json'
    ready.write_bytes(canonical(entry))
    url = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
    link = url+'#community-'+str(proof['cid'])
    info('Staging confirmed. Receipt '+str(ready)+' · Checking '+link)
    result.update(release=str(ready),url=link,proof=proof)
    play(url, entry, room/'live', played, True, community=True)


def browser(work, entry, no_open):
    """Hand off only the tested public source. The launcher never signs or submits."""
    package = work/'game.psy.json'
    launcher = work/'launch.html'
    data = canonical({'game': entry['game'], 'html': entry['html']})
    token = base64.urlsafe_b64encode(data).rstrip(b'=').decode('ascii')
    href = escape(BROWSER_URL + '#game=' + token, quote=True)
    title = escape(entry['game']['title'])
    page = f"""<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Psy Arcade</title>
<p><a id="launch" href="{href}" rel="noreferrer">Review {title} in Psy Arcade</a></p>
<p>If the game does not load, drop game.psy.json onto the launch page.</p>
<script>location.replace(document.getElementById('launch').href)</script>
</html>
"""
    # Replace complete files, even when preparing another version of the game.
    with tempfile.TemporaryDirectory(dir=work) as tmp:
        for path, content in ((package, data), (launcher, page.encode('utf-8'))):
            pending = Path(tmp)/path.name
            pending.write_bytes(content)
            pending.replace(path)
    info('Game package ' + str(package))
    info('Local launcher ' + str(launcher))
    info('To import manually, open ' + BROWSER_URL + ' and drop game.psy.json.')
    opened = False
    if not no_open:
        try:
            opened = webbrowser.open(launcher.as_uri(), new=2)
        except (OSError, webbrowser.Error):
            pass
        if not opened:
            info('Could not open the default browser. Open the local launcher to continue.')
    return dict(package=str(package), launcher=str(launcher), url=BROWSER_URL, opened=opened)


def run(args):
    preview = args.command in ('check','ship','preview','launch','browser')
    entry = source(args.path) if preview else json.loads(read(args.path, 262144), object_pairs_hook=unique)
    moves = validate(entry, preview)
    game = entry['game']
    default = Path.home()/'.psy-arcade'/game['id']
    work = (args.work or default).expanduser().resolve()
    require(work != ROOT and ROOT not in work.parents and args.path.resolve() not in [work,*work.parents],
            'Keep the work directory outside the SDK, game source and any served folder.')
    work.mkdir(parents=True, exist_ok=True, mode=0o700)
    require(not any(p.is_symlink() for p in work.rglob('*')), 'Use a private workspace without symlinks.')
    info('Workspace '+str(work))
    if args.command == 'preview':
        return test(entry, work, moves, serve=True)
    if args.command == 'ship':
        require(args.uid and 0 < args.uid < 2**21, 'Specify the Staging pilot with --uid or PSY_ARCADE_UID.')
        require(args.send or (work/'chain/deploy.started').is_file(), 'Use check for offline work. A new deployment requires --send.')
    if args.command == 'publish':
        require(args.publish, 'Publication requires explicit --publish.')
    if preview and args.command != 'browser':
        contract = work/'contract'
        info('Compiling game rules and running contract simulations')
        if args.command in ('launch','check'):
            binding = compiler.binding_hash(game,entry['html'])
            manifest = compiler.compile_rules(game['rules'], contract, binding)
            compiler.simulate_check(game['rules'], contract, binding)
            check_circuit(game, binding, manifest)
        else:
            compiler.compile_rules(game['rules'], contract)
            compiler.simulate_check(game['rules'], contract)
    elif not preview:
        info('Rebuilding the contract and checking public deployment and historical state')
        if 'binding' in entry['proof']:
            staging.verify(game, entry['proof'], entry['html'])
        else:
            staging.verify(game, entry['proof'])
    info('Testing a loss, a win and replay in desktop and touch browsers')
    played = test(entry, work/'browser', moves)
    result = dict(id=game['id'], work=str(work), moves=played, **compiler.score(game['rules'], played))
    if args.command == 'browser':
        result.update(browser(work, entry, args.no_open))
    if args.command == 'launch':
        launch(args, work, entry, played, result)
    if args.command == 'ship':
        if args.publish and not (work/'chain/deploy.started').exists():
            publisher.check_available(game['id'])
        reserve(work, entry, args.uid)
        entry['proof'] = staging.stage(game, work/'chain', args.uid, played, send=args.send)
        validate(entry, False)
        ready = work/'release.json'
        ready.write_bytes(publisher.encode_entry(entry))
        result['release'] = str(ready)
        info('Verified release '+str(ready))
        if args.publish:
            staging.verify(game, entry['proof'])
            test(entry, work/'verified', moves)
    if entry['proof']:
        result['proof'] = entry['proof']
    if args.command in ('ship', 'publish') and args.publish:
        info('Publishing the verified package and checking the live game')
        publisher.publish(entry)
        result['url'] = publisher.wait_published(entry)
        from play_game import PUBLIC
        play(PUBLIC, entry, work/'live', moves, True)
    print(json.dumps(result, sort_keys=True), flush=True)


def main():
    os.umask(0o077)
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    actions = parser.add_subparsers(dest='command', required=True)
    for name in ('browser','check','preview','launch','ship','verify','publish'):
        p = actions.add_parser(name, allow_abbrev=False)
        p.add_argument('path', type=Path, help='release.json' if name in ('verify','publish') else 'Game source directory')
        p.add_argument('--work', type=Path, help='Private persistent output directory outside the SDK')
        if name == 'browser':
            p.add_argument('--no-open', action='store_true',
                           help='Test and export the game without opening the system browser')
        if name in ('ship','launch'):
            p.add_argument('--uid', type=int, default=os.getenv('PSY_ARCADE_UID'))
            p.add_argument('--send', action='store_true', help='Authorize one test deployment and first round')
        if name in ('ship','publish'):
            p.add_argument('--publish', action='store_true', help='Authorize one public Arcade listing')
    run(parser.parse_args())


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError, subprocess.SubprocessError, staging.chain.Stop) as exc:
        if sys.argv[1:2] == ['browser']:
            sys.exit(f'Stopped: {exc}. No wallet transaction was requested.')
        sys.exit(f'Stopped: {exc}. Keep this workspace. Never repeat an uncertain submission.')
