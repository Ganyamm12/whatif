"""Pixel version of a 1920x1080 still: 640x360 grid, limited palette, 1280x720 PNG. Usage: pixel_still.py in.png out.png"""
import subprocess, sys
import numpy as np
from scipy.cluster.vq import kmeans2
from scipy.spatial import cKDTree
W, H, K = 640, 360, 96
f = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']), np.uint8).reshape(-1, 3).astype(np.float32)
q = (f // 16).astype(int); key = q @ [256, 16, 1]; pr = np.bincount(key, minlength=4096)[key] ** -0.6; pr /= pr.sum()
pal = np.clip(kmeans2(f[np.random.default_rng(1).choice(len(f), 40000, p=pr)], K, seed=3, minit='++')[0], 0, 255)
B = np.tile(np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 - 0.47, (H // 4, W // 4)).reshape(-1, 1) * 9
o = pal[cKDTree(pal).query(f + B)[1]].astype(np.uint8)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-i', '-', '-vf', 'scale=1280:720:flags=neighbor', '-frames:v', '1', sys.argv[2]], input=o.tobytes(), check=True)
