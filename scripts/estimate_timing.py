"""Estimate word timings for a script that has no voiceover yet (same format as align_script.py).
Usage: python scripts/estimate_timing.py Channel/script.md out.json [total seconds]"""
import json, re, sys
text, out = open(sys.argv[1]).read(), sys.argv[2]
total = float(sys.argv[3]) if len(sys.argv) > 3 else 345
t, words = 0.1, []
for para in [p for p in text.split('\n\n') if p.strip()]:
    for w in para.split():
        d = 0.17 + 0.034 * len(re.sub(r'\W', '', w))
        words.append([w, t, t + d]); t += d + 0.02
        if re.search(r'[.?!]"?$', w): t += 0.3
        elif w.endswith(','): t += 0.13
    t += 0.4
k = total / t
json.dump({'duration': total, 'estimated': True, 'words': [{'word': w, 'start': round(a * k, 3), 'end': round(b * k, 3)} for w, a, b in words]}, open(out, 'w'))
print(len(words), 'words, scale', round(k, 2))
