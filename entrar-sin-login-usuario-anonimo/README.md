# Vídeo 88 · Entrar sin login: el usuario anónimo

📺 Vídeo: próximamente <!-- enlace al vídeo -->

El proyecto de prueba del vídeo del usuario anónimo. Un Supabase local con los inicios de sesión anónimos activados y un script que hace, paso a paso, lo que se ve en el vídeo: la app entra sin pedir nada, otro móvil intenta tocar tus datos, borras la app, vinculas un correo, un bot crea cuentas sin parar y la parte que cuesta dinero se limita por usuario.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 18 o superior y Docker (para `supabase start`). La primera vez descarga las imágenes de Supabase y tarda unos minutos. El Supabase de esta carpeta usa los puertos 56421–56427 para no chocar con otros proyectos locales.

Con `PAUSAS=1 node demo.mjs` el script se para antes de cada paso hasta que crees el archivo `.sigue`, para mirar el panel (`http://127.0.0.1:56423`, Authentication → Users) entre medias.

La salida que salió al grabar el vídeo está en [`salida.txt`](salida.txt).

## Qué hace cada paso

1. **Cuenta anónima.** `supabase.auth.signInAnonymously()` crea un usuario de verdad, con su id y sin correo. El token que devuelve lleva ese id en `sub`, el rol `authenticated` y `is_anonymous: true`.
2. **Otro móvil.** Otra cuenta anónima intenta cambiar y borrar el perfil de la primera. Las reglas de `perfiles` dicen `using (id = auth.uid())`, así que no da error: cambia y borra 0 filas.
3. **Borrar la app.** Sin sesión guardada, la app reinstalada crea otro usuario: otro id y sin los datos del anterior.
4. **Vincular un correo.** `updateUser({ email })` y luego `updateUser({ password })` sobre la misma sesión: el id no cambia, `is_anonymous` pasa a `false` y desde otro cliente se entra con el correo y se ven los mismos datos.
5. **Un bot.** Un bucle crea cuentas anónimas sin rellenar nada. En el Supabase local llegó a 200 sin que lo frenara nada. En un proyecto en la nube, Supabase limita por defecto las altas anónimas por IP (30 por hora, según su documentación), pero un bot con muchas IP se lo salta.
6. **Lo que cuesta dinero.** `pedir_ia` es la parte cara de la app (en una de verdad llamaría a una IA). Cuenta las peticiones de cada usuario y a la 101 en una hora responde «Límite de peticiones: 100 por hora». Las demás partes de la app (ver tu perfil, tus grupos…) no gastan de este límite.

## Qué mirar en el código

- `supabase/config.jsonc`: `"enable_anonymous_sign_ins": true` (en un proyecto en la nube es un interruptor en el apartado Authentication del panel).
- `supabase/migrations/…_perfiles.sql`: las reglas por id y la función `pedir_ia` con su límite.
- `demo.mjs`: cada «móvil» es un cliente de `supabase-js` sin sesión guardada.

Documentación: [Anonymous Sign-Ins de Supabase](https://supabase.com/docs/guides/auth/auth-anonymous).
