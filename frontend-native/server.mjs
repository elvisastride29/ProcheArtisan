// Serveur local sans dépendance : fichiers statiques, repli SPA et relais /api et /storage vers Laravel.
import { createReadStream, statSync } from 'node:fs';
import http from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const dist = process.argv.includes('--dist');
const root = dist ? join(here, 'dist') : here;
const port = Number(process.env.PORT || 4300);
const api = new URL(process.env.API_TARGET || 'http://127.0.0.1:8000');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon',
};

const isFile = (path) => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};

function fileFor(pathname) {
  // En développement, seuls ces dossiers sont exposés ; public/ est servi à la racine.
  const bases = dist
    ? [[root, pathname]]
    : /^\/(src|styles|assets)\//.test(pathname) ? [[root, pathname]] : [[join(root, 'public'), pathname]];
  for (const [base, path] of bases) {
    const file = resolve(base, `.${path}`);
    if (file.startsWith(resolve(base) + sep) && isFile(file)) return file;
  }
  return null;
}

function proxy(request, response) {
  const upstream = http.request(
    { hostname: api.hostname, port: api.port, path: request.url, method: request.method, headers: { ...request.headers, host: api.host } },
    (answer) => {
      response.writeHead(answer.statusCode, answer.headers);
      answer.pipe(response);
    },
  );
  upstream.on('error', () => {
    response.writeHead(502, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'API Laravel injoignable.' }));
  });
  request.pipe(upstream);
}

http
  .createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }
    if (/^\/(api|storage)(\/|$)/.test(pathname)) return proxy(request, response);

    let file = fileFor(pathname);
    if (!file) {
      // Une URL sans extension est une route de l'application ; un fichier manquant reste une 404.
      if (extname(pathname)) {
        response.writeHead(404).end('Introuvable');
        return;
      }
      file = join(root, 'index.html');
    }
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    createReadStream(file).pipe(response);
  })
  .listen(port, 'localhost', () => console.log(`http://localhost:${port} (${dist ? 'dist' : 'développement'})`));
