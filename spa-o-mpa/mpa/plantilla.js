// MPA: el servidor monta la página ENTERA en cada enlace (cabecera, menú, buscador y productos).
import {CATEGORIAS, PRODUCTOS} from '../datos.js';

export function pagina(cat) {
  const menu = CATEGORIAS.map(c => `<a href="/mpa/${c}">${c}</a>`).join('');
  const lista = PRODUCTOS[cat].map(([n, p]) => `<li>${n} · ${p} €</li>`).join('');
  return `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Tienda · ${cat}</title><link rel="stylesheet" href="/mpa/estilos.css"></head>
<body>
  <header>Mi tienda</header>
  <nav>${menu}</nav>
  <input id="buscador" placeholder="Buscar…">
  <main><h1>${cat}</h1><ul>${lista}</ul></main>
</body>
</html>`;
}
