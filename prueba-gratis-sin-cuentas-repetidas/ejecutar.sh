#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh             → arranca la web en http://localhost:3101
#                     ./ejecutar.sh comprobar   → Ana intenta repetir la prueba contra cada barrera
set -e
cd "$(dirname "$0")"
if [ "$1" = "comprobar" ]; then
  node comprobar.mjs
  exit
fi
node servidor.mjs
