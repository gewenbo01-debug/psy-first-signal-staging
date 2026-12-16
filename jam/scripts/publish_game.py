"""Publish an already validated game and verified Staging proof, only on explicit authorization.

The release runner owns validation and consent. No CLI or import-time actions.
One non-forced commit adds the JSON entry and prepends its digest to the catalog.
Retrying an identical completed publication is read-only.
"""
import base64
import hashlib
from http.client import HTTPException
import json
import os
import re
import subprocess
import time
from urllib.request import build_opener, HTTPRedirectHandler, ProxyHandler, Request

_REPO = 'gewenbo01-debug/psy-first-signal-staging'
_SITE = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
_DIR = 'jam/games/'
_INDEX = 'index.json'
_MAX_GAME = 256 * 1024
_MAX_SCENE = 48 * 1024
_MAX_INDEX = 1024 * 1024
_META = ('id', 'title', 'pitch', 'crew', 'genre')
_ENV = ('PATH', 'HOME', 'XDG_CONFIG_HOME', 'GH_CONFIG_DIR', 'GH_TOKEN', 'GITHUB_TOKEN')


def _require(ok, message):
    if not ok:
        raise ValueError(message)


def _encode(value):
    return (json.dumps(value, sort_keys=True, ensure_ascii=False, allow_nan=False,
                       separators=(',', ':')) + '\n').encode('utf-8')


def _object(pairs):
    result = dict(pairs)
    _require(len(result) == len(pairs), 'Duplicate JSON member.')
    return result


def _metadata(game):
    _require(all(type(game[k]) is str and game[k].strip() for k in _META), 'Invalid listing metadata.')
    slug = game['id']
    _require(3 <= len(slug) <= 30 and slug != 'index'
             and re.fullmatch(r'[a-z][a-z0-9]*(?:-[a-z0-9]+)*', slug), 'Invalid or reserved game ID.')


def encode_entry(entry):
    """Canonical public UTF-8 representation, including the final newline."""
    _require(type(entry) is dict and entry.keys() == {'game', 'html', 'proof'}, 'Invalid public entry.')
    game, html, proof = entry['game'], entry['html'], entry['proof']
    _require(type(game) is dict and game.keys() == {*_META, 'buttons', 'rules', 'solution'},
             'Invalid game fields.')
    _metadata(game)
    _require(type(proof) is dict and type(proof.get('cid')) is int and 0 < proof['cid'] <= 0xffffffff,
             'A verified public contract ID is required.')
    _require(type(html) is str and 0 < len(html) <= _MAX_SCENE
             and len(html.encode('utf-8')) <= _MAX_SCENE and html.strip(), 'Invalid game HTML.')
    rules = game['rules']
    _require(type(rules) is dict and type(rules.get('turns')) is int and 2 <= rules['turns'] <= 15,
             'Invalid turn count.')
    data = _encode(entry)
    _require(len(data) <= _MAX_GAME, 'Game entry is too large.')
    return data


def _release(entry):
    data = encode_entry(entry)
    # Pin the metadata to exactly the bytes that will be uploaded.
    game = json.loads(data, object_pairs_hook=_object)['game']
    row = {key: game[key] for key in _META}
    row.update(max=game['rules']['turns'] * 999, sha256=hashlib.sha256(data).hexdigest())
    return data, row


def listing(entry):
    return _release(entry)[1]


def _index(data):
    _require(len(data) <= _MAX_INDEX, 'Game index is too large.')
    rows = json.loads(data.decode('utf-8'), object_pairs_hook=_object)
    _require(type(rows) is list, 'Expected a JSON catalog array.')
    seen = set()
    for row in rows:
        _require(type(row) is dict and row.keys() == {*_META, 'max', 'sha256'}, 'Invalid catalog row.')
        _metadata(row)
        _require(type(row['max']) is int and row['max'] in range(2 * 999, 15 * 999 + 1, 999)
                 and type(row['sha256']) is str and re.fullmatch('[0-9a-f]{64}', row['sha256']),
                 'Invalid catalog maximum or digest.')
        _require(row['id'] not in seen, 'Duplicate game ID in catalog.')
        seen.add(row['id'])
    return rows


def _api(method, endpoint, payload=None):
    # No signer, shell, custom host, Git credential helper settings or debug variables.
    env = {key: os.environ[key] for key in _ENV if key in os.environ}
    env.update(GH_PROMPT_DISABLED='1', GH_NO_UPDATE_NOTIFIER='1')
    command = ['gh', 'api', '--hostname', 'github.com', '--method', method, '/repos/' + _REPO + '/git/' + endpoint]
    if payload is not None:
        command.extend(['--input', '-'])
    try:
        result = subprocess.run(command, input=_encode(payload) if payload is not None else b'',
                                env=env, capture_output=True, timeout=35, cwd='/')
    except (OSError, subprocess.TimeoutExpired):
        raise RuntimeError('GitHub request unavailable. Check gh authentication and inspect main before retrying.') from None
    if result.returncode:
        # gh can include the request body or credentials in diagnostics. Do not relay them.
        raise RuntimeError('GitHub ' + method + ' ' + endpoint.split('/')[0] +
                           ' failed. Check gh access and main. Retry only the identical release.')
    return json.loads(result.stdout, object_pairs_hook=_object)


def _sha(item):
    value = item['sha']
    _require(type(value) is str and re.fullmatch('[0-9a-f]{40}', value), 'Invalid Git object ID.')
    return value


def _head(ref):
    _require(ref['ref'] == 'refs/heads/main' and ref['object']['type'] == 'commit', 'Unexpected branch.')
    return _sha(ref['object'])


def _tree(sha):
    data = _api('GET', 'trees/' + sha)
    _require(_sha(data) == sha and data.get('truncated') is False, 'Missing or truncated Git tree.')
    items = {item['path']: item for item in data['tree']}
    _require(len(items) == len(data['tree']), 'Duplicate Git tree path.')
    return items


def _files(root):
    tree = root
    for folder in ('jam', 'games'):
        item = _tree(tree).get(folder)
        if item is None:
            return {}
        _require((item['type'], item['mode']) == ('tree', '040000'), 'Expected a regular catalog directory.')
        tree = _sha(item)
    files = _tree(tree)
    for item in files.values():
        _require((item['type'], item['mode']) == ('blob', '100644'), 'Unsafe file or symlink in game catalog.')
    return files


def _blob_id(data):
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


def _existing(files):
    if _INDEX not in files:
        _require(not any(name.endswith('.json') for name in files), 'Existing games have no catalog.')
        return []
    item = files[_INDEX]
    _require(0 < item['size'] <= _MAX_INDEX, 'Invalid catalog size.')
    sha = _sha(item)
    blob = _api('GET', 'blobs/' + sha)
    _require(_sha(blob) == sha and blob['encoding'] == 'base64' and blob['size'] == item['size'],
             'Unexpected catalog blob.')
    data = base64.b64decode(''.join(blob['content'].splitlines()), validate=True)
    _require(len(data) == item['size'] and _blob_id(data) == sha, 'Catalog blob digest mismatch.')
    return _index(data)


def publish(entry):
    """Append one approved release. Never force, merge, replace a game or retry writes."""
    data, row = _release(entry)
    slug = row['id']
    filename, url = slug + '.json', _SITE + '#' + slug
    head = _head(_api('GET', 'ref/heads/main'))
    base = _api('GET', 'commits/' + head)
    _require(_sha(base) == head, 'Unexpected base commit.')
    root = _sha(base['tree'])
    files = _files(root)
    rows = _existing(files)
    found = next((r for r in rows if r['id'] == slug), None)
    if filename in files or found is not None:
        _require(found == row and filename in files and _sha(files[filename]) == _blob_id(data),
                 'Game ID conflict or incomplete publication. Choose a new ID.')
        return url

    index = _encode([row, *rows])
    _require(len(index) <= _MAX_INDEX, 'No capacity for another catalog entry.')
    changes = [dict(path=_DIR + name, mode='100644', type='blob', content=content.decode('utf-8'))
               for name, content in [(filename, data), (_INDEX, index)]]
    tree = _sha(_api('POST', 'trees', dict(base_tree=root, tree=changes)))
    commit = _sha(_api('POST', 'commits', dict(message='Publish Psy Arcade game ' + slug,
                                               tree=tree, parents=[head])))
    # Immutable Git objects created above aren't visible on main until this step.
    # If the head advances after this read, the non-fast-forward update also fails.
    _require(_head(_api('GET', 'ref/heads/main')) == head, 'Concurrent update to main. Recheck the release.')
    result = _api('PATCH', 'refs/heads/main', dict(sha=commit, force=False))
    _require(_head(result) == commit, 'Unconfirmed branch update. Inspect main before retrying.')
    return url


class _NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def _read(opener, name, limit, deadline):
    remaining = deadline - time.monotonic()
    if remaining <= 0:
        raise TimeoutError
    url = _SITE + 'games/' + name + '?check=' + str(time.monotonic_ns())
    request = Request(url, headers={'Cache-Control': 'no-cache', 'Accept': 'application/json'})
    with opener.open(request, timeout=min(10, remaining)) as response:
        return response.read(limit + 1)


def wait_published(entry):
    """Anonymous read-only confirmation, separated from branch writes for safe retries."""
    data, row = _release(entry)
    deadline = time.monotonic() + 130
    opener = build_opener(ProxyHandler({}), _NoRedirect())
    while time.monotonic() < deadline:
        try:
            rows = _index(_read(opener, _INDEX, _MAX_INDEX, deadline))
            if row in rows and _read(opener, row['id'] + '.json', _MAX_GAME, deadline) == data:
                return _SITE + '#' + row['id']
        except (OSError, HTTPException, ValueError, RecursionError):
            pass
        time.sleep(max(0, min(4, deadline - time.monotonic())))
    raise TimeoutError('Pages has not confirmed the catalog and game. Recheck publication without resubmitting.')


def check_available(slug):
    """Read main before a combined deployment. A final race is still guarded by publish()."""
    head = _head(_api('GET', 'ref/heads/main'))
    base = _api('GET', 'commits/' + head)
    _require(_sha(base) == head, 'Unexpected base commit.')
    files = _files(_sha(base['tree']))
    rows = _existing(files)
    _require(slug + '.json' not in files and all(r['id'] != slug for r in rows),
             'Game ID already exists. No transaction was sent.')
