"""Transcribe a voiceover with whisperX and write word-level timestamps.

Usage: .venv-whisperx/bin/python scripts/transcribe.py voiceovers/my-vo.wav [--model small] [--language en]
Writes <audio>.words.json next to the audio: {"text", "segments", "words": [{word,start,end,score}]}
"""
import argparse, json, os, pathlib
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")  # this sandbox allows the classic HF download path
import torch, whisperx

p = argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("--model", default="small")
p.add_argument("--language", default="en")
a = p.parse_args()

device = "cuda" if torch.cuda.is_available() else "cpu"
compute = "float16" if device == "cuda" else "int8"
audio = whisperx.load_audio(a.audio)
model = whisperx.load_model(a.model, device, compute_type=compute, language=a.language)
result = model.transcribe(audio, batch_size=8)
align_model, meta = whisperx.load_align_model(language_code=a.language, device=device, model_name="facebook/wav2vec2-base-960h" if a.language == "en" else None)
result = whisperx.align(result["segments"], align_model, meta, audio, device)

words = [w for s in result["segments"] for w in s.get("words", [])]
out = {
    "text": " ".join(s["text"].strip() for s in result["segments"]),
    "segments": [{"start": s["start"], "end": s["end"], "text": s["text"].strip()} for s in result["segments"]],
    "words": words,
}
dest = pathlib.Path(a.audio).with_suffix(".words.json")
dest.write_text(json.dumps(out, indent=2))
print(f"Wrote {dest}")
for w in words:
    print(f"{w.get('start', float('nan')):6.2f} - {w.get('end', float('nan')):6.2f}  {w['word']}")
