// SPA: el HTML llega una sola vez; después, cada enlace lo resuelve este JavaScript.
const app = document.getElementById('app');
const pintar = (cat, productos) => `<h1>${cat}</h1><ul>` +
  productos.map(([n, p]) => `<li>${n} · ${p} €</li>`).join('') + '</ul>';

async function cargar(cat) {
  const res = await fetch(
    '/api/productos?cat=' + cat);
  const productos = await res.json();
  app.innerHTML = pintar(cat, productos);
}

document.addEventListener('click', e => {
  const a = e.target.closest('a[data-cat]');
  if (!a) return;
  e.preventDefault();
  cargar(a.dataset.cat);
  history.pushState({}, '', a.href);
});

// El botón de atrás también es cosa nuestra.
window.addEventListener('popstate', () =>
  cargar(location.pathname.slice(5)));

cargar(location.pathname.slice(5) || 'zapatillas');
