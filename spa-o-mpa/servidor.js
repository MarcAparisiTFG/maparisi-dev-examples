// Sirve la misma tienda de dos formas: /mpa/... (página entera en cada enlace) y /spa/... (un HTML y datos por fetch).
// Uso: node servidor.js   → http://localhost:3098/mpa/zapatillas y http://localhost:3098/spa/zapatillas
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {CATEGORIAS, PRODUCTOS} from './datos.js';
import {pagina} from './mpa/plantilla.js';

const PORT = Number(process.env.PORT || 3098);
const send = (res, type, body) => { res.writeHead(200, {'content-type': type}); res.end(body); };

createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const [, zona, cat] = url.pathname.split('/');
  console.log(req.method, url.pathname + url.search);
  if (zona === 'mpa' && cat === 'estilos.css') return send(res, 'text/css', readFileSync('mpa/estilos.css'));
  if (zona === 'mpa' && CATEGORIAS.includes(cat)) return send(res, 'text/html; charset=utf-8', pagina(cat));
  if (zona === 'spa' && cat === 'app.js') return send(res, 'text/javascript', readFileSync('spa/app.js'));
  if (zona === 'spa') return send(res, 'text/html; charset=utf-8', readFileSync('spa/index.html'));
  if (zona === 'api' && cat === 'productos') return send(res, 'application/json', JSON.stringify(PRODUCTOS[url.searchParams.get('cat')] || []));
  res.writeHead(404); res.end();
}).listen(PORT, () => console.log(`Tienda en http://localhost:${PORT}`));
