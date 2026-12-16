-- Una sola tabla: cada pedido repite los datos del cliente y guarda los productos en columnas.
CREATE TABLE pedidos (
  pedido    INTEGER PRIMARY KEY,
  cliente   TEXT,
  email     TEXT,
  producto1 TEXT, precio1 INTEGER,
  producto2 TEXT, precio2 INTEGER,
  producto3 TEXT, precio3 INTEGER
);
INSERT INTO pedidos VALUES
  (101, 'Marta', 'marta@viejo.test', 'teclado', 45, 'ratón',   19,   NULL,      NULL),  -- correo de mentira (secretos: permitido)
  (102, 'Marta', 'marta@viejo.test', 'monitor', 120, NULL,     NULL, NULL,      NULL),  -- correo de mentira (secretos: permitido)
  (103, 'Ana',   'ana@correo.test',  'ratón',   19, NULL,      NULL, NULL,      NULL),  -- correo de mentira (secretos: permitido)
  (104, 'Marta', 'marta@viejo.test', 'teclado', 45, 'ratón',   19,   'monitor', 120);  -- correo de mentira (secretos: permitido)
