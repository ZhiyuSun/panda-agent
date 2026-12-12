"""cues.json (animation beats), subs.json (subtitle lines), env.json (mouth-flap envelope) from the one-take narration."""
import json, subprocess
import numpy as np

SUBS = json.load(open('take_subs.json'))
segs = [dict(t0=s['time_begin'] / 1000, t1=s['time_end'] / 1000, text=s['text'].replace('list dir', 'list_dir')) for s in SUBS]
DUR = round(segs[-1]['t1'] + 1.8, 1)   # the whole episode

def at(i, phrase, frac=0.0):
    """Estimated time a phrase is spoken: proportional to its character position within the segment."""
    s = segs[i]; k = s['text'].index(phrase) + frac * len(phrase)
    return round(s['t0'] + (s['t1'] - s['t0']) * k / len(s['text']), 2)

C = dict(
    tl=at(0, '工具清单'), fn=at(1, '填个函数名'),
    which=at(2, '用哪个工具'), only=at(2, '唯一的依据'), cant=at(3, '看不到你的代码'), doc=at(3, '你写的说明'),
    srch=at(4, 'search'), desc=at(4, '「搜索」'), conf=at(5, '困惑'), q1=at(5, '搜网页'), q2=at(5, '搜文件'), q3=at(5, '搜数据库'),
    miss=at(6, '该用的时候不用'), abuse=at(6, '不该用的时候乱用'),
    three=at(7, '三件事'), p1=at(8, '第一'), when=at(8, '什么时候该用'), p2=at(9, '第二'), alt=at(9, '应该改用哪个工具'), p3=at(10, '第三'), ex=at(10, '最好给个例子'),
    enum=at(11, '枚举'), byt=at(11, '「按时间」'), bys=at(11, '「按大小」'), rng=at(12, '范围'), fifty=at(12, '五十条'), fewer=at(13, '选项越少'), less=at(13, '越不容易写错'),
    many=at(14, '越多越好'), dup=at(15, '功能重叠'), hes=at(15, '犹豫'), dozens=at(15, '几十个工具'), full=at(15, '占满上下文'),
    clear=at(16, '少而清楚'), vague=at(16, '多而模糊'),
    reader=at(17, '读者是模型'), notco=at(17, '不是同事'), end=DUR,
)
C['g'] = [s['t0'] for s in segs]

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['工具清单', '唯一的依据', '看不到你的代码', 'search', '「搜索」', '困惑', '不用', '乱用', '三件事', '什么时候该用', '不该用', '改用哪个工具', '参数', '例子', '枚举', '范围', '五十条', '选项越少', '越多越好', '功能重叠', '犹豫', '占满上下文', '少而清楚', '多而模糊', '读者是模型', '不合格']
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
