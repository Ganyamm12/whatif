#!/usr/bin/env bash
# Usage: scripts/sheets.sh video.mp4 outprefix t0 t1 step   -> 4x3 contact sheets of frames every `step` seconds
set -e
V=$1; OUT=$2; T0=$3; T1=$4; ST=$5
TMP=$(mktemp -d)
i=0
for ts in $(python3 -c "import numpy" 2>/dev/null; python3 -c "
t=$T0
while t<=$T1+1e-9:
  print(round(t,2)); t+=$ST"); do
  ffmpeg -loglevel error -y -ss $ts -i "$V" -frames:v 1 -vf "scale=480:-1,drawtext=text='$(python3 -c "print(round($ts+${OFFSET:-0},1))")':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black" "$TMP/f_$(printf %04d $i).png" 2>/dev/null || ffmpeg -loglevel error -y -ss $ts -i "$V" -frames:v 1 -vf scale=480:-1 "$TMP/f_$(printf %04d $i).png"
  i=$((i+1))
done
n=0
for start in $(seq 0 12 $((i-1))); do
  ffmpeg -loglevel error -y -start_number $start -i "$TMP/f_%04d.png" -frames:v 1 -vf "tile=4x3:padding=4:color=white" "${OUT}_$n.png"
  n=$((n+1))
done
rm -rf "$TMP"
ls ${OUT}_*.png
