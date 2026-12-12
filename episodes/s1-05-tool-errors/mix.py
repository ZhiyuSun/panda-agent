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
quiet = (-1, -1)   # thin the texture under the push into the board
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

G = C['g']
def thump(v=1.0):
    d = .25; x = np.sin(2 * np.pi * 70 * t_(d)) * np.exp(-t_(d) * 22) + .4 * bp(noise(d), 200, 1200) * np.exp(-t_(d) * 40)
    return norm(x) * v
pops = [.2, C['nf'] - .2, C['to'] - .2, C['net'] - .2, G[2] - .1, C['exc'] - .2, C['lost'] + .3,
        G[4] - .1, C['user'] - .3, C['readm'] - .3, C['notex'] - .2, C['tell'] - .2, C['have'] - .2, C['reada'] - .4, C['forM'] - .2, C['where'], C['opts'], C['next_'], C['oops'] - .3, C['guess'] - .3, C['guess'] - .1,
        G[10], G[10] + .4, C['key'] - .2, C['bug'] - .2, C['useless'] - .1, C['wrap'], G[13], G[15], C['burst'] - .4, C['told'] - .3, C['fixable'] - .2, C['human'] - .2, C['human'] + 1.2]
for i, p in enumerate(pops): add(fx, pop(.8), p, .28, (-.3, .3)[i % 2])
for t in (C['nf'] + .5, C['to'] + .5, C['net'] + .5, C['halt'] - .1): add(fx, thump(), t + .12, .38, 0)
for t, d in [(C['asres'], .4), (C['wrap'], .3)]: add(fx, pen(d), t, .22, .1)
for t, d in [(G[2] - .35, .55), (G[4] - .4, .55), (G[8] - .4, .55), (G[10] - .4, .45), (G[13] - .4, .5), (G[15] - .4, .55), (C['cut'] - .4, .5)]: add(fx, whoosh(d), t, .24, 0)
for t in (G[2] - .45, G[4] - .5, G[8] - .5, G[10] - .5, G[13] - .5, G[15] - .5): add(fx, pop(1.3), t + .45, .2, 0)
# the progress bar shattering
d = .9; sh = bp(noise(d), 1500, 7000) * np.exp(-t_(d) * 5); add(fx, norm(sh).astype(np.float32), C['lost'], .3, 0)
taps(C['readm'] - .2, .6); taps(G[13] + .2, 2.2, 16, .08)
for t in (C['reada'] + .6,): add(fx, ding(.7), t, .22, .2)
# snip
for k in range(2): add(fx, click(2.2, .8), C['cut'] + k * .15, .25, 0)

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
