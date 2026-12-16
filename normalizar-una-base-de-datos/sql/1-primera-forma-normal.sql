-- 1FN: una fila por producto del pedido y un solo valor en cada casilla.
CREATE TABLE lineas (
  pedido   INTEGER,
  producto TEXT,
  precio   INTEGER,
  cliente  TEXT,
  email    TEXT,
  PRIMARY KEY (pedido, producto)
);
INSERT INTO lineas
  SELECT pedido, producto1, precio1, cliente, email FROM pedidos WHERE producto1 IS NOT NULL
  UNION ALL
  SELECT pedido, producto2, precio2, cliente, email FROM pedidos WHERE producto2 IS NOT NULL
  UNION ALL
  SELECT pedido, producto3, precio3, cliente, email FROM pedidos WHERE producto3 IS NOT NULL;

-- El cuarto producto de Marta: una fila más, ninguna columna nueva.
INSERT INTO lineas VALUES (104, 'webcam', 60, 'Marta', 'marta@viejo.test');  -- correo de mentira (secretos: permitido)
