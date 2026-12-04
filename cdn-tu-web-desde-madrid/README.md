# Vídeo 91 · Para qué sirve un CDN si tu web ya tiene servidor

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Un CDN es una red de centros de datos repartidos por todo el mundo que se pone delante de tu servidor. La primera vez que alguien pide una imagen, el centro de datos más cercano no la tiene: se la pide a tu servidor y se guarda una copia. A partir de ahí, a todo el que se conecte cerca se la da él, y tu servidor ni se entera.

Se ve en las cabeceras de la respuesta. Este ejemplo las pide con `curl` y te enseña las que importan.

## Ejecutar

```bash
./ejecutar.sh
```

Solo necesitas `curl` (viene en macOS y Linux). Por defecto mira el logo de illetadigital.com, que está detrás de Cloudflare. Sale algo así:

```text
$ curl -I https://illetadigital.com/logo.svg
HTTP/2 200
cache-control: public, max-age=2592000, must-revalidate, stale-while-revalidate=86400
server: cloudflare
age: 2522219
cf-cache-status: HIT
cf-ray: a64c56daea09cfdc-MAD

# La página (HTML) normalmente no se guarda en el CDN:
$ curl -I https://illetadigital.com/
HTTP/2 200
cache-control: public, max-age=0, must-revalidate
server: cloudflare
cf-cache-status: DYNAMIC
cf-ray: a64c56db6e79cfe6-MAD

# Una URL que el CDN todavía no tiene: la primera vez MISS, la segunda HIT
cf-cache-status: MISS
--
age: 1
cf-cache-status: HIT
--
```

Para probarlo con tu web, pásale la URL de una imagen: `./ejecutar.sh https://tu-web.com/logo.png`.

## Qué mirar en la respuesta

- `cf-cache-status: HIT`: te lo ha dado una copia guardada en el CDN. `MISS`: no la tenía y ha ido a tu servidor (y se queda una copia). `DYNAMIC`: no se guarda; va siempre a tu servidor, como el HTML de la página.
- `cf-ray: …-MAD`: el final es el código del centro de datos que te ha respondido (código de aeropuerto; `MAD` es Madrid). Desde otra ciudad verás otro.
- `age`: segundos que lleva esa copia guardada.
- Otros CDN usan otros nombres: CloudFront y Fastly ponen `x-cache: Hit…` o `Miss…`. Si no sale ninguna de estas cabeceras, probablemente tu web no tiene CDN delante.
