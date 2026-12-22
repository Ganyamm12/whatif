#!/usr/bin/env bash
# frank_check.sh raw.mp4 out.mp4 tmpdir : pixelate, then freeze/peak check + 8-frame sheet
.venv-whisperx/bin/python scripts/pixelate.py "$1" "$2" 7 14 17 || exit 1
S=$3; rm -f $S/k_*.png
ffmpeg -hide_banner -i "$2" -vf scale=640:-1:flags=neighbor,freezedetect=n=0.0005:d=3 -af volumedetect -f null - 2>&1 | grep -E "freeze|max_vol|Duration" &
i=0; for t in 1.2 5 8.6 13 14.4 15.8 18.1 21; do ffmpeg -v error -y -ss $t -i "$2" -frames:v 1 -vf scale=960:-1 $S/k_$i.png & i=$((i+1)); done; wait
ffmpeg -v error -y -i $S/k_%d.png -vf tile=2x4 $S/k.png
