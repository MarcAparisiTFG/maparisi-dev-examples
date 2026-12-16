#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh          → monta la regex pieza a pieza y mide la segura
#                     ./ejecutar.sh colgar   → mide la peligrosa y cuelga el servidor (tarda un par de minutos)
set -e
cd "$(dirname "$0")"
if [ "$1" = "colgar" ]; then
  node tiempo.js con
  node colgar.js con
  exit
fi
node leer.js
node tiempo.js sin
node colgar.js sin
