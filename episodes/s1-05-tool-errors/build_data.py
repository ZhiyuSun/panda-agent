"""cues.json (animation beats), subs.json (subtitle lines), env.json (mouth-flap envelope) from the one-take narration."""
import json, subprocess
import numpy as np

SUBS = json.load(open('take_subs.json'))
from narration import SPOKEN
def shown(x):
    for k, v in SPOKEN.items(): x = x.replace(v, k)
    return x.replace('list dir', 'list_dir')
segs = [dict(t0=s['time_begin'] / 1000, t1=s['time_end'] / 1000, text=shown(s['text'])) for s in SUBS]
DUR = round(segs[-1]['t1'] + 1.8, 1)   # the whole episode

def at(i, phrase, frac=0.0):
    """Estimated time a phrase is spoken: proportional to its character position within the segment."""
    s = segs[i]; k = s['text'].index(phrase) + frac * len(phrase)
    return round(s['t0'] + (s['t1'] - s['t0']) * k / len(s['text']), 2)

C = dict(
    nf=at(1, '文件可能不存在'), to=at(1, '命令可能超时'), net=at(1, '网络可能断掉'),
    exc=at(2, '抛个异常'), halt=at(2, '整个程序停下来'), small=at(3, '一个小错误'), lost=at(3, '前功尽弃'),
    asres=at(4, '当成工具的结果'), back=at(4, '交回给模型'), user=at(5, '总结项目的入口代码'), readm=at(5, '猜是 main.py'), notex=at(5, '文件不存在'),
    tell=at(6, '找不到这个文件'), have=at(6, '当前目录里有'), self_=at(7, '下一轮自己'), reada=at(7, '改成去读'),
    forM=at(8, '写给模型看'), where=at(8, '错在哪'), opts=at(8, '有哪些可选项'), next_=at(8, '下一步可以怎么做'), oops=at(9, '「出错了」'), guess=at(9, '瞎猜'),
    notall=at(10, '不是所有错误'), key=at(11, '密钥失效'), bal=at(11, '余额不足'), useless=at(11, '再怎么重试也没用'), stop=at(11, '直接停下来'),
    bug=at(12, '你自己代码里的 bug'), expose=at(12, '暴露出来'), wrap=at(12, '包装成工具错误'),
    long_=at(13, '结果太长'), log=at(13, '几万行的日志'), burst=at(14, '撑爆上下文'), cut=at(14, '截断'), told=at(14, '告诉模型被截断了'),
    fixable=at(15, '能修的错'), human=at(15, '修不了的错'), end=DUR,
)
C['g'] = [s['t0'] for s in segs]

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['不存在', '超时', '断掉', '抛个异常', '前功尽弃', '工具的结果', '交回给模型', '找不到这个文件', 'agent.py', 'utils.py', '写给模型看', '错在哪', '可选项', '下一步', '「出错了」', '瞎猜', '密钥失效', '余额不足', '停下来告诉用户', 'bug', '暴露出来', '结果太长', '撑爆上下文', '截断', '能修的错交给模型', '修不了的错交给人']
KEY_OLD = ['while 循环', 'worker', '再问', '四步', '工具清单', '调用单', '执行', '追加', '再问一次', '神秘', '答案', '同一个调用 ID', '一共三个', '循环结束', '从来不执行', '你的代码', '权限', '人工确认', '超时', '提示词', '什么时候停', '原地打转', '最大轮数', '强制停下', '工作流', '那个循环', '调用工具']
lines = []
for s in segs:
    if s['t0'] >= DUR: break
    t = s['text']
    parts = [t]
    if len(t) > 24:
        cuts = [i + 1 for i, ch in enumerate(t) if ch in '，。：' and 6 < i < len(t) - 5]
        m = min(cuts, key=lambda i: abs(i - len(t) / 2)); parts = [t[:m], t[m:]]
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
