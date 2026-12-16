-- 2FN: lo que depende solo de media clave se va a su tabla.
CREATE TABLE productos (
  producto TEXT PRIMARY KEY,
  precio   INTEGER
);
INSERT INTO productos SELECT DISTINCT producto, precio FROM lineas;

CREATE TABLE pedidos_2 (
  pedido  INTEGER PRIMARY KEY,
  cliente TEXT,
  email   TEXT
);
INSERT INTO pedidos_2 SELECT DISTINCT pedido, cliente, email FROM lineas;

ALTER TABLE lineas DROP COLUMN precio;
ALTER TABLE lineas DROP COLUMN cliente;
ALTER TABLE lineas DROP COLUMN email;
DROP TABLE pedidos;
ALTER TABLE pedidos_2 RENAME TO pedidos;
