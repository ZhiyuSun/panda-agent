#!/bin/bash
# render every page of episode 1, mux each with its mix, then join (skips parts already rendered)
set -e
cd ~/lemo-opuscar
mapfile -t DIRS < <(python3 -c "import json;[print(d) for d,k,p,o in json.load(open('/home/claude/season1/order.json'))]")
for d in "${DIRS[@]}"; do
  [ -f "$d/out/ep1_part.mp4" ] && [ "$d/out/ep1_part.mp4" -nt "$d/index.html" ] && { echo "skip $d"; continue; }
  timeout 1500 node core/render/video.mjs "$d" --fps 30 --workers 2 --out "$d/out/video_ep1.mp4" < /dev/null > /dev/null 2>&1
  (cd "$d" && sh /home/claude/panda-ep05/mux.sh out/video_ep1.mp4 mix.wav out/ep1_part.mp4 < /dev/null > /dev/null)
  echo "done $d"
done
cd /home/claude/season1
for d in "${DIRS[@]}"; do echo "file '$d/out/ep1_part.mp4'"; done > list_ep1.txt
ffmpeg -v error -y -f concat -safe 0 -i list_ep1.txt -c copy -movflags +faststart tmp.mp4 < /dev/null && mv tmp.mp4 "熊猫小课 Agent篇 第1集 循环里的零件.mp4"
echo ALLDONE
