#!/bin/sh
# ¿Tu web usa un CDN? Mira la cabecera de caché de una imagen.
# Uso: ./ejecutar.sh [url de una imagen]   (por defecto, el logo de illetadigital.com)
URL=${1:-https://illetadigital.com/logo.svg}
WEB=$(echo "$URL" | sed -E 's#^(https?://[^/]+).*#\1/#')
cabeceras() { curl -sI "$1" | tr -d '\r' | grep -iE '^(HTTP|server|cache-control|age|cf-cache-status|x-cache|cf-ray|via)'; }

echo "\$ curl -I $URL"
cabeceras "$URL"
echo
echo "# La página (HTML) normalmente no se guarda en el CDN:"
echo "\$ curl -I $WEB"
cabeceras "$WEB"
echo
echo "# Una URL que el CDN todavía no tiene: la primera vez MISS, la segunda HIT"
NUEVA="$URL?v=$(date +%s)"
for i in 1 2; do curl -sI "$NUEVA" | tr -d '\r' | grep -iE '^(cf-cache-status|x-cache|age)'; echo '--'; sleep 1; done
