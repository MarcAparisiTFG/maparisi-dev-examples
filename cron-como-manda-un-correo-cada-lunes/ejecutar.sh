#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh
# Cuándo salta la expresión del cron (en UTC y en Madrid) y qué pasa si dos servidores lo lanzan a la vez.
set -e
cd "$(dirname "$0")"
rm -f ejecuciones.json.*
node proximas.js "0 9 * * 1" 2026-12-13 3
node proximas.js "0 9 * * 1" 2026-06-28 1
echo
node proximas.js "*/5 * * * *" 2026-12-14 3
echo
node proximas.js "0 0 1 * *" 2026-12-13 2
echo
echo "# dos servidores lanzan resumen-semanal.js a la vez"
node resumen-semanal.js 2026-12-14 servidor-1 & node resumen-semanal.js 2026-12-14 servidor-2; wait
rm -f ejecuciones.json.*
