"""Lengthen silences after chosen sentences and shift the word timings to match.
Usage: add_pauses.py in.mp3 in.aligned.json out.mp3 out.json "sentence#n=seconds" ...   (#n = nth time it is spoken, default 1)"""
import json, subprocess, sys
import numpy as np
src, al, out, oj = sys.argv[1:5]; R = 44100
x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-']), np.float32)
d = json.load(open(al)); S = d['sentences']; ins = []
for a in sys.argv[5:]:
    t, sec = a.rsplit('=', 1); t, n = (t.split('#') + ['1'])[:2]
    i = [k for k, s in enumerate(S) if s['text'].strip('"') == t][int(n) - 1]
    lo, hi = S[i]['end'], S[i + 1]['start']
    # quietest 20 ms in the gap
    w = int(.02 * R); c = min(range(int(lo * R), max(int(lo * R) + 1, int(hi * R) - w), w // 4), key=lambda q: float(np.mean(x[q:q + w] ** 2)))
    ins.append((c + w // 2, float(sec))); print(f'{t!r}: gap {hi - lo:.2f}s + {sec}s at {c / R:.2f}')
ins.sort(); parts, p = [], 0
for q, sec in ins:
    seg = x[p:q].copy(); f = int(.01 * R); seg[-f:] *= np.linspace(1, 0, f)
    if p: seg[:f] *= np.linspace(0, 1, f)
    parts += [seg, np.zeros(int(sec * R), np.float32)]; p = q
parts.append(x[p:]); y = np.concatenate(parts)
sh = lambda t: round(t + sum(sec for q, sec in ins if q / R <= t), 3)
for w in d['words'] + S: w['start'], w['end'] = sh(w['start']), sh(w['end'])
d['duration'] = len(y) / R; json.dump(d, open(oj, 'w'), indent=1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(R), '-i', '-', '-b:a', '192k', out], input=y.tobytes(), check=True)
print('length', round(d['duration'], 2))
