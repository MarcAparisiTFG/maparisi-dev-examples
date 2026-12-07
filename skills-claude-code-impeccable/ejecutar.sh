#!/bin/sh
# Ejecuta el ejemplo: ./ejecutar.sh   → sirve las cinco webs en http://localhost:4893
set -e
cd "$(dirname "$0")"
for d in 0-sin-skills 1-frontend-design 2-impeccable 3-taste-skill 4-ui-ux-pro-max; do echo "http://localhost:4893/$d/"; done
exec python3 -m http.server 4893 --bind 127.0.0.1
