// ¿Qué deja DOMPurify de un comentario con código? Prueba en Node con jsdom (sin navegador).
// Instala antes las dependencias: npm install
// Uso: node dompurify-limpia.cjs
const {JSDOM} = require('jsdom');
const createDOMPurify = require('dompurify');
const DOMPurify = createDOMPurify(new JSDOM('').window);

console.log('DOMPurify', DOMPurify.version);
for (const html of [
  `<img src=x onerror="alert('Código de un comentario')">`,
  `<b>Hola</b> <a href="https://illetadigital.com">mi web</a><script>alert(1)</script>`,
]) console.log(html, '\n  →', DOMPurify.sanitize(html));
