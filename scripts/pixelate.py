"""Turn a smooth 1920x1080 render into true pixel art: one 640x360 pixel grid, a limited palette per shot, 3x upscale.
Usage: python scripts/pixelate.py in.mp4 out.mp4 [cut seconds ...]      (audio is copied)"""
import subprocess, sys
import numpy as np
from scipy.cluster.vq import kmeans2
from scipy.spatial import cKDTree
src, out, cuts = sys.argv[1], sys.argv[2], [float(c) for c in sys.argv[3:]]
W, H, K = 640, 360, 72
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 - 0.47
D = np.tile(BAYER, (H // 4, W // 4))[..., None] * 9
def frames(ss=None, to=None, fps=None):
    c = ['ffmpeg', '-v', 'error'] + (['-ss', str(ss), '-to', str(to)] if to else []) + ['-i', src, '-vf', (f'fps={fps},' if fps else '') + f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    p = subprocess.Popen(c, stdout=subprocess.PIPE)
    while len(b := p.stdout.read(W * H * 3)) == W * H * 3: yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
def lut(a, b):
    px = np.concatenate([f.reshape(-1, 3)[::7] for f in frames(a, b, 1.5)]).astype(np.float32)
    # weight rare colours (LEDs, skin) up so the dark room does not eat the palette
    q = (px // 16).astype(int); key = q[:, 0] * 256 + q[:, 1] * 16 + q[:, 2]
    n = np.bincount(key, minlength=4096)[key]; pr = n ** -0.65; pr /= pr.sum()
    s = px[np.random.default_rng(1).choice(len(px), 40000, p=pr)]
    pal = np.clip(kmeans2(s, K, seed=3, minit='++')[0], 0, 255)
    g = np.stack(np.meshgrid(*[np.arange(64) * 4 + 2] * 3, indexing='ij'), -1).reshape(-1, 3)
    return pal.astype(np.uint8)[cKDTree(pal).query(g)[1]].reshape(64, 64, 64, 3)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
_n, _d = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', src]).decode().strip().strip(',').split('/'); fps = int(_n) / int(_d)
edges = [0] + cuts + [dur]
luts = [lut(a, b) for a, b in zip(edges, edges[1:])]
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', src, '-map', '0:v', '-map', '1:a?', '-vf', 'scale=1920:1080:flags=neighbor', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for i, f in enumerate(frames()):
    L = luts[sum(i / fps >= c - 1e-6 for c in cuts)]
    q = (np.clip(f + D, 0, 255) // 4).astype(int)
    enc.stdin.write(L[q[..., 0], q[..., 1], q[..., 2]].tobytes())
enc.stdin.close(); sys.exit(enc.wait())
