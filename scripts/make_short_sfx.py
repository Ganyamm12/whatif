"""Phone vibration, dull heartbeat and a low sting for the Shorts, made from scratch (no third-party audio)."""
import wave, numpy as np, pathlib
SR = 44100; OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'sfx'
def save(n, x):
    x = x / np.abs(x).max() * 0.9
    with wave.open(str(OUT / n), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def pulse(d, a=.012, r=.04):
    t = np.arange(int(d * SR)) / SR; e = np.minimum(1, t / a) * np.minimum(1, (d - t) / r)
    return e * (np.sin(2 * np.pi * 172 * t) + .5 * np.sin(2 * np.pi * 344 * t + .4) + .28 * np.sin(2 * np.pi * 688 * t)) * (.75 + .25 * np.sin(2 * np.pi * 43 * t))
save('phone-buzz.wav', np.concatenate([pulse(.16), np.zeros(int(.07 * SR)), pulse(.2)]))
def thump(d, f, dec):
    t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f * t + 14 * (1 - np.exp(-t * 30)) / 30)) * np.exp(-t * dec) * np.minimum(1, t / .004)
b = np.zeros(int(.6 * SR)); a = thump(.3, 58, 14); b[:len(a)] += a; q = int(.2 * SR); b[q:q + len(a)] += .7 * a; save('heartbeat.wav', b)
t = np.arange(int(1.5 * SR)) / SR; e = np.minimum(1, t / .02) * np.exp(-t * 2.4)
save('low-sting.wav', e * (np.sin(2 * np.pi * 73 * t) + .7 * np.sin(2 * np.pi * 77.5 * t) + .4 * np.sin(2 * np.pi * 155 * t) + .22 * np.sin(2 * np.pi * 220 * t * (1 + .02 * t))))
