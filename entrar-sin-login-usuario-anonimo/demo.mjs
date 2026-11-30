// Usuario anónimo en Supabase, paso a paso, contra el Supabase local de esta carpeta (supabase start).
// Cada "móvil" es un cliente distinto, sin sesión guardada: lo que en el teléfono sería la app recién instalada.
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const st = JSON.parse(execFileSync('supabase', ['status', '-o', 'json'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString());
const URL = st.API_URL, KEY = st.PUBLISHABLE_KEY ?? st.ANON_KEY;
const movil = () => createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const token = s => JSON.parse(Buffer.from(s.access_token.split('.')[1], 'base64url').toString());
// Correo y contraseña de mentira para la demo local.
const CORREO = 'marc@ejemplo.com'; // secretos: permitido
const CLAVE = 'una-contraseña-larga'; // secretos: permitido
const titulo = t => console.log(`\n== ${t} ==`);
// Con PAUSAS=1 se para antes de cada paso hasta que exista el archivo .sigue (para mirar el panel entre pasos).
const pausa = async () => {
  if (!process.env.PAUSAS) return;
  console.log('(pausa: crea el archivo .sigue para continuar)');
  while (!existsSync('.sigue')) await new Promise(r => setTimeout(r, 300));
  rmSync('.sigue');
};

titulo('1 · Abres la app por primera vez: cuenta anónima');
const a = movil();
const { data: da, error: ea } = await a.auth.signInAnonymously();
if (ea) throw ea;
const A = da.user.id;
const ta = token(da.session);
console.log('id del usuario:', A);
console.log('correo:', da.user.email || '(ninguno)');
console.log('token →', JSON.stringify({ sub: ta.sub, role: ta.role, is_anonymous: ta.is_anonymous }));
const { data: pa } = await a.from('perfiles').insert({ nombre: 'Marc' }).select();
console.log('insert perfiles →', JSON.stringify(pa));

await pausa();
titulo('2 · Otro móvil intenta cambiar y borrar ese perfil');
const b = movil();
const { data: db } = await b.auth.signInAnonymously();
console.log('id del otro móvil:', db.user.id);
const up = await b.from('perfiles').update({ nombre: 'Bot' }).eq('id', A).select();
console.log('update perfiles where id = A →', JSON.stringify(up.data), up.error?.message ?? '', `(${up.data.length} filas)`);
const del = await b.from('perfiles').delete().eq('id', A).select();
console.log('delete perfiles where id = A →', JSON.stringify(del.data), `(${del.data.length} filas)`);
const { data: sigue } = await a.from('perfiles').select('nombre').eq('id', A);
console.log('el perfil de A sigue:', JSON.stringify(sigue));

await pausa();
titulo('3 · Borras la app sin vincular: el token se va con ella');
const e = movil();
const { data: de } = await e.auth.signInAnonymously();
await e.from('perfiles').insert({ nombre: 'Laura' });
console.log('antes de borrar, id:', de.user.id);
const e2 = movil();                       // la app reinstalada: no hay sesión guardada
const { data: de2 } = await e2.auth.signInAnonymously();
console.log('al reinstalar, id:', de2.user.id, de2.user.id === de.user.id ? '(el mismo)' : '(otro usuario)');
const { data: suyo } = await e2.from('perfiles').select('nombre');
console.log('sus datos:', JSON.stringify(suyo));

await pausa();
titulo('4 · Vincular un correo: el mismo usuario, ahora con correo');
const r1 = await a.auth.updateUser({ email: CORREO });
if (r1.error) throw r1.error;
const r2 = await a.auth.updateUser({ password: CLAVE });
if (r2.error) throw r2.error;
const { data: ua } = await a.auth.getUser();
console.log('id:', ua.user.id, ua.user.id === A ? '(el mismo)' : '(otro)');
console.log('correo:', ua.user.email, '· is_anonymous:', ua.user.is_anonymous);
const otro = movil();                     // otro teléfono, entrando con el correo
const { data: dl, error: el } = await otro.auth.signInWithPassword({ email: CORREO, password: CLAVE });
if (el) throw el;
const { data: pl } = await otro.from('perfiles').select('nombre');
console.log('desde otro móvil con el correo → id:', dl.user.id, dl.user.id === A ? '(el mismo)' : '(otro)', '· perfil:', JSON.stringify(pl));

await pausa();
titulo('5 · Un bot crea cuentas sin rellenar nada');
let bot = null, n = 0;
for (;;) {
  const c = movil();
  const { data, error } = await c.auth.signInAnonymously();
  n++;
  if (error) { console.log(`cuenta ${n}: ✗ ${error.status} ${error.message}`); break; }
  bot ??= c;
  if (n <= 3 || n % 10 === 0) console.log(`cuenta ${n}: ✓ ${data.user.id}`);
  if (n > 200) break;
}

await pausa();
titulo('6 · La parte que cuesta dinero, con límite por usuario');
for (let i = 1; i <= 110; i++) {
  const { data, error } = await bot.rpc('pedir_ia', { texto: 'Resume esta vía: salida en la regleta, top en el bidedo' });
  if (error || i <= 3 || i >= 99) console.log(`petición ${i}:`, error ? `✗ ${error.message}` : `✓ ${data}`);
  if (error) break;
}
