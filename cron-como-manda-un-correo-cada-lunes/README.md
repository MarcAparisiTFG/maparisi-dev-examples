# Cron: cómo se manda un correo cada lunes a las 9

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Un cron es una línea con cinco campos (minuto, hora, día del mes, mes y día de la semana) y el comando que se lanza. `0 9 * * 1` es «a las 9:00 de cada lunes». La misma línea vale en un servidor Linux, en GitHub Actions y en Vercel; lo que cambia es dónde la escribes y en qué hora la lee.

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 20 o superior, sin dependencias. El script enseña cuándo saltan tres expresiones (en UTC y en Madrid) y lanza `resumen-semanal.js` dos veces a la vez, como dos servidores con el mismo cron. Lo que salió cuando lo probé está en `salida.txt`; qué servidor gana cambia de una vez a otra, pero solo uno manda el correo.

## Qué mirar

- `crontab.txt`: la línea para un servidor Linux. Se pega con `crontab -e` y usa la hora del servidor.
- `.github/workflows/resumen.yml`: lo mismo en GitHub Actions, con `schedule`. Va en UTC salvo que añadas `timezone`, y con mucha carga puede salir tarde. Dentro de esta carpeta no se ejecuta: GitHub solo mira `.github/` en la raíz del repo.
- `vercel.json` y `api/resumen.js`: lo mismo con los Cron Jobs de Vercel, que llaman a esa ruta. También en UTC.
- `proximas.js`: dice cuándo salta una expresión. `0 9 * * 1` en UTC son las 10:00 en Madrid en invierno y las 11:00 en verano.
- `resumen-semanal.js`: antes de mandar nada apunta que esta semana ya se ha mandado, creando un archivo que solo puede existir una vez (`flag: 'wx'`). En tu proyecto sería una fila con clave única en la base de datos. Así, si el cron salta dos veces, el segundo no hace nada.

Prueba tus propias expresiones:

```bash
node proximas.js "30 18 * * 1-5" 2026-12-13 5
```
