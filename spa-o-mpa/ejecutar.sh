#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh            → arranca la tienda (MPA y SPA)
#                     ./ejecutar.sh comprobar  → hace el clic con Chrome sin ventana y apunta las peticiones en salida.txt
set -e
cd "$(dirname "$0")"
if [ "$1" = "comprobar" ]; then
  [ -d node_modules ] || npm install --silent
  node comprobar.mjs
  exit
fi
echo "MPA: http://localhost:3098/mpa/zapatillas"
echo "SPA: http://localhost:3098/spa/zapatillas"
echo "(Ctrl+C para pararlo)"
node servidor.js
