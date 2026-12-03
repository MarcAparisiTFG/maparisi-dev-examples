# Vídeo 90 · UI SDK: la librería de componentes que un agente sabe usar

📺 Vídeo: próximamente <!-- enlace al vídeo -->

[UI SDK](https://github.com/vercel-labs/ui) es una librería de componentes sin estilos de Vercel Labs (en beta) que, además, le da al agente un puente con la página: con `createAgent`, la propia página le ofrece `snapshot`, `query` y `act`. En lugar de hacer clics y volver a leer la página entera después de cada uno, el agente manda todos los pasos juntos y recibe solo lo que ha cambiado.

Aquí está la misma tarea hecha de las dos formas en una pantalla de ajustes pequeña, y la página rechazando que el agente borre a un miembro. **No hay un modelo de IA:** los pasos están escritos a mano para que el resultado sea siempre el mismo.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 20 o superior y Google Chrome. Sale esto:

```text
A clics (tipo Playwright):  11 llamadas, 9674 caracteres leídos
Con el puente (act):         2 llamadas, 3245 caracteres leídos

Lo que devuelve act, paso a paso (solo lo que ha cambiado):
  1. Project name: "Atlas"
  2. Visibility: "internal"
  ...
La página sabe quién ha hecho el cambio: «Project name = Atlas (agent)»

Con ?noborrar, el agente intenta quitar a Tom Becker:
{ "ok": false, "error": { "step": 1, "message": "The app refused press on c5. ..." } }
Tom Becker sigue en la lista: sí
```

Para probarla a mano: `./ejecutar.sh abrir`, abre http://localhost:5491/ y escribe en la consola `agent.snapshot()` o `agent.act({ steps: [{ ref: "Project name", action: "setValue", args: ["Atlas"] }] })`.

Las cifras del vídeo (casi 300.000 tokens frente a 22.000, de 17 llamadas a 2) **no son de este ejemplo**: son del [benchmark del propio repo](https://github.com/vercel-labs/ui/tree/main/benchmarks/agent), con Claude Code y Sonnet de verdad, una pantalla más grande (24 miembros y avisos) y la mediana de tres ejecuciones. Aquí se cuentan caracteres, no tokens, y la pantalla es más pequeña, así que la diferencia es menor.

## Qué mirar en el código

- `main.jsx`: `createAgent` se crea antes de pintar la página, para que oiga cada componente. Su `allow` decide si un paso del agente puede ejecutarse; con `?noborrar` rechaza confirmar un borrado y el paso falla.
- `ajustes.jsx`: la pantalla, hecha con componentes de UI SDK (`Tabs`, `Input`, `Select`, `Menu`, `AlertDialog`). En `onValueChange`, `details.source` dice si el cambio lo ha hecho una persona o el agente (`"agent"`).
- `comparar.mjs`: la forma «a clics» lee el árbol de accesibilidad entero tras cada acción, como las herramientas tipo Playwright MCP; la del puente hace un `snapshot()` y un solo `act()` con todos los pasos.

La pantalla y los estilos están adaptados del benchmark de [vercel-labs/ui](https://github.com/vercel-labs/ui) (licencia Apache-2.0).
