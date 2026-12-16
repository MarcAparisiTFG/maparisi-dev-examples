# Regex: cómo se lee y por qué un `?` puede colgarte la web

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Una regex para comprobar la dirección de un artículo (minúsculas, números y guiones), montada pieza a pieza. Y la misma con un `?` de más: acepta y rechaza los mismos textos, pero con un guion de más al final deja el servidor colgado casi un minuto.

## Ejecutar

```bash
./ejecutar.sh          # la regex paso a paso y la versión segura
./ejecutar.sh colgar   # la peligrosa: tarda un par de minutos
```

Necesitas Node 20 o superior, sin dependencias, y el puerto 3100 libre. Lo que salió cuando lo probé está en `salida.txt`:

| Regex | `…-en-mallorca-` (no válida) | Otra persona pide `/hola` a la vez |
| --- | --- | --- |
| `^[a-z0-9]+(-?[a-z0-9]+)*$` | 51,9 s | espera 50,6 s |
| `^[a-z0-9]+(-[a-z0-9]+)*$` | 0,023 ms | contesta al momento |

Los segundos cambian según tu ordenador.

## Qué mirar

- `regex.js`: las dos versiones. Solo las separa un `?`.
- `leer.js`: qué acepta y qué rechaza la regex en cada paso, y de cuántas formas se puede partir un texto si el guion es opcional: 32 para `cuanto` y más de 2.000 millones para la dirección entera.
- `tiempo.js`: cuánto tarda en decir que no. Prueba con tus textos: `node tiempo.js con "cuanto-cuesta-un-"`.
- `servidor.js` y `colgar.js`: una petición mal escrita y, justo después, otra persona. Node ejecuta tu código en un solo hilo, así que hasta que la regex no acaba nadie más recibe respuesta.

Para revisar las tuyas, busca los grupos que se repiten (`+` o `*` detrás del paréntesis) y que dentro tengan algo opcional u otra repetición. Si el mismo texto se puede partir de varias formas, hay peligro.
