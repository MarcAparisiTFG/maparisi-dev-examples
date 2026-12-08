// XSS: una caja de comentarios de prueba, en local y sin dependencias.
// Uso: node servidor.mjs   → http://localhost:4810
//   /            pinta cada comentario con innerHTML (vulnerable)
//   /?modo=texto pinta cada comentario con textContent (seguro)
//   /archivos    selector de archivos que enseña los nombres con innerHTML (vulnerable)
//   /foto.svg    un SVG con <script>: abierto directamente, se ejecuta
// Los comentarios se guardan en la memoria del servidor: quien abra la página después los recibe.
// Solo para probar en tu máquina. No lo subas a ningún sitio.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const PUERTO = Number(process.env.PUERTO ?? 4810);
const comentarios = [{autor: 'Ana', texto: 'Muy buen artículo, gracias.'}];

const pagina = modo => `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Blog de prueba</title>
<style>
  body { font: 18px system-ui; max-width: 640px; margin: 40px auto; padding: 0 16px; }
  header { display: flex; justify-content: space-between; color: #555; }
  .comentario { border-top: 1px solid #ddd; padding: 12px 0; }
  .autor { font-weight: 600; }
  textarea { width: 100%; height: 70px; font: 16px ui-monospace, monospace; }
  code { background: #f2f2f2; padding: 2px 6px; border-radius: 4px; }
</style>
<header><span>Blog de prueba</span><span id="usuario"></span></header>
<h1>Comentarios</h1>
<p>Se pintan con <code>${modo === 'texto' ? 'textContent' : 'innerHTML'}</code></p>
<div id="lista"></div>
<form id="formulario">
  <textarea name="texto" placeholder="Escribe un comentario"></textarea>
  <button>Enviar</button>
</form>
<script>
  const MODO = ${JSON.stringify(modo)};
  const lista = document.getElementById('lista');

  async function pintar() {
    const comentarios = await (await fetch('/comentarios')).json();
    lista.replaceChildren();
    for (const c of comentarios) {
      const caja = document.createElement('div');
      caja.className = 'comentario';
      const autor = document.createElement('div');
      autor.className = 'autor';
      autor.textContent = c.autor;
      const texto = document.createElement('div');
      texto.className = 'texto';
      if (MODO === 'texto') texto.textContent = c.texto;   // seguro: se pinta como texto
      else texto.innerHTML = c.texto;                      // vulnerable: se interpreta como HTML
      caja.append(autor, texto);
      lista.append(caja);
    }
  }

  document.getElementById('formulario').addEventListener('submit', async e => {
    e.preventDefault();
    const texto = e.target.texto.value;
    await fetch('/comentarios', {method: 'POST', body: JSON.stringify({autor: 'Visitante', texto})});
    e.target.reset();
    pintar();
  });

  fetch('/api/yo').then(r => r.json()).then(yo => { document.getElementById('usuario').textContent = 'Sesión de ' + yo.usuario; });
  pintar();
</script>
</html>`;

// Selector de archivos que enseña los nombres elegidos antes de subirlos, con innerHTML (vulnerable):
// un archivo llamado <img src=x onerror=alert(1)>.png ejecuta código solo con elegirlo.
const archivos = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Subir archivos</title>
<style>
  body { font: 18px system-ui; max-width: 640px; margin: 40px auto; padding: 0 16px; }
  li { padding: 6px 0; }
</style>
<h1>Subir archivos</h1>
<input type="file" id="selector" multiple>
<ul id="elegidos"></ul>
<script>
  document.getElementById('selector').addEventListener('change', e => {
    const lista = document.getElementById('elegidos');
    lista.innerHTML = '';
    for (const f of e.target.files) lista.innerHTML += '<li>' + f.name + '</li>';   // vulnerable
  });
</script>
</html>`;

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/archivos') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(archivos);
  }
  if (url.pathname === '/foto.svg') {
    // Un SVG «subido» por alguien: abierto directamente desde tu dominio, su <script> se ejecuta.
    res.setHeader('Content-Type', 'image/svg+xml');
    return res.end(await readFile(new URL('./foto.svg', import.meta.url)));
  }
  if (url.pathname === '/') {
    // Dos cookies: la de sesión con HttpOnly (JavaScript no la puede leer) y una normal.
    res.setHeader('Set-Cookie', ['sesion=s3cr3t0-de-marta; HttpOnly; SameSite=Lax; Path=/', 'tema=oscuro; SameSite=Lax; Path=/']);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(pagina(url.searchParams.get('modo') === 'texto' ? 'texto' : 'html'));
  }
  if (url.pathname === '/comentarios' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(comentarios));
  }
  if (url.pathname === '/comentarios' && req.method === 'POST') {
    let cuerpo = '';
    for await (const trozo of req) cuerpo += trozo;
    const {autor, texto} = JSON.parse(cuerpo);
    comentarios.push({autor: String(autor), texto: String(texto)});
    res.statusCode = 201;
    return res.end();
  }
  if (url.pathname === '/comentarios' && req.method === 'DELETE') {
    comentarios.length = 1;
    return res.end();
  }
  if (url.pathname === '/api/yo') {
    // Responde con datos privados solo si llega la cookie de sesión.
    const conSesion = (req.headers.cookie ?? '').includes('sesion=s3cr3t0-de-marta');
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(conSesion ? {usuario: 'Marta', email: 'marta@example.com'} : {usuario: null}));  // secretos: permitido
  }
  res.statusCode = 404;
  res.end();
}).listen(PUERTO, '127.0.0.1', () => console.log(`http://localhost:${PUERTO}  (seguro: http://localhost:${PUERTO}/?modo=texto)`));
