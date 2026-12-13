// Manda el resumen de ventas de la semana. Lo lanza el cron cada lunes a las 9 (crontab.txt).
// Antes de mandar nada apunta la ejecución: si dos servidores lo lanzan a la vez, solo uno manda el correo.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const DB = fileURLToPath(new URL('./ejecuciones.json', import.meta.url));
const semana = process.argv[2] || new Date().toISOString().slice(0, 10);
const servidor = process.argv[3] || 'servidor-1';

function apuntar(clave) {
  // 'wx' = crear solo si no existe: es atómico, como un INSERT con clave única en la base de datos.
  try { fs.writeFileSync(DB + '.' + clave, servidor, {flag: 'wx'}); return true; }
  catch (e) { if (e.code === 'EEXIST') return false; throw e; }
}

if (!apuntar(semana)) {
  console.log(`[${servidor}] Ya se mandó: no hago nada`);
  process.exit(0);
}
const ventas = [{producto: 'Camiseta', total: 480}, {producto: 'Taza', total: 126}, {producto: 'Gorra', total: 210}];
const total = ventas.reduce((s, v) => s + v.total, 0);
// Aquí iría el envío real (SMTP, Resend…); la demo solo lo escribe.
console.log(`[${servidor}] Correo enviado: ${total} €`);
