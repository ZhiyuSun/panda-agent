"""Synthesize each narration sentence with MiniMax T2A (China host), cache by text hash."""
import hashlib, json, subprocess, sys, time, urllib.request
from pathlib import Path
from script import SCENES

HOST = "https://api.minimaxi.com"
KEY = Path(".mmkey").read_text().strip()
VOICE = sys.argv[1] if len(sys.argv) > 1 else "male-qn-jingying"
OUT = Path("audio"); OUT.mkdir(exist_ok=True)

# Spoken form: identifiers read more naturally without underscores.
SPOKEN = {"list_dir": "list dir", "tool_call_id": "tool call ID"}

def spoken(t):
    for a, b in SPOKEN.items():
        t = t.replace(a, b)
    return t

def synth(text, path):
    body = {"model": "speech-2.8-turbo", "text": text, "stream": False,
            "voice_setting": {"voice_id": VOICE, "speed": 1.05, "vol": 1, "pitch": 0},
            "audio_setting": {"sample_rate": 44100, "bitrate": 128000, "format": "mp3", "channel": 1},
            "output_format": "hex"}
    req = urllib.request.Request(f"{HOST}/v1/t2a_v2", json.dumps(body).encode(),
                                 {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
    for attempt in range(3):
        d = json.load(urllib.request.urlopen(req, timeout=60))
        code = d["base_resp"]["status_code"]
        if code == 0:
            path.write_bytes(bytes.fromhex(d["data"]["audio"]))
            return d["extra_info"]["usage_characters"]
        if code in (1002, 1039):
            time.sleep(3 * (attempt + 1)); continue
        raise RuntimeError(d["base_resp"])
    raise RuntimeError("rate limited")

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", str(p)]).decode())

manifest, chars = [], 0
for si, (name, sents) in enumerate(SCENES):
    for ki, s in enumerate(sents):
        h = hashlib.sha256(f"{VOICE}|1.05|{spoken(s)}".encode()).hexdigest()[:12]
        p = OUT / f"{si}_{ki}_{h}.mp3"
        if not p.exists():
            chars += synth(spoken(s), p)
        manifest.append({"scene": si, "idx": ki, "text": s, "file": str(p), "dur": dur(p)})
Path("audio.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
print("billed chars this run:", chars, "total sec:", round(sum(m["dur"] for m in manifest), 1))
