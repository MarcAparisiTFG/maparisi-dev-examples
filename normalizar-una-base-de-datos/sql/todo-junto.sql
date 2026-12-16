SELECT pedido, nombre, producto, precio
FROM lineas
JOIN pedidos USING (pedido)
JOIN clientes ON id = cliente_id
JOIN productos USING (producto)
ORDER BY pedido, producto
