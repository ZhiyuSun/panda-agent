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
    fmt=at(0, '固定格式'), json=at(0, 'JSON'), wrong=at(1, '写错'), brk=at(1, '少个括号'), fld=at(1, '漏个字段'), bad=at(1, '内容根本不对'),
    three=at(2, '三层检查'), l1=at(3, '第一层'), syn=at(3, '合法的 JSON'), l2=at(4, '第二层'), has=at(4, '有没有'), typ=at(4, '类型对不对'),
    l3=at(5, '第三层'), biz=at(5, '内容合不合理'), sum20=at(5, '正数'), skip=at(6, '后面就不用查了'),
    toss=at(7, '丢掉重来'), say=at(8, '写清楚'), neg=at(8, '「年龄写成了负数」'), send=at(8, '发回给模型'), fix=at(9, '大多能改对'), cheap=at(9, '省得多'),
    cap=at(10, '上限'), two=at(10, '最多改两次'), fail=at(11, '明确报错'), caller=at(11, '告诉调用方'),
    dflt=at(12, '默认值'), hide=at(13, '藏起来'), boom=at(13, '爆出'),
    strict=at(14, '严格的 JSON 模式'), ok=at(14, '格式正确'), rules=at(15, '业务规则'), own=at(15, '自己写'),
    s1=at(16, '三层校验'), s2=at(16, '错误回喂'), s3=at(16, '有限次数'), s4=at(16, '失败就明说'), end=DUR,
)
C['g'] = [s['t0'] for s in segs]

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['固定格式', 'JSON', '写错', '三层', '语法', '结构', '业务', '正数', '不用查了', '丢掉重来', '写清楚', '负数', '发回给模型', '改对', '省得多', '上限', '两次', '明确报错', '默认值', '藏起来', '更难查', '严格的 JSON 模式', '业务规则', '自己写', '三层校验', '错误回喂', '有限次数', '失败就明说', '工具执行出错']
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
