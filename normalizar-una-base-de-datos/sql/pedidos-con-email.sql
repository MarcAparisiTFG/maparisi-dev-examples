SELECT pedido, nombre, email
FROM pedidos
JOIN clientes ON id = cliente_id
