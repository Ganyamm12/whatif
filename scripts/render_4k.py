"""Clean 4K render (no pixel pass) in resumable pieces, with ready-made audio.
Usage: python3 scripts/render_4k.py <bundle> <Comp> <frames> <audio source> <out.mp4> <workdir> [piece length in frames]
Finished pieces stay in <workdir>; run the same command again to continue, or delete a piece to redo it."""
import os, subprocess, sys, time
B, comp, total, aud, out, wd = sys.argv[1:7]; total = int(total); n = int(sys.argv[7]) if len(sys.argv) > 7 else 600
os.makedirs(wd, exist_ok=True); parts, t0 = [], time.time()
run = lambda c: subprocess.run(c, check=True, stdout=subprocess.DEVNULL)
starts = list(range(0, total, n))
for k, a in enumerate(starts):
    b = min(a + n, total) - 1; p = f'{wd}/p{k:03d}.mp4'; parts.append(p)
    if os.path.exists(p): continue
    tmp = f'{wd}/tmp{k:03d}.mp4'
    cmd = ['npx', 'remotion', 'render', B, comp, tmp, f'--frames={a}-{b}', '--scale=2', '--crf=17', '--x264-preset=veryfast', '--jpeg-quality=95', '--concurrency=4', '--muted', '--color-space=bt709', '--log=error']
    for attempt in range(3):
        try: run(cmd); break
        except subprocess.CalledProcessError:
            print('retry piece', k, flush=True)
            if attempt == 2: raise
    got = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', tmp]).decode().strip().strip(','))
    assert got == b - a + 1, (k, got)
    os.replace(tmp, p); print(f'piece {k + 1}/{len(starts)} at {time.time() - t0:.0f}s, {os.path.getsize(p) / 1e6:.0f} MB', flush=True)
open(f'{wd}/list.txt', 'w').writelines(f"file '{os.path.abspath(p)}'\n" for p in parts)
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{wd}/list.txt', '-i', aud, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', out])
print('DONE', out, f'{time.time() - t0:.0f}s', flush=True)
