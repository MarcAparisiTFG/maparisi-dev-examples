#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh         → las dos versiones en http://localhost:4820
#                     ./ejecutar.sh medir   → mide en Chrome lo que hace cada una y escribe salida.json
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm install --no-audit --no-fund --silent
if [ "$1" = "medir" ]; then exec npm run medir --silent; fi
echo "A mano:      http://localhost:4820/?v=amano"
echo "React Query: http://localhost:4820/?v=query"
exec npm start --silent
