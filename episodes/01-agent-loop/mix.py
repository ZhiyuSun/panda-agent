"""Score + foley + narration → mix.wav (48 kHz stereo). Run from the lemo-opuscar root: python mix.py <episode dir>."""
import sys, json, subprocess
sys.path.insert(0, '.')
import numpy as np, soundfile as sf
from core.audio import pluck as PL
from core.audio.sfx import SR, add, limit, pop, whoosh, click, ding, noise, bp, env_exp, t_, norm
from core.audio.sampler import room

HERE = sys.argv[1]
cj = json.load(open(f'{HERE}/cues.json')); C = cj['cues']; DUR = cj['dur']
N = int(DUR * SR)
music = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32)

# ---------- score: 104 BPM, C major, I–vi–IV–V ----------
BPM = 104; beat = 60 / BPM; bar = 4 * beat
CH = [('C2', ['C4', 'E4', 'G4']), ('A1', ['A3', 'C4', 'E4']), ('F1', ['F3', 'A3', 'C4']), ('G1', ['G3', 'B3', 'D4'])]
MOTIF = [  # kalimba, (beat offset within 2 bars, note)
    [(0, 'E5'), (1, 'G5'), (1.5, 'A5'), (2, 'G5'), (3, 'E5'), (4.5, 'D5'), (5, 'E5'), (6, 'C5')],
    [(0, 'C5'), (1, 'E5'), (1.5, 'F5'), (2, 'E5'), (3, 'C5'), (4.5, 'B4'), (5, 'C5'), (6, 'D5')],
]
nbars = int(DUR / bar) + 1
quiet = (C['push'] - 0.2, C['four'] + 0.6)   # thin the texture under the push into the board
for b in range(nbars):
    t0 = 0.4 + b * bar
    if t0 > DUR - 1.2: break
    root, chord = CH[b % 4]
    thin = quiet[0] <= t0 <= quiet[1]
    for k in (0, 2):
        add(music, PL.pluck('upright_bass_pizz', root, 1.2, vel=.75), t0 + k * beat, .55, -.1)
    if not thin:
        for k in (1, 3):
            add(music, PL.strum('nylon_guitar', chord, 1.0, vel=.45, spread=.018), t0 + k * beat, .32, .25)
    if b >= 2 and not thin:
        for off, n in MOTIF[(b // 2) % 2]:
            if (b % 2 == 0 and off < 4) or (b % 2 == 1 and off >= 4):
                tt = t0 + (off - (4 if b % 2 else 0)) * beat
                add(music, PL.pluck('kalimba', n, 1.4, vel=.55), tt, .38, -.25)
# last chord
tl = DUR - 1.6
add(music, PL.pluck('upright_bass_pizz', 'C2', 2.0, vel=.8), tl, .6)
add(music, PL.strum('nylon_guitar', ['C4', 'E4', 'G4', 'C5'], 2.4, vel=.5, spread=.04), tl, .35)
add(music, PL.pluck('kalimba', 'C6', 2.0, vel=.5), tl + .1, .35)
music = room(music, size=.35, mix=.16)

# ---------- foley ----------
def pen(d=.45, v=1.0):   # a marker squeaking across paper
    x = bp(noise(d), 1800, 5200) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t_(d)) ** 2)
    e = np.minimum(1, t_(d) / .03) * np.minimum(1, (d - t_(d)) / .08)
    return norm(x * e) * v
def taps(t, d, rate=11, gain=.16):
    k = 0
    while k / rate < d:
        add(fx, click(1.1 + 0.25 * np.random.rand(), .7), t + k / rate + np.random.rand() * .02, gain, .3); k += 1

pops = [C['card1'] - .15, C['card2'] - .15, C['card3'] - .15, C['mystery'], C['title'] + .2, C['title'] + .45,
        C['worker'] - .2, C['ask'] - .2, C['do'] - .2, C['give'] - .2, C['again'] - .2,
        C['four'] - .3, C['four'] + .1, C['four'] + .22, C['four'] + .34, C['four'] + .46,
        C['s1'] + .2, C['hist'] - .1, C['hist'] + .08, C['hist'] + .26, C['tools'] - .1,
        C['answer'], C['slip'] - .1, C['s3'] + .2, C['append'] + 1.0, C['s4'] + .2, C['again2'] - .2]
pops += [C['askuser'] - .1, C['callw'] - .2, C['prog'] - .1, C['sameid'] + .9, C['three'] - .3, C['note'] + .1, C['only'] - .1, C['only'] + .1, C['only'] + .4,
         C['yours'] + .5, C['prompt'] - .3, C['stopq'] + .1, C['stopq'] + .2, C['stopq'] + .35, C['normal'] - .3, C['nomore'] + .1, C['maxr'] - .2,
         C['wf'] - .3, C['anth'] + 1.5, C['anth'] + .2, C['anth'] + .3, C['sowhat'] + .3, C['findloop'] - .3, C['nxt'], C['nxt'] + .3, C['nxt'] + .5, C['nexttool']]
for i, p in enumerate(pops): add(fx, pop(.8), p, .28, (-.3, .3)[i % 2])
# stamps: a heavy thump
def thump(v=1.0):
    d = .25; x = np.sin(2 * np.pi * 70 * t_(d)) * np.exp(-t_(d) * 22) + .4 * bp(noise(d), 200, 1200) * np.exp(-t_(d) * 40)
    return norm(x) * v
for t in (C['endE'] - .1, C['perm'] - .1, C['human'] - .1, C['tout'] - .1, C['force'] - .1):
    add(fx, thump(), t + .12, .42, 0)
for t, d in [(C['loop'] - .1, .55), (C['worker'] + .1, .45), (C['execu'] + .6, .45), (C['back'] - .1, .8), (C['four'], .4), (C['sameid'] - .1, .4), (C['sameid'] + .25, .4), (C['yours'] + .3, .45), (C['prompt'] + .5, .35), (C['wf'] + 1.0, .4), (C['findloop'] + .2, .6)]:
    add(fx, pen(d), t, .22, .1)
for t, d in [(C['slide1'], .55), (C['wave'] - .2, .5), (C['push'], .7), (C['send'], .6), (C['execu'] - .2, .6), (C['append'], .8), (C['ex'] - .35, .55), (C['note'] - .45, .38), (C['yours'] - .5, .7), (C['stopq'] - .45, .55), (C['sowhat'] - .4, .55)]:
    add(fx, whoosh(d), t, .26, 0)
taps(C['whilew'] - .1, .6); taps(C['callw'], .8); taps(C['do'], C['give'] - C['do'] - .2, 12, .12); taps(C['tool'] - .1, .5); taps(C['args'] - .1, .6)
for t in (C['again'] + .4, C['again2'] + .5, C['r1'], C['r2']): add(fx, ding(.6), t, .2, .2)
# the spinning round counter: quick ticks that speed up
s0, s1 = C['spin'] + .5, C['force'] - .3
for n in range(1, 20): add(fx, click(1.4, .7), s0 + (s1 - s0) * (n / 19) ** (1 / 1.4), .12, .2)
# LLM "thinking" ticks
for k in range(5): add(fx, click(1.6, .6), C['reply'] + k * .25, .1, -.2)

# ---------- narration ----------
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HERE}/take.mp3', '-t', str(DUR), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
vo = np.frombuffer(pcm, np.float32).copy()
fade = int(.5 * SR); vo[-fade:] *= np.linspace(1, 0, fade)
voice = np.zeros((N, 2), np.float32); voice[:len(vo), 0] = vo[:N]; voice[:len(vo), 1] = vo[:N]

# duck the music under speech
env = np.abs(vo[:N]); k = int(.25 * SR)
env = np.convolve(env, np.ones(k) / k, mode='same'); env = np.pad(env, (0, N - len(env)))
duck = 1 - 0.45 * np.clip(env / (np.percentile(env, 90) + 1e-9), 0, 1)
music *= duck[:, None]
mix = voice * 1.0 + music * 0.42 + fx * 0.55
fo = int(.6 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
sf.write(f'{HERE}/mix.wav', limit(mix, .95), SR)
r = lambda a: round(float(20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-12)), 1)
print('voice', r(voice), 'music', r(music * .42), 'fx', r(fx * .8))
print('mix.wav', mix.shape[0] / SR, 's')
