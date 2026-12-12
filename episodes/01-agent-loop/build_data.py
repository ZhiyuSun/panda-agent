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
    card1=at(0, '查资料'), card2=at(0, '改代码'), card3=at(0, '跑命令'), mystery=at(0, '神秘'),
    wave=at(1, '拆开'), title=round(segs[1]['t0'] + 0.9, 2), whilew=at(1, 'while'), loop=at(1, '循环'),
    slide1=round(segs[2]['t0'] - 0.55, 2), worker=at(2, 'worker'),
    ask=at(3, '问模型'), do=at(3, '照做'), give=at(3, '把结果'), again=at(3, '再问'),
    push=round(segs[4]['t0'] - 0.6, 2), four=segs[4]['t0'],
    s1=at(5, '第一步'), hist=at(5, '对话历史'), tools=at(5, '工具清单'), send=at(5, '发给'),
    reply=at(6, '模型回复'), answer=at(7, '直接给出答案'), slip=at(7, '调用单'), tool=at(7, '调哪个工具'), args=at(7, '传什么参数'),
    s3=at(8, '第三步'), execu=at(8, '执行'), append=at(8, '追加'),
    s4=at(9, '第四步'), back=at(9, '回到第一步'), again2=at(9, '再问一次'),
    ex=segs[10]['t0'], askuser=at(11, '用户问'), r1=at(12, '第一轮'), callw=at(12, '调用单'), prog=at(13, '程序'), sameid=at(13, '同一个调用 ID'),
    r2=at(14, '第二轮'), three=at(14, '一共三个'), nocall=at(14, '这次没有调用单'), endE=at(14, '循环结束'),
    note=segs[15]['t0'], never=at(15, '从来不执行'), only=at(16, '只负责'), yours=at(16, '你的代码'),
    perm=at(17, '权限'), human=at(17, '人工确认'), tout=at(17, '超时'), prompt=at(17, '提示词'),
    stopq=segs[18]['t0'], normal=at(19, '正常情况'), nomore=at(19, '不再写调用单'), spin=at(20, '原地打转'), maxr=at(20, '最大轮数'), force=at(20, '强制停下'),
    anth=segs[21]['t0'], agentw=at(21, '叫 Agent'), wf=at(21, '预先写死的工作流'),
    sowhat=segs[22]['t0'], findloop=at(22, '先找到它的那个循环'), nxt=segs[23]['t0'], nexttool=at(23, '调用工具'),
    end=DUR,
)

# subtitle lines: one line each, split long segments at the comma nearest the middle; keywords in red
KEY = ['while 循环', 'worker', '再问', '四步', '工具清单', '调用单', '执行', '追加', '再问一次', '神秘', '答案', '同一个调用 ID', '一共三个', '循环结束', '从来不执行', '你的代码', '权限', '人工确认', '超时', '提示词', '什么时候停', '原地打转', '最大轮数', '强制停下', '工作流', '那个循环', '调用工具']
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
for k, v in C.items(): print(k, v)
print(len(lines), 'subtitle lines;', len(env), 'env frames')
