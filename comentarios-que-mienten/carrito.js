import { getProductos } from './pagos.js';

// El precio ya viene en euros,
// se puede usar directamente.
export function totalCarrito() {
  let total = 0;
  for (const p of getProductos()) {
    total += p.precio;
  }
  return `${total} €`;
}
