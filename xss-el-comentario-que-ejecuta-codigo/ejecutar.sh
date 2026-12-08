#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh
# La caja de comentarios no necesita dependencias; React y DOMPurify solo para `npm run react` y `npm run dompurify`.
set -e
cd "$(dirname "$0")"
echo "Abre http://localhost:4810 (innerHTML, vulnerable) y http://localhost:4810/?modo=texto (textContent, seguro)."
echo "Los comentarios para pegar están en comentarios.txt. Solo en tu máquina: no lo subas a ningún sitio."
exec node servidor.mjs
