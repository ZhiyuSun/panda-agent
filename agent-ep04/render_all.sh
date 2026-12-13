#!/bin/bash
# render every part → out/part.mp4 (video + normalised mix)
cd ~/lemo-opuscar
mapfile -t DIRS < <(printf '%s\n' "$@")
for d in "${DIRS[@]}"; do
  P=$(dirname "$(readlink -f "$0")")/$d
  node core/render/video.mjs $P --fps 30 --workers 2 --out $P/out/video.mp4 < /dev/null > $P/out/render.log 2>&1 && (cd $P && sh mux.sh out/video.mp4 mix.wav out/part.mp4 < /dev/null) && echo "done $d" || echo "FAIL $d"
done
