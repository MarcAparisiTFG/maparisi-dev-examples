#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh
# El mismo servidor.js, sin cambiar nada, lee la clave del .env en local y de una variable de entorno en "producción".
set -e
cd "$(dirname "$0")"
[ -f .env ] || echo 'STRIPE_KEY=sk_test_EJEMPLO_no_es_una_clave_real' > .env
echo '$ node servidor.js        # en local, con .env'
node servidor.js
echo
echo '$ STRIPE_KEY=sk_live_desde_el_servidor node servidor.js   # como en producción, sin .env'
mv .env .env.apartado
STRIPE_KEY=sk_live_desde_el_servidor node servidor.js || true
echo
echo '$ node servidor.js        # sin .env ni variable'
node servidor.js || true
mv .env.apartado .env
echo
echo '$ grep -rn "sk_" --include="*.js" .   # claves escritas en el código'
grep -rn "sk_" --include="*.js" . || true
