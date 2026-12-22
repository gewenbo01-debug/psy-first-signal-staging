import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { dist, publicFiles } from './build.mjs';

const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.json':'application/json',
  '.md':'text/markdown; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg',
  '.zip':'application/zip', '.woff2':'font/woff2', '.bin':'application/octet-stream',
};

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow:'GET, HEAD' }).end();
    return;
  }
  // Only serve this build's manifest. No directory listing or source tree fallback.
  const path = req.url.split('?')[0];
  const name = path === '/' ? 'index.html' : path.slice(1);
  if (!path.startsWith('/') || !publicFiles.has(name)) {
    res.writeHead(404).end('File not found.');
    return;
  }
  const file = join(dist, name);
  const info = statSync(file, { throwIfNoEntry:false });
  if (!info?.isFile()) {
    res.writeHead(404).end('File not found.');
    return;
  }
  res.writeHead(200, {
    'Content-Type':types[extname(name)] || 'text/plain; charset=utf-8',
    'Content-Length':info.size,
    'X-Content-Type-Options':'nosniff',
    'X-Frame-Options':'DENY',
    'Cache-Control':'no-store',
  });
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).on('error', () => res.destroy()).pipe(res);
});
const port = Number(process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => {
  console.log('Psy Arcade is ready at http://127.0.0.1:' + server.address().port + '/');
});
