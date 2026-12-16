"""Local-only publication tests. No CLI execution, credentials or network requests."""
import base64
from copy import deepcopy
import hashlib
from io import BytesIO
import json
import os
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import publish_game as pub

URL = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
API = '/repos/gewenbo01-debug/psy-first-signal-staging/git/'
HEAD, ROOT, JAM, GAMES, NEW_TREE, NEW_HEAD, RIVAL = [str(i) * 40 for i in range(1, 8)]


def entry(slug='pilot-01'):
    game = dict(id=slug, title='星际 · Relay', pitch='Catch the tide.', crew='66', genre='Timing',
                buttons=['A', 'B'], rules=dict(turns=2), solution=[1, 2])
    return dict(game=game, html='<main>¡Hola!</main>\n', proof={'cid': 1001})


def git_id(raw):
    return hashlib.sha1(('blob ' + str(len(raw)) + '\0').encode() + raw).hexdigest()


def tree_item(name, sha):
    return dict(path=name, type='tree', mode='040000', sha=sha)


class FakeGit:
    """A minimal pinned Git tree and ref, including the CLI serialization boundary."""
    def __init__(self):
        self.head = HEAD
        self.calls = []
        self.writes = []
        self.dirs = {ROOT:[tree_item('jam', JAM)], JAM:[tree_item('games', GAMES)], GAMES:[]}
        self.blobs = {}
        self.staged = {}
        self.race = None

    def file(self, name, raw, mode='100644'):
        sha = git_id(raw)
        self.blobs[sha] = raw
        self.dirs[GAMES] = [f for f in self.dirs[GAMES] if f['path'] != name]
        self.dirs[GAMES].append(dict(path=name, type='blob', mode=mode, sha=sha, size=len(raw)))

    def ref(self):
        return dict(ref='refs/heads/main', object=dict(type='commit', sha=self.head))

    def execute(self, method, endpoint, body):
        if method == 'GET':
            if endpoint == 'ref/heads/main':
                return self.ref()
            if endpoint == 'commits/' + self.head:
                return dict(sha=self.head, tree=dict(sha=ROOT))
            if endpoint.startswith('trees/'):
                sha = endpoint.split('/')[1]
                return dict(sha=sha, tree=self.dirs[sha], truncated=False)
            if endpoint.startswith('blobs/'):
                sha = endpoint.split('/')[1]
                raw = self.blobs[sha]
                return dict(sha=sha, size=len(raw), encoding='base64', content=base64.encodebytes(raw).decode())
        self.writes.append((method, endpoint, body))
        if (method, endpoint) == ('POST', 'trees'):
            assert body['base_tree'] == ROOT
            assert len(body['tree']) == 2
            for obj in body['tree']:
                assert obj['mode']=='100644' and obj['type']=='blob'
                assert obj['path'].startswith('jam/games/') and obj['path'].count('/')==2
                self.staged[obj['path']] = obj['content'].encode()
            return dict(sha=NEW_TREE)
        if (method, endpoint) == ('POST', 'commits'):
            assert body['parents']==[HEAD] and body['tree']==NEW_TREE
            if self.race=='before':
                self.head = RIVAL
            return dict(sha=NEW_HEAD)
        if (method, endpoint) == ('PATCH', 'refs/heads/main'):
            assert body == dict(sha=NEW_HEAD, force=False)
            if self.race=='during':
                self.head = RIVAL
                return None
            self.head = NEW_HEAD
            self.dirs[JAM] = [tree_item('games', GAMES)]
            for path, data in self.staged.items():
                self.file(path.split('/')[-1], data)
            return self.ref()
        raise AssertionError('Unexpected API request')

    def __call__(self, args, *, env, input, cwd, capture_output, timeout):
        assert args[:5] == ['gh','api','--hostname','github.com','--method']
        assert args[6].startswith(API)
        assert args[7:] == (['--input', '-'] if input else [])
        assert cwd=='/' and capture_output and timeout > 0
        assert set(env) <= {'PATH','HOME','XDG_CONFIG_HOME','GH_CONFIG_DIR','GH_TOKEN','GITHUB_TOKEN',
                            'GH_PROMPT_DISABLED','GH_NO_UPDATE_NOTIFIER'}
        assert env.get('GH_TOKEN') == 'gh-test'
        method, path = args[5], args[6][len(API):]
        self.calls.append((method, path))
        response = self.execute(method, path, json.loads(input) if input else None)
        return pub.subprocess.CompletedProcess(args, int(response is None), stdout=json.dumps(response).encode(),
                                               stderr=b'sensitive diagnostic')


class Publish(unittest.TestCase):
    def setUp(self):
        self.git = FakeGit()
        for mock in [patch.dict(os.environ, {'PATH':'/unused','HOME':'/test','GH_TOKEN':'gh-test',
                                              'TEST_SIGNING_MATERIAL':'secret','GH_DEBUG':'api','GH_HOST':'host.invalid',
                                              'PSY_TEMP_CREDENTIALS':'private','GIT_SSH_COMMAND':'ignored'}, clear=True),
                     patch.object(pub.subprocess, 'run', side_effect=self.git), patch.object(pub, 'build_opener')]:
            self.opener = mock.start()
            self.addCleanup(mock.stop)

    def test_canonical_data_and_exact_metadata(self):
        obj = entry()
        raw = pub.encode_entry(obj)
        self.assertEqual(raw, (json.dumps(obj, sort_keys=True, ensure_ascii=False, separators=(',', ':'))+'\n').encode())
        self.assertEqual(pub.encode_entry(dict(reversed(list(obj.items())))), raw)
        self.assertEqual(pub.listing(obj), dict(id='pilot-01', title='星际 · Relay', pitch='Catch the tide.',
                         crew='66', genre='Timing', max=1998, sha256=hashlib.sha256(raw).hexdigest()))

    def test_publish_two_files_to_missing_directory_and_replay_without_writes(self):
        self.git.dirs[JAM] = []
        self.assertEqual(pub.publish(entry()), URL+'#pilot-01')
        self.assertEqual(self.git.staged, {'jam/games/pilot-01.json':pub.encode_entry(entry()),
                                           'jam/games/index.json':pub._encode([pub.listing(entry())])})
        self.assertEqual([w[:2] for w in self.git.writes],
                         [('POST','trees'),('POST','commits'),('PATCH','refs/heads/main')])
        self.assertEqual(pub.publish(entry()), URL+'#pilot-01')
        self.assertEqual(len(self.git.writes), 3)

    def test_empty_catalog_or_prepend_existing_games(self):
        self.git.file('index.json',b'[]\n')
        self.assertEqual(pub.publish(entry()), URL+'#pilot-01')
        old = pub.listing(entry())
        second = entry('twin-pilots')
        self.git.head = HEAD
        self.git.staged = {}
        self.assertEqual(pub.publish(second), URL+'#twin-pilots')
        self.assertEqual(set(self.git.staged),{'jam/games/index.json','jam/games/twin-pilots.json'})
        self.assertEqual(json.loads(self.git.staged['jam/games/index.json']), [pub.listing(second),old])
        self.assertEqual(pub.publish(entry()),URL+'#pilot-01')
        self.assertEqual(len(self.git.writes),6)

    def test_invalid_input_does_not_run_gh(self):
        for slug in ['', 'xy', 'x'*31, '1abc', '-name', 'x--y', 'A-B', 'abc-', 'index',
                     'a/b', 'a.b', '../path', 'a%2fb', 'a_b', 'abé', 'abc\n', 42]:
            with self.subTest(slug=slug), self.assertRaises(ValueError):
                pub.publish(entry(slug))
        for edit in [dict(extra=1), dict(proof=None), dict(proof={}), dict(proof={'cid':0}),
                     dict(proof={'cid':True}), dict(proof={'cid':'4'}), dict(proof={'cid':2**32}),
                     dict(html='✦'*16385), dict(proof={'cid':1, 'data':'x'*262144}),
                     dict(html=''), dict(game={}), dict(game={**entry()['game'],'private':'unused'}),
                     dict(game={**entry()['game'],'rules':{'turns':1}}),
                     dict(game={**entry()['game'],'rules':{'turns':True}})]:
            with self.assertRaises(ValueError):
                pub.publish({**entry(),**edit})
        self.assertFalse(self.git.calls)

    def test_conflicts_and_partial_publication_fail_closed(self):
        obj = entry()
        self.git.file('index.json',pub._encode([pub.listing(obj)]))
        with self.assertRaises(ValueError):
            pub.publish(obj)
        self.git.file('pilot-01.json',b'changed')
        with self.assertRaises(ValueError):
            pub.publish(obj)
        self.git.file('pilot-01.json',pub.encode_entry(obj))
        with self.assertRaises(ValueError):
            pub.publish({**obj,'html':'<main>Changed</main>'})
        for raw in [b'[]',b'{}',b'[{"id":1,"id":2}]',pub._encode([pub.listing(obj)]*2),
                    b' '*(pub._MAX_INDEX+1)]:
            self.git.file('index.json',raw)
            with self.assertRaises(ValueError):
                pub.publish(obj)
        self.assertFalse(self.git.writes)

    def test_symlinks_in_path_and_catalog_rejected(self):
        for path in (ROOT,JAM):
            before = deepcopy(self.git.dirs[path])
            self.git.dirs[path][0].update(type='blob',mode='120000')
            with self.assertRaises(ValueError):
                pub.publish(entry())
            self.git.dirs[path]=before
        for name in ['index.json','pilot-01.json']:
            self.git.dirs[GAMES]=[]
            self.git.file(name,b'../unrelated',mode='120000')
            with self.assertRaises(ValueError):
                pub.publish(entry())
        self.assertFalse(self.git.writes)

    def test_concurrency_never_forces_or_retries(self):
        for point in ['before','during']:
            self.git.head=HEAD
            self.git.writes=[]
            self.git.race=point
            with self.assertRaises((ValueError,RuntimeError)) as exc:
                pub.publish(entry())
            self.assertNotIn('sensitive diagnostic',str(exc.exception))
            self.assertEqual(self.git.head,RIVAL)
            self.assertEqual(len(self.git.writes), 2 if point=='before' else 3)

    def test_wait_requires_exact_row_and_bytes_without_credentials(self):
        row = pub.listing(entry())
        wrong = dict(row, title='Stale metadata')
        responses = iter([OSError(), pub._encode([wrong]), pub._encode([row]),b'old bytes',
                          pub._encode([row]), pub.encode_entry(entry())])
        paths = []
        def answer(request,timeout):
            self.assertLessEqual(timeout,10)
            self.assertEqual(request.get_method(),'GET')
            self.assertFalse(request.has_header('Authorization') or request.has_header('Cookie'))
            self.assertTrue(request.full_url.startswith(URL+'games/'))
            paths.append(request.full_url.split('?')[0].split('/')[-1])
            value=next(responses)
            if isinstance(value,Exception):
                raise value
            return BytesIO(value)
        self.opener.return_value.open.side_effect = answer
        with patch.object(pub.time, 'sleep'):
            self.assertEqual(pub.wait_published(entry()), URL+'#pilot-01')
        self.assertEqual(paths, ['index.json','index.json','index.json','pilot-01.json','index.json','pilot-01.json'])
        self.assertFalse(self.git.calls)

    def test_wait_bounded_when_pages_unavailable(self):
        now = [0]
        self.opener.return_value.open.side_effect = TimeoutError
        with patch.object(pub.time, 'monotonic', side_effect=lambda:now[0]), \
             patch.object(pub.time, 'sleep', side_effect=lambda delay:now.__setitem__(0,now[0]+delay)):
            with self.assertRaises(TimeoutError):
                pub.wait_published(entry())
        self.assertEqual(now[0],130)
        self.assertFalse(self.git.calls)


if __name__ == '__main__':
    unittest.main()
