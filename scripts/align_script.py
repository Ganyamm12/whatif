"""Word timings for a voiceover whose exact script we know.

1. whisperX transcribes the audio (scripts/transcribe.py output: <audio>.words.json).
2. That transcript is matched to the script to find each paragraph's time window.
3. whisperX's wav2vec2 aligner force-aligns the *script* text (numbers spelled out as spoken)
   inside each window, so spoken numbers get real timings instead of guesses.

Usage: .venv-whisperx/bin/python scripts/align_script.py Channel/voiceover.mp3 Channel/script.md
Writes <audio>.aligned.json: {"words": [{word, start, end, para, sent}], "sentences": [{text, start, end, para}]}
"""
import difflib, json, os, pathlib, re, sys

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
import torch, whisperx  # noqa: E402

audio_path, script_path = sys.argv[1], sys.argv[2]
SPOKEN = {"2011": "twenty eleven", "2014": "twenty fourteen", "2024": "twenty twenty-four"}

def spoken(text: str) -> str:
    for k, v in SPOKEN.items():
        text = text.replace(k, v)
    return text

norm = lambda w: re.sub(r"[^a-z']", "", w.lower().replace("’", "'"))

paras = [p.strip() for p in pathlib.Path(script_path).read_text().split("\n\n") if p.strip()]
# Script tokens (display form) with paragraph + sentence index.
script_tokens = []
sentences = []
for pi, p in enumerate(paras):
    for s in re.split(r'(?:(?<=[.?!])|(?<=[.?!]["”]))\s+', p):
        si = len(sentences)
        sentences.append({"text": s, "para": pi})
        for w in s.split():
            script_tokens.append({"word": w, "para": pi, "sent": si, "key": norm(spoken(w).split("-")[0])})

wx = json.loads(pathlib.Path(audio_path).with_suffix(".words.json").read_text())["words"]
wx = [w for w in wx if "start" in w and not re.search(r"\d", w["word"])]
sm = difflib.SequenceMatcher(a=[t["key"] for t in script_tokens], b=[norm(w["word"]) for w in wx], autojunk=False)
anchor = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        anchor[a + k] = wx[b + k]

# Paragraph windows from anchored words.
audio = whisperx.load_audio(audio_path)
dur = len(audio) / 16000
first, last = {}, {}
for i, t in enumerate(script_tokens):
    if i in anchor:
        first.setdefault(t["para"], anchor[i]["start"])
        last[t["para"]] = anchor[i]["end"]
# Paragraphs with no anchored word (e.g. a line that is mostly digits in the transcript):
# borrow the gap between the neighbouring paragraphs.
for pi in range(len(paras)):
    if pi not in first:
        prev_end = max([last[q] for q in last if q < pi], default=0.0)
        next_start = min([first[q] for q in first if q > pi], default=dur)
        first[pi], last[pi] = prev_end, next_start
        print(f"para {pi} had no anchors; using gap {prev_end:.2f}-{next_start:.2f}: {paras[pi][:50]!r}")
segs = []
for pi, p in enumerate(paras):
    start = 0.0 if pi == 0 else (last[pi - 1] + first[pi]) / 2
    end = dur if pi == len(paras) - 1 else (last[pi] + first[pi + 1]) / 2
    segs.append({"start": max(0.0, start), "end": end, "text": spoken(p)})

device = "cuda" if torch.cuda.is_available() else "cpu"
model, meta = whisperx.load_align_model(language_code="en", device=device, model_name="facebook/wav2vec2-base-960h")
res = whisperx.align(segs, model, meta, audio, device)

# Map aligned spoken words (one flat list, same order as the text) back to script tokens.
# Each script token may become several spoken words (e.g. "2014" -> "twenty fourteen").
aligned = [w for seg in res["segments"] for w in seg.get("words", [])]
spoken_count = sum(len(spoken(t["word"]).split()) for t in script_tokens)
assert len(aligned) == spoken_count, (len(aligned), spoken_count)
out_words = []
ai = 0
for t in script_tokens:
    n = len(spoken(t["word"]).split())
    chunk = aligned[ai : ai + n]
    ai += n
    times = [w for w in chunk if "start" in w]
    out_words.append({
        "word": t["word"], "para": t["para"], "sent": t["sent"],
        "start": round(times[0]["start"], 3) if times else None,
        "end": round(times[-1]["end"], 3) if times else None,
    })

# Fill any missing times by interpolation between neighbours.
for i, w in enumerate(out_words):
    if w["start"] is None:
        prev = next((out_words[j]["end"] for j in range(i - 1, -1, -1) if out_words[j]["end"] is not None), 0.0)
        nxt = next((out_words[j]["start"] for j in range(i + 1, len(out_words)) if out_words[j]["start"] is not None), dur)
        w["start"], w["end"], w["interpolated"] = prev, nxt, True

for si, s in enumerate(sentences):
    ws = [w for w in out_words if w["sent"] == si]
    s["start"], s["end"] = ws[0]["start"], ws[-1]["end"]

dest = pathlib.Path(audio_path).with_suffix(".aligned.json")
dest.write_text(json.dumps({"duration": dur, "words": out_words, "sentences": sentences}, indent=1))
bad = [i for i in range(1, len(out_words)) if out_words[i]["start"] < out_words[i - 1]["start"] - 0.01]
print(f"Wrote {dest}: {len(out_words)} words, {len(sentences)} sentences, "
      f"{sum(1 for w in out_words if w.get('interpolated'))} interpolated, {len(bad)} out-of-order")
