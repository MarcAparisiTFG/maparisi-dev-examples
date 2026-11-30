#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh
set -e
cd "$(dirname "$0")"
node index.mjs
echo
echo '$ grep -n "viene en euros" *.js'
grep -n "viene en euros" *.js
