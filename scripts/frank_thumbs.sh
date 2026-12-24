#!/bin/bash
# Render the Frankenstein thumbnails into Channel/frankenstein/thumbnails
cd "$(dirname "$0")/.."; T=$(mktemp -d); O=Channel/frankenstein/thumbnails; mkdir -p $O
npx remotion bundle src/frank/index.tsx --out-dir "$T/b" >/dev/null 2>&1
for n in ThumbAwake ThumbDelete ThumbMonster; do (npx remotion still "$T/b" $n "$T/$n.png" >"$T/$n.log" 2>&1 || tail -5 "$T/$n.log"; .venv-whisperx/bin/python scripts/pixel_still.py "$T/$n.png" $O/$n.png) & done; wait
