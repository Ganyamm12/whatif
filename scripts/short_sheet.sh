#!/bin/bash
# Contact sheet for a Short. Usage: scripts/short_sheet.sh <Comp> <out dir> <seconds...>
cd "$(dirname "$0")/.."; C=$1; D=$2; shift 2; mkdir -p "$D"; rm -f "$D"/f_*.png
npx remotion bundle src/shorts/index.tsx --out-dir "$D/b" >/dev/null 2>"$D/err" || { cat "$D/err"; exit 1; }
printf '%s\n' "$@" | nl -ba | xargs -P4 -L1 bash -c 'f=$(printf "%.0f" $(echo "$3*60" | bc)); npx remotion still "$0/b" "$1" "$0/f_$(printf %02d $2).png" --frame=$f --scale=0.4 --log=error 2>&1 | head -3' "$D" "$C"
ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$D/f_*.png" -vf "tile=6x2" "$D/sheet%d.png"; ls "$D"/sheet*
