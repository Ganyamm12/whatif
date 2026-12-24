"""Raise sentences that are much quieter than the rest (whispers). Usage: lift_quiet.py in.mp3 in.aligned.json out.mp3"""
import json, subprocess, sys
import numpy as np
src, al, out = sys.argv[1:4]; R = 44100
x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-']), np.float32).copy()
S = json.load(open(al))['sentences']
db = [20 * np.log10(np.sqrt(np.mean(x[int(s['start'] * R):int(s['end'] * R)] ** 2)) + 1e-9) for s in S]
med = np.median(db); g = np.zeros(len(x), np.float32)
for i, (s, d) in enumerate(zip(S, db)):
    up = min(9, med - 4 - d)
    if up > 0.5:
        a = max(s['start'] - .15, S[i - 1]['end'] + .03 if i else 0); b = min(s['end'] + .25, S[i + 1]['start'] - .03 if i + 1 < len(S) else s['end'] + .25)
        g[int(a * R):int(b * R)] = up; print(f"{s['start']:.1f}s +{up:.1f} dB  {s['text'][:50]}")
k = int(.06 * R); g = np.convolve(g, np.hanning(k) / np.hanning(k).sum(), 'same')
y = x * 10 ** (g / 20); y = np.where(np.abs(y) > .6, np.sign(y) * (.6 + .1 * np.tanh((np.abs(y) - .6) / .1)), y).astype(np.float32)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(R), '-i', '-', '-b:a', '192k', out], input=y.tobytes(), check=True)
