// Uso: node colgar.js con|sin   → una petición mal escrita y, justo después, otra persona que pide /hola.
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {DIRECCION} from './regex.js';

const servidor = spawn(process.execPath, ['servidor.js', process.argv[2] ?? 'sin']);
await once(servidor.stdout, 'data');
const inicio = performance.now();
const pedir = async ruta => {
  const res = await fetch('http://localhost:3100' + ruta);
  console.log(`${res.status}  ${((performance.now() - inicio) / 1000).toFixed(2)} s  GET ${ruta}`);
};
const mala = pedir(`/blog?slug=${DIRECCION}-`);
await new Promise(r => setTimeout(r, 100));
await Promise.all([mala, pedir('/hola')]);
servidor.kill();
