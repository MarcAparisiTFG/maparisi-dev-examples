#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh        compara clics y act
#                     ./ejecutar.sh abrir  abre la pantalla para probarla a mano
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm install --silent
if [ "$1" = "abrir" ]; then
  echo "Abre http://localhost:5491/  (con ?noborrar, la página rechaza que el agente confirme un borrado)"
  echo "En la consola del navegador: agent.snapshot() y agent.act({ steps: [...] }). Para parar: Ctrl+C"
  exec npm run -s abrir
fi
npm run -s comparar
