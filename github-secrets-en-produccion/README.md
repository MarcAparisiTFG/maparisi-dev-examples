# GitHub Secrets: las claves en producción

📺 Vídeo: próximamente <!-- enlace al vídeo -->

El archivo `.env` no se sube a GitHub, así que en producción la clave tiene que llegar de otro sitio: del lugar donde despliegas. El código no cambia: `servidor.js` lee `process.env.STRIPE_KEY` igual en local (del `.env`) que en el servidor (de una variable de entorno que pone el despliegue).

## Ejecutar

```bash
./ejecutar.sh
```

Necesitas Node 20.12 o superior (por `process.loadEnvFile()`). El script crea un `.env` de prueba si no hay ninguno y ejecuta `servidor.js` tres veces: con el `.env`, solo con la variable de entorno (como en producción) y sin nada. Al final busca claves escritas en el código. Lo que salió cuando lo probé está en `salida.txt`.

## Qué mirar

- `servidor.js`: lee la clave con `process.env.STRIPE_KEY`. No sabe ni le importa de dónde viene.
- `.gitignore` y `.env.example`: el `.env` no se sube; el `.env.example` dice qué variables hacen falta, vacías.
- `.github/workflows/deploy.yml`: en GitHub Actions el secreto se pide por su nombre (`${{ secrets.STRIPE_KEY }}`) y se pasa al paso de deploy como variable de entorno. Se crea en el repo, en Settings → Secrets and variables → Actions → New repository secret. El `deploy.sh` es el de tu proyecto: aquí no está. Y dentro de esta carpeta el workflow no se ejecuta (GitHub solo mira `.github/` en la raíz del repo).
- `k8s/secret.yaml` y `k8s/deployment.yaml`: lo mismo en Kubernetes u OpenShift. El Secret guarda la clave y el Deployment se la pasa al contenedor como variable de entorno.
- `frontend.js`: lo que acaba en el JavaScript del navegador lo puede leer cualquiera, así que ahí solo van claves públicas.
- `antes.js`: la clave escrita en el código. Si tienes algo así, muévela a un secret y cámbiala por una nueva: la vieja sigue en el historial de git.

Busca lo mismo en tu proyecto:

```bash
grep -rn "sk_" --include="*.js" .
```

Ninguna de las claves de esta carpeta es real.
