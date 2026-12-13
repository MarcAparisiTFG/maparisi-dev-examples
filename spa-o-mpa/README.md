# SPA o MPA

📺 Vídeo: próximamente <!-- enlace al vídeo -->

La misma tienda hecha de las dos formas. En la MPA cada enlace pide al servidor una página HTML entera. En la SPA el HTML llega una sola vez y, a partir de ahí, JavaScript pide solo los datos y repinta el trozo que cambia.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 18 o superior; el servidor no tiene dependencias. Abre las dos URLs que imprime y, en DevTools → Network, marca «Preserve log», filtra por «Doc», escribe algo en el buscador y haz clic en «camisetas»:

- en la MPA aparece un documento nuevo y el buscador se vacía;
- en la SPA no aparece ninguno (solo un `fetch` a `/api/productos`) y el buscador conserva lo que escribiste.

`./ejecutar.sh comprobar` hace eso mismo con Chrome sin ventana (instala `puppeteer-core` la primera vez). Lo que salió cuando lo probé:

```
== MPA · después del clic en «camisetas»
  Document /mpa/camisetas  731 B
  documentos nuevos: 1
  buscador: «»
== SPA · después del clic en «camisetas»
  Fetch    /api/productos?cat=camisetas  257 B
  documentos nuevos: 0
  buscador: «runner»
```

La salida entera está en `salida.txt`.

## Qué mirar en el código

- `mpa/plantilla.js`: la página completa (cabecera, menú, buscador y lista) que el servidor genera en cada enlace.
- `mpa/estilos.css`: `@view-transition { navigation: auto; }`. Con esa línea el cambio de página de la MPA sale animado en los navegadores que lo soportan, sin tocar JavaScript.
- `spa/index.html`: el único HTML de la SPA. El `<main>` llega vacío; es lo que ve quien no ejecuta JavaScript.
- `spa/app.js`: `preventDefault()` en los clics, `fetch` de los productos, `innerHTML` del trozo que cambia, `history.pushState` para la URL y `popstate` para el botón de atrás.
- `servidor.js`: sirve `/mpa/...`, `/spa/...` y `/api/productos`.
