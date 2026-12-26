"""Word times for a Hindi voiceover whose exact script we know. Also prints what whisper heard, to compare with the script.
Usage: HF_HUB_DISABLE_XET=1 NLTK_ALLOW_PROXIED_URLOPEN=1 .venv-whisperx/bin/python scripts/align_hindi.py <audio.mp3> <script.md> <out.json>
The script is the first ``` block of the .md file; [tags] are ignored."""
import json, re, sys
import whisperx
audio, script, out = sys.argv[1:4]
au = whisperx.load_audio(audio); dur = len(au) / 16000
heard = whisperx.load_model("medium", "cpu", compute_type="int8", language="hi").transcribe(au, batch_size=4)
print("HEARD:", " ".join(s["text"] for s in heard["segments"]))
text = re.sub(r"\[\w+\]\s*", "", open(script).read().split("```")[1])
model, meta = whisperx.load_align_model(language_code="hi", device="cpu")
res = whisperx.align([{"start": 0, "end": dur, "text": " ".join(text.split())}], model, meta, au, "cpu")
words = [w for s in res["segments"] for w in s["words"]]
json.dump({"duration": dur, "words": [{k: w.get(k) for k in ("word", "start", "end", "score")} for w in words]}, open(out, "w"), ensure_ascii=False, indent=0)
print(" ".join(f"{w['word']}@{w.get('start', '?')}" for w in words))
