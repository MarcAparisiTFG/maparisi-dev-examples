# Prueba gratis: cómo evitar que se registren otra vez

📺 Vídeo: próximamente <!-- enlace al vídeo -->

Vídeo 101. Un registro con siete días de prueba y tres barreras para que nadie la repita: la IP, el dispositivo y la tarjeta. Cada una por separado, con su fallo, y las tres sumadas.

## Ejecutar

```bash
./ejecutar.sh             # la web, en http://localhost:3101
./ejecutar.sh comprobar   # Ana intenta repetir la prueba contra cada barrera
```

Necesitas Node 24 o superior (trae SQLite dentro); no hay que instalar nada. Los datos viven en memoria y se borran al parar. Lo que sale con las tres sumadas (entero en `salida.txt`):

```
Ana, semana 1                                  entra, 7 días
Marta, misma IP                                entra, 7 días
Ana, ana+2, semana 2                           pide la tarjeta
Ana, ana+2, semana 2, otra red                 pide la tarjeta
Ana, ana+2, semana 2, con la Visa              entra, 7 días
Ana, ana+3, semana 3, misma Visa               NO entra: Esta tarjeta ya ha usado la prueba
Ana, ana+3, semana 3, otro navegador           entra, 7 días
```

Se cuela una segunda semana, y si cambia de navegador, también. No busca ser imposible: busca que dé pereza.

## Qué mirar en el código

- `barreras.mjs`: las tres barreras y `sumadas`. Que coincida la IP no pide nada, porque puede ser tu compañera de piso. Si coincide el dispositivo, aunque venga de otra red, pide la tarjeta.
- `huella.js`: un ID guardado, que se pierde en incógnito, y una huella calculada, que no. En Chrome me sale la misma en una ventana normal y en incógnito. Con solo pantalla, zona horaria y fuentes, el motor de Safari daba la misma huella que el de Chrome en mi Mac: lo que las separa es cómo dibuja cada uno el mismo texto.
- `/usuarios`: las dos consultas para probar hoy en tu tabla, correos con un `+` y cuentas por IP. Son pistas, no dicen quién hace trampa.

## Qué está simulado

- La red se elige en la página, porque en tu ordenador todo llega desde la misma IP. En un servidor real, la IP sale de la conexión.
- La huella de la tarjeta imita el campo `fingerprint` de Stripe. Solo hay tarjetas de prueba públicas, y el número no se guarda.

En Europa, la huella del navegador se regula como las cookies: antes de usarla, mira si tienes que pedir permiso.
