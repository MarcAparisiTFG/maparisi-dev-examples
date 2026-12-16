# Normalizar una base de datos

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Una tabla de pedidos con todo dentro se parte, paso a paso, en cuatro: `lineas`, `pedidos`, `productos` y `clientes`. Cada paso es un archivo SQL que se ejecuta de verdad en SQLite.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 24 o superior (trae SQLite dentro); no hay que instalar nada. Lo que cambia al final:

```
Filas que hay que tocar para cambiar el email de Marta: 3
Filas que hay que tocar ahora: 1
```

## Qué mirar en el código

- `sql/0-sin-normalizar.sql`: `producto1`, `producto2`, `producto3` y el email de Marta repetido en cada pedido. Cambiarlo toca 3 filas.
- `sql/1-primera-forma-normal.sql`: una fila por producto. La clave pasa a ser `(pedido, producto)`.
- `sql/2-segunda-forma-normal.sql`: el precio depende solo del producto, y el cliente solo del pedido. Cada uno, a su tabla.
- `sql/3-tercera-forma-normal.sql`: el email depende del cliente, no del pedido. Cambiarlo toca 1 fila.
- `sql/pedidos-con-email.sql`: el `JOIN` que vuelve a juntar los pedidos con el email.
- `sql/todo-junto.sql`: lo que cuesta normalizar. Para ver lo mismo que antes hay que leer cuatro tablas.
- Al final, `precio_pagado`: el caso en el que copiar el dato sí es lo correcto.
