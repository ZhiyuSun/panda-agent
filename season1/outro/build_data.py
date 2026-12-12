"""cues.json (animation beats), subs.json (subtitle lines), env.json (mouth-flap envelope) from the one-take narration."""
import json, subprocess
import numpy as np

SUBS = json.load(open('take_subs.json'))
from narration import SPOKEN
def shown(x):
    for k, v in SPOKEN.items(): x = x.replace(v, k)
    return x.replace('list dir', 'list_dir')
segs = [dict(t0=s['time_begin'] / 1000, t1=s['time_end'] / 1000, text=shown(s['text'])) for s in SUBS]
DUR = round(segs[-1]['t1'] + 2.6, 1)   # the whole episode

def at(i, phrase, frac=0.0):
    """Estimated time a phrase is spoken: proportional to its character position within the segment."""
    s = segs[i]; k = s['text'].index(phrase) + frac * len(phrase)
    return round(s['t0'] + (s['t1'] - s['t0']) * k / len(s['text']), 2)

C = dict(done=at(0, '拆完了'), o1=at(1, '循环'), o2=at(2, '调用单'), code=at(2, '你的代码'), o3=at(3, '说明书'), o4=at(3, '输出要校验'), o5=at(3, '出错要交回去'), build=at(4, '拼起来'), mini=at(4, '最小 Agent'), s2=at(5, '下一季'), r1=at(5, '重试'), r2=at(5, '中断恢复'), r3=at(5, '原地打转'), end=DUR)
C['g'] = [s['t0'] for s in segs]

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['拆完了', '循环', '调用单', '你的代码', '说明书', '校验', '交回去', '最小 Agent', '下一季', '更靠谱', '重试', '中断恢复', '原地打转']
KEY_OLD = ['while 循环', 'worker', '再问', '四步', '工具清单', '调用单', '执行', '追加', '再问一次', '神秘', '答案', '同一个调用 ID', '一共三个', '循环结束', '从来不执行', '你的代码', '权限', '人工确认', '超时', '提示词', '什么时候停', '原地打转', '最大轮数', '强制停下', '工作流', '那个循环', '调用工具']
lines = []
for s in segs:
    if s['t0'] >= DUR: break
    t = s['text']
    parts = [t]
    if len(t) > 24:
        cuts = [i + 1 for i, ch in enumerate(t) if ch in '，。：' and 6 < i < len(t) - 5]
        cuts = cuts or [i + 1 for i, ch in enumerate(t) if ch in '、' and 6 < i < len(t) - 5]
        if cuts: m = min(cuts, key=lambda i: abs(i - len(t) / 2)); parts = [t[:m], t[m:]]
    tot = sum(len(p) for p in parts); tt = s['t0']; d = s['t1'] - s['t0']
    for j, p in enumerate(parts):
        dd = d * len(p) / tot
        lines.append(dict(t0=round(tt, 2), t1=round(tt + dd + (0.3 if j == len(parts) - 1 else 0.02), 2),
                          text=p.rstrip('，。：；'), keys=[k for k in KEY if k in p]))
        tt += dd

# mouth envelope: RMS of the narration at 30 fps, smoothed, normalised
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'take.mp3', '-t', str(DUR), '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
hop = 16000 // 30
rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2) + 1e-9) for i in range(0, len(x) - hop, hop)])
rms = np.convolve(rms, np.ones(2) / 2, mode='same')
env = np.clip((rms - 0.01) / (np.percentile(rms, 95) - 0.01), 0, 1)

json.dump(dict(dur=DUR, cues=C), open('cues.json', 'w'), ensure_ascii=False, indent=1)
json.dump(lines, open('subs.json', 'w'), ensure_ascii=False, indent=1)
json.dump([round(float(v), 2) for v in env], open('env.json', 'w'))
for k, v in C.items(): print(k, v) if k != 'g' else None
print(len(lines), 'subtitle lines;', len(env), 'env frames')
