"""Generate simple procedural SFX (whooshes, cafe room tone) into public/sfx/. No third-party audio."""
import wave, numpy as np, pathlib
SR = 44100
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "sfx"
rng = np.random.default_rng(7)

def save(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(str(OUT / name), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def onepole_lp(x, cutoff):  # cutoff may be an array (time-varying)
    cutoff = np.broadcast_to(cutoff, x.shape)
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y

def whoosh(dur, f0, f1, peak):
    n = int(dur * SR); t = np.linspace(0, 1, n)
    noise = rng.standard_normal(n)
    sweep = f0 * (f1 / f0) ** t
    band = onepole_lp(noise, sweep) - onepole_lp(noise, sweep * 0.35)
    env = np.where(t < peak, (t / peak) ** 2, ((1 - t) / (1 - peak)) ** 1.6)
    return band * env

save("whoosh-soft.wav", whoosh(0.7, 500, 3500, 0.55))
save("whoosh-fast.wav", whoosh(0.35, 1200, 7000, 0.45))

# Cafe room tone: low murmur-like filtered noise with slow swells (no voices).
n = 16 * SR; t = np.arange(n) / SR
bed = onepole_lp(rng.standard_normal(n), 700) - onepole_lp(rng.standard_normal(n), 120) * 0.5
swell = 0.7 + 0.3 * np.sin(2 * np.pi * 0.23 * t) * np.sin(2 * np.pi * 0.07 * t + 1)
save("cafe-room.wav", bed * swell)
print("ok")
