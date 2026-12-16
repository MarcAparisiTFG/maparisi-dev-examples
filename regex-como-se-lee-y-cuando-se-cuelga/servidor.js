// Un servidor mínimo que comprueba la dirección de un artículo. Uso: node servidor.js con|sin
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {CON, SIN} from './regex.js';

const regex = process.argv[2] === 'con' ? CON : SIN;
createServer((req, res) => {
  const {pathname, searchParams} = new URL(req.url, 'http://localhost');
  if (pathname === '/') return res.setHeader('content-type', 'text/html').end(readFileSync('formulario.html'));
  if (pathname === '/hola') return res.end('hola\n');
  const valida = regex.test(searchParams.get('slug') ?? ''); // mientras esto no acabe, no se atiende a nadie más
  res.statusCode = valida ? 200 : 400;
  res.end(valida ? 'válida\n' : 'no válida\n');
}).listen(3100, () => console.log('http://localhost:3100'));
