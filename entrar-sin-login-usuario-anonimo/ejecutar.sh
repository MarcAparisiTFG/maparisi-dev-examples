#!/bin/sh
# Ejecuta el ejemplo: arranca un Supabase local (Docker) con usuarios anónimos activados y lanza la demo paso a paso.
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm install --no-audit --no-fund
npx --yes supabase start
node demo.mjs
echo
echo "Panel local: http://127.0.0.1:56423 (Authentication → Users). Para pararlo: npx supabase stop"
