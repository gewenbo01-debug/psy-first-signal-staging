#!/usr/bin/env python3
"""Run the trusted Moon Mirror build with a one-use, loopback-only session signer."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import secrets
import sys
import tempfile
import threading
import time

import moon_session as session


class Game(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(10)

    def log_message(self, *args):
        pass

    def reply(self, code, body=b'', kind='text/plain'):
        self.send_response(code)
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Referrer-Policy', 'no-referrer')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://coordinator-stg.psy-protocol.xyz https://realm0-stg.psy-protocol.xyz https://realm1-stg.psy-protocol.xyz https://services-stg.psy-protocol.xyz; frame-ancestors 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'")
        self.end_headers()
        self.wfile.write(body)

    def same_host(self):
        return self.headers.get_all('Host') == [self.server.authority]

    def do_GET(self):
        path = self.path.partition('?')[0]
        if not self.same_host() or path not in self.server.files:
            return self.reply(404)
        body, kind = self.server.files[path]
        self.reply(200, body, kind)

    def do_POST(self):
        service = self.server
        if not (self.same_host() and self.path == '/settle' and
                self.headers.get_all('Origin') == ['http://' + service.authority] and
                self.headers.get_all('Content-Type') == ['application/json'] and
                self.headers.get_all('X-Moon-Session') == [service.ticket] and
                not self.headers.get_all('Transfer-Encoding')):
            return self.reply(403)
        size = self.headers.get_all('Content-Length', [])
        if len(size) != 1 or not re.fullmatch('[1-9][0-9]{0,3}', size[0]) or int(size[0]) > 4096:
            return self.reply(400)
        try:
            expected = service.grant
            data = session.request(session.parse(self.rfile.read(int(size[0]))), expected['owner'], expected['cid'])
            if any(data[k] != expected[k] for k in ['delegate','nonce']):
                return self.reply(400)
        except (ValueError, TypeError, KeyError, session.Stop):
            return self.reply(400)
        with service.guard:
            if time.monotonic() >= service.end or service.used:
                return self.reply(409)
            service.used = True
        # After this point every error is ambiguous. Never call the signer twice.
        try:
            result = service.submit(data)
            session.require(result['action'] == 'mint_confirmed')
            print(json.dumps(result), flush=True)
        except Exception:
            print('Check the session with confirm before taking any other action.', file=sys.stderr)
            return self.reply(503)
        self.reply(200, b'{"confirmed":true}', 'application/json')


def server_for(grant, submit, root):
    session.require(grant['action'] == 'registered' and grant['active'] and not grant.get('pending') and grant['inward'] >= session.sd.MAX_FEE,
                    'Confirm the grant and fund the session wallet before playing.')
    ticket = secrets.token_hex(32)
    scope = '.'.join(str(session.uint(grant[k])) for k in ['owner','delegate','nonce'])
    # Only the released client and static art are served. No directory listing,
    # wallet, request files, scenes, arbitrary URLs or proxy operations.
    files = {}
    for name in ['index.html','style.css','sky-relay.js', 'guide.html']:
        path = root / name
        session.require(path.is_file() and not path.is_symlink(), 'Run npm run build first.')
        body = path.read_bytes()
        if name == 'index.html':
            tag = f'<meta name="moon-session" content="{scope}">'.encode()
            body = body.replace(b'</head>', tag + b'</head>', 1)
        files['/' + name] = (body, mimetypes.guess_type(name)[0] or 'application/octet-stream')
    files['/'] = files['/index.html']
    for path in (root / 'assets').iterdir():
        if not path.is_symlink() and path.is_file() and (path.name == 'flight.js' or path.suffix in ('.woff2','.svg','.jpg','.png')):
            files['/assets/'+path.name] = (path.read_bytes(), mimetypes.guess_type(path.name)[0])
    server = ThreadingHTTPServer(('127.0.0.1', 0), Game)
    server.daemon_threads = False
    server.authority = '127.0.0.1:' + str(server.server_port)
    server.files, server.ticket, server.grant, server.submit = files, ticket, grant, submit
    server.end, server.used, server.guard = time.monotonic()+900, False, threading.Lock()
    return server


def main():
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument('--owner', type=int, required=True)
    parser.add_argument('--work', type=Path, required=True)
    parser.add_argument('--send', action='store_true', help='Arm one settlement from the local game for 15 minutes')
    args = parser.parse_args()
    common = ['--owner', str(args.owner), '--work', str(args.work)]
    if not args.send:
        print('Plan only. Play two wins and click Settle & mint once to claim on Psy Staging.')
        return
    session.password()
    grant = session.run(['status', *common])
    def submit(data):
        with tempfile.TemporaryDirectory() as temp:
            file = Path(temp)/'replays.json'
            session.reserve(file, data)
            return session.run(['settle', *common, '--file', str(file), '--send'])
    with server_for(grant, submit, session.ROOT/'dist') as server:
        print(f"http://{server.authority}/#moon-mirror?pass={args.owner}.{grant['delegate']}&local={server.ticket}", flush=True)
        print('Local session armed for one settlement. Keep this terminal open. Press Ctrl+C to stop.', flush=True)
        server.timeout = 1
        while time.monotonic() < server.end:
            server.handle_request()


if __name__ == '__main__':
    os.umask(0o077)
    try:
        main()
    except KeyboardInterrupt:
        pass
    except session.Stop as error:
        sys.exit(str(error))
    except Exception:
        sys.exit('Could not start a verified session. Check status and the SDK build.')
