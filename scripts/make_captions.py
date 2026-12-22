"""Build subtitle captions (Remotion `Caption[]`) from voiceover.aligned.json.

Pages hold ≤5 words / ≤26 characters, break after sentence ends, commas (when the page
already has 2+ words) and pauses > 0.45 s. `pageBreakAfter: true` marks the last word of a page.
Usage: python3 scripts/make_captions.py voiceover.aligned.json src/video/captions.json
"""
import json, re, sys

words = json.load(open(sys.argv[1]))["words"]
clean = lambda w: re.sub(r'["“”]', "", w).rstrip(".,;:")
caps, page = [], []
for i, w in enumerate(words):
    text = clean(w["word"])
    page.append(i)
    nxt = words[i + 1] if i + 1 < len(words) else None
    chars = len(" ".join(clean(words[j]["word"]) for j in page))
    end_sentence = re.search(r'[.?!]["”]?$', w["word"]) is not None and w["word"] not in ("Mr.",)
    comma = w["word"].endswith(",") and len(page) >= 2
    pause = nxt is not None and nxt["start"] - w["end"] > 0.45
    nxt_chars = chars + 1 + (len(clean(nxt["word"])) if nxt else 0)
    brk = nxt is None or end_sentence or comma or pause or len(page) >= 5 or nxt_chars > 26
    caps.append({
        "text": (" " if len(page) > 1 else "") + text,
        "startMs": round(w["start"] * 1000),
        "endMs": round(w["end"] * 1000),
        "timestampMs": round((w["start"] + w["end"]) * 500),
        "confidence": None,
        "pageBreakAfter": brk,
    })
    if brk:
        page = []
json.dump(caps, open(sys.argv[2], "w"), indent=0)
pages = sum(1 for c in caps if c["pageBreakAfter"])
print(f"{len(caps)} words -> {pages} subtitle pages")
