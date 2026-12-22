"""Full Pixel Quest HD render, in pieces so it can be watched, resumed and re-done per shot.
Usage: python scripts/render_hd.py <Comp> <out.mp4> <workdir> [--voice file.mp3] [--redo 3,17]   (needs /tmp/frank-bundle and /tmp/frank-cuts.json from scripts/shots.mjs)
Finished pieces are kept in <workdir>; delete a piece (or use --redo with shot numbers) to render it again."""
import json, math, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
comp, out, wd = sys.argv[1:4]
opt = dict(zip(sys.argv[4::2], sys.argv[5::2]))
os.makedirs(wd, exist_ok=True)
B, S = '/tmp/frank-bundle', '0.6666666666666666'
meta = json.load(open('/tmp/frank-cuts.json'))
cuts, total = meta['cuts'], meta['frames']
# the first frame of each shot is the first frame at or after its cut
F = [math.ceil(c * 30 - 1e-6) for c in cuts] + [total]
groups, g = [], [0]
for i in range(1, len(cuts)):
    if F[i] - F[g[0]] >= 600: groups.append(g); g = []
    g.append(i)
groups.append(g)
redo = {int(x) for x in opt.get('--redo', '').split(',') if x}
props = json.dumps({'cuts': cuts, **({'voice': opt['--voice']} if '--voice' in opt else {})})
def run(c): subprocess.run(c, check=True, stdout=subprocess.DEVNULL)
def pixel(k, raw, px, rel):
    run([sys.executable, 'scripts/pixelate.py', raw, px + '.tmp.mp4', *map(str, rel)]); os.replace(px + '.tmp.mp4', px); os.remove(raw)
    print('pixel pass done', k, flush=True)
pool, jobs, parts, t0 = ThreadPoolExecutor(1), [], [], time.time()
for k, g in enumerate(groups):
    a, b = F[g[0]], F[g[-1] + 1] - 1
    px = f'{wd}/px{k:02d}.mp4'; raw = f'{wd}/raw{k:02d}.mp4'; parts.append(px)
    if os.path.exists(px) and not redo & set(g): continue
    run(['npx', 'remotion', 'render', B, comp, raw, f'--frames={a}-{b}', f'--scale={S}', '--concurrency=4', '--muted', '--crf=14', f'--props={props}', '--log=error'])
    print(f'piece {k + 1}/{len(groups)} shots {g[0]}-{g[-1]} at {time.time() - t0:.0f}s', flush=True)
    jobs.append(pool.submit(pixel, k, raw, px, [(F[i] - a) / 30 for i in g[1:]]))
aud = f'{wd}/audio.wav'
run(['npx', 'remotion', 'render', B, comp, aud, '--codec=wav', '--concurrency=4', '--scale=0.1', f'--props={props}', '--log=error'])
print(f'audio at {time.time() - t0:.0f}s', flush=True)
for j in jobs: j.result()
open(f'{wd}/list.txt', 'w').writelines(f"file '{os.path.abspath(p)}'\n" for p in parts)
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{wd}/list.txt', '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
print('DONE', out, f'{time.time() - t0:.0f}s', flush=True)
