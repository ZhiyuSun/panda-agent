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
    slip0=at(0, '调用单'), prog0=at(0, '你的程序'), only=at(1, '只会输出文字'), how=at(1, '调用'),
    notcall=at(2, '根本没有调用'), json=at(2, 'JSON'), fc=at(3, 'Function Calling'), gj=at(3, '工具调用'),
    hist=at(4, '对话历史'), tl=at(4, '工具清单'),
    three3=at(5, '三件事'), nm=at(5, '叫什么名字'), what=at(5, '是干什么的'), par=at(5, '需要哪些参数'),
    write=at(6, '写一张调用单'), fname=at(7, '工具名'), fargs=at(7, '参数'), fid=at(7, '调用 ID'),
    jstr=at(8, 'JSON 字符串'), parse=at(8, '自己解析'),
    find=at(9, '找到对应的函数'), pass_=at(9, '传入参数'), run=at(9, '执行'),
    res=at(10, '结果'), sameid=at(10, '同一个调用 ID'), app=at(10, '追加回历史'), match=at(11, '哪个结果对应哪张调用单'),
    multi=at(12, '好几张调用单'), three=at(12, '同时读三个文件'),
    seq=at(13, '一张张执行'), par2=at(13, '并行执行'), back=at(13, '都交回去'),
    wrong=at(14, '可能写错'), e1=at(15, '工具名可能不存在'), e2=at(15, '参数可能缺字段'), e3=at(15, 'JSON 可能都不完整'),
    check=at(16, '先校验'), nope=at(16, '不对就别执行'),
    model=at(17, '模型负责'), code=at(17, '你的代码负责'), end=DUR,
)
C['g'] = [s['t0'] for s in segs]

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['调用单', '只会输出文字', '根本没有调用', 'JSON', 'Function Calling', '工具调用', '工具清单', '名字', '干什么', '参数', '调用 ID', 'JSON 字符串', '自己解析', '执行', '同一个调用 ID', '追加回历史', '好几张调用单', '并行执行', '可能写错', '不存在', '缺字段', '不完整', '先校验', '校验和执行']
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
