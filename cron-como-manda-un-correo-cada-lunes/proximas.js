// ¿Cuándo se ejecuta «0 9 * * 1»? El cron va en UTC: aquí se ve la hora que es en Madrid.
// Uso: node proximas.js "0 9 * * 1" 2026-12-13 3   (expresión, desde, cuántas)
const [expr = '0 9 * * 1', desde = new Date().toISOString().slice(0, 10), n = '3'] = process.argv.slice(2);

function campo(txt, min, max) {
  const out = new Set();
  for (const parte of txt.split(',')) {
    const [rango, paso = '1'] = parte.split('/');
    const [a, b] = rango === '*' ? [min, max] : rango.split('-').map(Number);
    for (let v = a; v <= (b ?? (parte.includes('/') ? max : a)); v += Number(paso)) out.add(v);
  }
  return out;
}
const [mi, h, dm, mes, ds] = expr.split(/\s+/);
const C = {mi: campo(mi, 0, 59), h: campo(h, 0, 23), dm: campo(dm, 1, 31), mes: campo(mes, 1, 12), ds: campo(ds, 0, 6)};
const madrid = d => d.toLocaleString('es-ES', {timeZone: 'Europe/Madrid', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'});
const utc = d => d.toLocaleString('es-ES', {timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'});

let t = new Date(desde + 'T00:00:00Z'), found = 0;
console.log(`$ node proximas.js "${expr}"`);
while (found < Number(n)) {
  if (C.mi.has(t.getUTCMinutes()) && C.h.has(t.getUTCHours()) && C.dm.has(t.getUTCDate()) && C.mes.has(t.getUTCMonth() + 1) && C.ds.has(t.getUTCDay())) {
    console.log(`UTC ${utc(t)}  →  Madrid ${madrid(t)}`); found++;
  }
  t = new Date(t.getTime() + 60000);
}
