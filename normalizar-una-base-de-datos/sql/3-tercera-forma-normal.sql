-- 3FN: el email no depende del pedido, depende del cliente. Los clientes, a su tabla.
CREATE TABLE clientes (
  id     INTEGER PRIMARY KEY,
  nombre TEXT,
  email  TEXT
);
INSERT INTO clientes (nombre, email) SELECT cliente, email FROM pedidos GROUP BY cliente ORDER BY MIN(pedido);

ALTER TABLE pedidos ADD COLUMN cliente_id INTEGER REFERENCES clientes (id);
UPDATE pedidos SET cliente_id = (SELECT id FROM clientes WHERE nombre = pedidos.cliente);
ALTER TABLE pedidos DROP COLUMN cliente;
ALTER TABLE pedidos DROP COLUMN email;
