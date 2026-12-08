# XSS: el comentario que ejecuta código

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Una caja de comentarios de prueba que pinta cada comentario con `innerHTML`. Un comentario como `<img src=x onerror="alert(...)">` no se ve como texto: el navegador crea la imagen, la imagen falla y ejecuta el código, en el navegador de cada persona que abre la página. Con `textContent` el mismo comentario se ve escrito, tal cual.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 22 o superior. Abre http://localhost:4810 y pega los comentarios de `comentarios.txt`. Después abre http://localhost:4810/?modo=texto y pega el mismo: ahora sale como texto.

Para borrar los comentarios: `curl -X DELETE localhost:4810/comentarios`.

Otras pruebas del vídeo:

- http://localhost:4810/archivos: elige un archivo llamado `<img src=x onerror=alert(1)>.png` y salta el aviso, solo con elegirlo.
- http://localhost:4810/foto.svg: un SVG con `<script>` abierto directamente ejecuta su código. Dentro de una etiqueta `<img>`, no.
- `npm install` y luego `npm run react`: React pinta `{comentario}` como texto; con `dangerouslySetInnerHTML`, no.
- `npm run dompurify`: lo que deja DOMPurify del comentario (`<img src="x">`, sin el `onerror`).

Los resultados de cuando lo probé están en `resultados.txt`.

## Qué mirar en el código

En `servidor.mjs`:

- `texto.innerHTML = c.texto`: la línea vulnerable. Justo encima está la segura, con `textContent`.
- `Set-Cookie`: la cookie de sesión va con `HttpOnly`, así que el código del comentario no la puede leer (`document.cookie` solo ve `tema=oscuro`), pero sí puede pedir datos a `/api/yo` con la sesión de quien lo lee.
- `/archivos`: los nombres de los archivos elegidos se pintan con `innerHTML`.

Busca lo mismo en tu proyecto:

```bash
grep -rn "innerHTML" .
```

Solo para probar en tu máquina. No lo subas a ningún servidor.
