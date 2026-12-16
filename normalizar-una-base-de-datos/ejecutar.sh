#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh  → parte la tabla de pedidos paso a paso y enseña cada tabla
set -e
cd "$(dirname "$0")"
node demo.mjs
