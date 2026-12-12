#!/bin/sh
# video.mp4 + mix.wav → final mp4, two-pass loudnorm to -14 LUFS (works on ffmpeg 6; lemo's mux.sh needs ffmpeg 7).
set -e; V=${1:-out/video.mp4}; A=${2:-mix.wav}; O=${3:-out/final.mp4}
M=$(ffmpeg -hide_banner -i "$A" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
P=$(echo "$M" | python3 -c "import sys,json;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -v error -y -i "$V" -i "$A" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:$P:linear=true,aresample=48000" \
  -c:a aac -b:a 192k -shortest -movflags +faststart "$O.tmp.mp4" && mv "$O.tmp.mp4" "$O"
echo "$O"
