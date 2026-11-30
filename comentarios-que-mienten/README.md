# Vídeo 89 · Los comentarios de tu IA: los escribe, los lee y los copia

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Un agente como Claude Code no lee tu proyecto entero de golpe: abre los archivos que necesita y todo lo que hay dentro entra en su contexto, comentarios incluidos. El código se puede comprobar; un comentario, no. Si un comentario está mal, el agente puede fiarse de él y copiarlo en el archivo nuevo.

**Es un ejemplo inventado** para enseñar el mecanismo, no un experimento ni una medida de cuántas veces pasa.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 18 o superior. Sale esto:

```text
Total del carrito: 3298 €

$ grep -n "viene en euros" *.js
carrito.js:3:// El precio ya viene en euros,
pagos.js:1:// El precio ya viene en euros,
```

## Qué mirar

- `pagos.js`: el backend manda el precio en céntimos con la moneda aparte (`precio: 1999, moneda: 'EUR'`), pero el comentario de arriba dice que «ya viene en euros».
- `carrito.js`: se fía del comentario, suma sin dividir entre 100 (3298 € en vez de 32,98 €) y copia la misma nota. Ahora el comentario está en dos archivos y hay que corregir los dos.
- `contador.js` (no se ejecuta): el comentario que repite lo que hace el código y se queda desfasado, frente a los que cuentan un porqué que el código no puede decir.
- `CLAUDE.md`: la línea del vídeo para el archivo de instrucciones de tu agente (o `AGENTS.md`). Es una propuesta: el agente la lee como contexto, no es una garantía.
