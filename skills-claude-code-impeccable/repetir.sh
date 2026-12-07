#!/bin/sh
# Repite la prueba: la misma frase (frase.txt) en cinco carpetas, cada una con solo su skill en .claude/skills/.
# Antes, instala cada skill en su carpeta (ver README). Necesitas Claude Code (claude) con sesión iniciada.
# Cada tanda arranca con --setting-sources project,local para que no vea tus skills globales.
set -e
cd "$(dirname "$0")"
R=$(pwd)
F="$(cat frase.txt)"
: > tiempos.txt
for d in 0-sin-skills 1-frontend-design 2-impeccable 3-taste-skill 4-ui-ux-pro-max; do
  P="$F"; [ $d = 4-ui-ux-pro-max ] && P="/ui-ux-pro-max $F"
  ( cd "$R/$d" && s=$(date +%s) && claude -p "$P" --setting-sources project,local --allowedTools Read Write Edit Glob Grep Bash Skill WebFetch WebSearch > sesion.txt 2>&1; echo "$d $(( $(date +%s) - s ))s" >> "$R/tiempos.txt" ) &
done
wait; echo "hecho: mira tiempos.txt y abre cada index.html"
