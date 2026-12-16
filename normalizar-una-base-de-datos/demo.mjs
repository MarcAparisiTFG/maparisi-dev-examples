// Normaliza una tabla de pedidos paso a paso con SQLite (viene dentro de Node: no hay que instalar nada).
// Uso: node demo.mjs
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

export const sql = f => readFileSync(new URL(`./sql/${f}.sql`, import.meta.url), 'utf8');

export function recorrer(ver = () => {}) {
  const db = new DatabaseSync(':memory:');
  const todo = (q, ...p) => db.prepare(q).all(...p);
  const run = (q, ...p) => Number(db.prepare(q).run(...p).changes);
  const r = {};
  const guarda = (clave, titulo, filas) => { r[clave] = filas; ver(titulo, filas); };

  db.exec(sql('0-sin-normalizar'));
  guarda('plana', 'Sin normalizar: todo en una tabla', todo('SELECT * FROM pedidos'));

  // El problema: el email nuevo llega con el último pedido y los anteriores se quedan con el viejo.
  db.exec('BEGIN');
  run("UPDATE pedidos SET email = 'marta@nuevo.test' WHERE pedido = 104");  // correo de mentira (secretos: permitido)
  guarda('aMedias', 'Cambio el email en un pedido y los anteriores siguen con el viejo', todo('SELECT pedido, cliente, email FROM pedidos'));
  db.exec('ROLLBACK');
  db.exec('BEGIN');
  guarda('filasAntes', 'Filas que hay que tocar para cambiar el email de Marta',
    [{filas: run("UPDATE pedidos SET email = 'marta@nuevo.test' WHERE cliente = 'Marta'")}]);  // correo de mentira (secretos: permitido)
  db.exec('ROLLBACK');

  // Un cuarto producto no cabe: hay que cambiar la tabla (y el código que la usa).
  db.exec('BEGIN');
  db.exec('ALTER TABLE pedidos ADD COLUMN producto4 TEXT');
  guarda('cuatro', 'El cuarto producto obliga a añadir una columna', todo('SELECT pedido, producto1, producto2, producto3, producto4 FROM pedidos'));
  db.exec('ROLLBACK');

  db.exec(sql('1-primera-forma-normal'));
  guarda('lineas1', 'Primera forma normal: una fila por producto del pedido', todo('SELECT * FROM lineas ORDER BY pedido, rowid'));

  db.exec(sql('2-segunda-forma-normal'));
  guarda('productos', 'Segunda forma normal · productos', todo('SELECT * FROM productos'));
  guarda('pedidos2', 'Segunda forma normal · pedidos', todo('SELECT * FROM pedidos ORDER BY pedido'));
  guarda('lineas2', 'Segunda forma normal · lineas', todo('SELECT * FROM lineas ORDER BY pedido, rowid'));

  db.exec(sql('3-tercera-forma-normal'));
  guarda('clientes', 'Tercera forma normal · clientes', todo('SELECT * FROM clientes'));
  guarda('pedidos3', 'Tercera forma normal · pedidos', todo('SELECT * FROM pedidos ORDER BY pedido'));

  // Ahora el email está en un solo sitio.
  guarda('filasDespues', 'Filas que hay que tocar ahora', [{filas: run("UPDATE clientes SET email = 'marta@nuevo.test' WHERE id = 1")}]);  // correo de mentira (secretos: permitido)
  guarda('clientesNuevo', 'clientes, después del cambio', todo('SELECT * FROM clientes'));
  guarda('conJoin', 'Sus pedidos ya salen con el nuevo (JOIN)', todo(sql('pedidos-con-email')));
  guarda('todoJunto', 'La misma información de antes: cuatro tablas', todo(sql('todo-junto')));

  // Cuándo copiar sí es lo correcto: el precio que se pagó.
  db.exec('ALTER TABLE lineas ADD COLUMN precio_pagado INTEGER');
  run('UPDATE lineas SET precio_pagado = (SELECT precio FROM productos WHERE producto = lineas.producto)');
  run("UPDATE productos SET precio = 25 WHERE producto = 'ratón'");
  guarda('precioHoy', 'El ratón sube a 25 €', todo("SELECT * FROM productos WHERE producto = 'ratón'"));
  guarda('precioPagado', 'El pedido 101 sigue poniendo lo que Marta pagó', todo('SELECT * FROM lineas WHERE pedido = 101 ORDER BY rowid'));
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  recorrer((titulo, filas) => { console.log(`\n${titulo}`); console.table(filas.map(f => ({...f}))); });
}
