# Vídeo 93 · La misma web con 4 skills de diseño de Claude Code

📺 Vídeo: próximamente <!-- enlace al vídeo -->

La misma frase ([`frase.txt`](frase.txt)) pasada cinco veces a Claude Code: una sin skills y cuatro con una skill de diseño distinta, cada una en su carpeta y sin ver las demás. Aquí están las cinco webs tal y como salieron, sin tocar nada.

| Carpeta | Skill | Tiempo |
| --- | --- | --- |
| [`0-sin-skills`](0-sin-skills) | ninguna | 30 s |
| [`1-frontend-design`](1-frontend-design) | [frontend-design](https://github.com/anthropics/skills) (Anthropic) | 1 min 34 s |
| [`2-impeccable`](2-impeccable) | [Impeccable](https://github.com/pbakaus/impeccable) | 25 s y, tras contestar sus tres preguntas, 7 min 30 s más |
| [`3-taste-skill`](3-taste-skill) | [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 2 min 22 s |
| [`4-ui-ux-pro-max`](4-ui-ux-pro-max) | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), llamada con `/ui-ux-pro-max` | 2 min 7 s |

## Ejecutar

```bash
./ejecutar.sh
```

Solo necesitas Python 3 (viene en macOS y Linux). Sirve las cinco webs en `http://localhost:4893/<carpeta>/`. Si no quieres servidor, abre cualquier `index.html` en el navegador. Las capturas de página entera están en [`capturas/`](capturas).

## Qué mirar

- **Sin skills**: fondo oscuro, botón terracota y todo gris. Tampoco hay foto: no se fió de poner un enlace sin comprobarlo.
- **frontend-design**: un solo archivo de instrucciones que le obliga a elegir paleta, letra y una idea principal antes de escribir. Sale la catedral de noche y un título enorme.
- **Impeccable**: nació a partir de frontend-design y sirve sobre todo para revisar y pulir. Pregunta antes de empezar y deja `PRODUCT.md` y `DESIGN.md` con lo que decidió.
- **Taste Skill**: pensada para webs de empresa. Busca la foto con su propio buscador y eligió la misma catedral que Impeccable (Diego Delso, CC BY-SA 4.0).
- **UI UX Pro Max**: más que una skill de diseño es un catálogo de estilos, paletas y parejas de letras. Busca qué tipo de negocio eres y te da un estilo.

## Repetirlo

Instala cada skill en `.claude/skills/` de su carpeta (la carpeta `0-sin-skills` va vacía) y lanza:

```bash
./repetir.sh
```

Cada tanda arranca con `--setting-sources project,local`, así que solo ve la skill de su carpeta. Los tiempos se apuntan en `tiempos.txt`. Saldrán webs distintas: es la misma frase, no la misma respuesta.
