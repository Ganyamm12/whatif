#!/bin/bash
# Contact sheets with one frame per shot: frank_sheet.sh <all|3,7,9> <0..1 position in shot> <outdir>
set -e
O=$3; rm -rf "$O/sh" "$O"/sheet*.png; mkdir -p "$O/sh"
node scripts/shots.mjs Frank "$O/sh" 0.3334 "$1@$2" 2>&1 | grep -vi memory || true
cd "$O/sh"; n=$(ls *.png | wc -l)
for ((k=0; k*15<n; k++)); do montage -label '%t' $(ls *.png | sed -n "$((k*15+1)),$((k*15+15))p") -tile 3x5 -geometry 640x360+3+3 "../sheet$k.png" & done; wait; ls ..
