"""Loopback integration tests. No keys, external network or proof service."""
import contextlib
import http.client
import io
import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'scripts'))
import moon_play as game

PAIR = dict(cid=1657, owner=42, delegate=39, nonce=1)
GRANT = dict(action='registered', active=True, inward=1000064000, **PAIR)
BOTH = dict(schema='psy.moon-pass.v1', runs=[10856025,10856024], **PAIR)


class Play(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = root = Path(folder.name)
        (root/'assets').mkdir()
        for f in ['index.html','sky-relay.js','style.css','guide.html','unlisted']:
            (root/f).write_text('<html><head></head></html>')
        self.sent = []
        def settle(data):
            self.sent.append(data)
            return {'action':'mint_confirmed'}
        self.host = h = game.server_for(GRANT, settle, root)
        self.addCleanup(h.server_close)
        self.addCleanup(h.shutdown)
        threading.Thread(target=h.serve_forever, kwargs={'poll_interval':0.01}, daemon=True).start()

    def call(self, data=BOTH, path='/settle', **changes):
        sock = http.client.HTTPConnection(self.host.authority, timeout=3)
        headers = {'Host':self.host.authority,'Origin':'http://'+self.host.authority,
                   'Content-Type':'application/json', 'X-Moon-Session':self.host.ticket, **changes}
        try:
            with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                sock.request('GET' if data is None else 'POST', path, None if data is None else json.dumps(data), headers)
                response = sock.getresponse()
                return response.status, response.read()
        finally:
            sock.close()

    def test_serves_only_public_files(self):
        self.assertNotIn(self.host.ticket.encode(), self.call(None,'/')[1])
        self.assertIn(b'42.39.1', self.call(None,'/')[1])
        for path in ['/session.keystore','/unlisted','/../index.html','/assets/../index.html']:
            self.assertEqual(self.call(None,path)[0],404)

    def test_wrong_origin_session_and_host(self):
        for headers in [{'X-Moon-Session':''},{'Origin':'https://example.org'},{'Host':'localhost'},{'Content-Type':'text/plain'}]:
            self.assertEqual(self.call(**headers)[0],403)
        self.assertEqual(self.sent,[])

    def test_one_good_request(self):
        for changes in [dict(owner=43),dict(delegate=2),dict(cid=1),dict(nonce=2),dict(runs=[0,0]),dict(fee=0)]:
            self.assertEqual(self.call({**BOTH,**changes})[0],400)
        self.assertEqual(self.call()[0],200)
        self.assertEqual(self.call()[0],409)
        self.assertEqual(self.sent,[BOTH])

    def test_uncertain_does_not_retry(self):
        def fail(data):
            self.sent.append(data)
            raise TimeoutError()
        self.host.submit = fail
        self.assertEqual(self.call()[0],503)
        self.assertEqual(self.call()[0],409)
        self.assertEqual(self.sent,[BOTH])

    def test_inactive_and_expired(self):
        for changes in [dict(active=False),dict(inward=0),dict(pending=True)]:
            with self.assertRaises(game.session.Stop):
                game.server_for({**GRANT,**changes},None,self.root)
        self.host.end = 0
        self.assertEqual(self.call()[0],409)
        self.assertEqual(self.sent,[])


if __name__ == '__main__':
    unittest.main()
