# Vídeo 92 · React Query: cómo organizo las llamadas a la API

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Casi todos los componentes que piden datos llevan lo mismo: un estado para los datos, otro para la carga, otro para el error y un `useEffect` que lo coordina. Con React Query (TanStack Query) cada llamada a la API pasa a ser un hook propio con su clave:

- **Leer** es `useQuery`, con una `queryKey` que lleva dentro los filtros: `['usuarios', { rol }]`.
- **Modificar** es `useMutation`. Cuando sale bien, invalida la clave `['usuarios']` y React Query vuelve a pedir las listas que hay en pantalla.
- El componente solo llama al hook y recibe `data`, `isLoading`, `error` y el resto de estados.

Este ejemplo tiene la misma pantalla de usuarios hecha de las dos formas, sobre la misma API:

| Archivo | Qué es |
| --- | --- |
| [`src/AMano.jsx`](src/AMano.jsx) | `fetch` + `useState` + `useEffect` en cada componente (115 líneas) |
| [`src/ConReactQuery.jsx`](src/ConReactQuery.jsx) | Los mismos componentes llamando a los hooks (62 líneas) |
| [`src/queries/usuarios.js`](src/queries/usuarios.js) | `useUsers` y `useUpdateUser`: un hook por llamada (21 líneas) |
| [`src/api.js`](src/api.js) | Las funciones que hacen el `fetch`, iguales para las dos versiones |
| [`servidor.mjs`](servidor.mjs) | Una API de usuarios de prueba que tarda 300 ms y cuenta las peticiones |

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 20 o superior. Abre las dos versiones y compara:

- `http://localhost:4820/?v=amano`
- `http://localhost:4820/?v=query`

Ve a «Usuarios», vuelve a «Inicio» y entra otra vez: a mano sale «Cargando…» cada vez; con React Query la lista sale al momento desde la caché. Cambia el nombre de Ana y dale a «Guardar»: con React Query cambia también la línea de administradores, porque la mutación invalida todas las claves que empiezan por `usuarios`.

## Medirlo

```bash
./ejecutar.sh medir
```

Abre las dos versiones en Chrome (headless), hace lo mismo en cada una y escribe [`salida.json`](salida.json). Lo que salió el 2026-12-05 (Node 24.18, React 19.3.1, @tanstack/react-query 5.108.4):

| | A mano | React Query |
| --- | --- | --- |
| Volver a la pantalla de usuarios | 2 avisos de «Cargando…» | 0 (sale de la caché y se actualiza por detrás) |
| Guardar un nombre desde la lista | 1 PATCH + 1 GET; la línea de administradores se queda con el nombre viejo | 1 PATCH + 2 GET; cambian la lista y los administradores |
| Si la API falla | el error sale a los 0,3 s | reintenta 3 veces y el error sale a los 8,2 s |

`medir.mjs` busca Chrome en `/Applications/Google Chrome.app`; en otro sistema, pásale la ruta con `CHROME=/ruta/a/chrome ./ejecutar.sh medir`.
