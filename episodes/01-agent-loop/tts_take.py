"""Synthesize the whole narration in ONE MiniMax T2A call (one take keeps the tone continuous)
→ take.mp3 + take_subs.json (sentence timestamps).  Key comes from the MINIMAX_API_KEY env var; never commit it."""
import json, os, urllib.request
import narration
from narration import SECTIONS, SPOKEN
PRON = getattr(narration, 'PRON', [])   # MiniMax pronunciation fixes, e.g. "少而/(shao3)(er2)"

HOST = "https://api.minimaxi.com"            # China host
KEY = os.environ["MINIMAX_API_KEY"]
VOICE, SPEED = "Chinese (Mandarin)_Crisp_Girl", 1.15   # 清脆少女

def spoken(t):
    for a, b in SPOKEN.items():
        t = t.replace(a, b)
    return t

# short pause between sentences, longer one between sections
text = "<#0.35#>".join("<#0.15#>".join(spoken(s) for s in sents) for _, sents in SECTIONS)
body = {"model": "speech-2.8-turbo", "text": text, "stream": False, "subtitle_enable": True,
        "voice_setting": {"voice_id": VOICE, "speed": SPEED, "vol": 1, "pitch": 0},
        "audio_setting": {"sample_rate": 44100, "bitrate": 128000, "format": "mp3", "channel": 1},
        "output_format": "hex", **({"pronunciation_dict": {"tone": PRON}} if PRON else {})}
req = urllib.request.Request(f"{HOST}/v1/t2a_v2", json.dumps(body).encode(),
                             {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
d = json.load(urllib.request.urlopen(req, timeout=180))
assert d["base_resp"]["status_code"] == 0, d["base_resp"]
open("take.mp3", "wb").write(bytes.fromhex(d["data"]["audio"]))
subs = json.load(urllib.request.urlopen(d["data"]["subtitle_file"], timeout=60))
json.dump(subs, open("take_subs.json", "w"), ensure_ascii=False, indent=1)
print("ok", len(subs), "subtitle segments")
