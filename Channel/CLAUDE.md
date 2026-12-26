# YouTube video workspace

- Remotion project lives at the repo root (`src/`, `public/`). Official Remotion skills are in `.claude/skills/` — load `remotion-best-practices` before writing compositions, `remotion-captions` for word-timed captions.
- Voiceovers go in `voiceovers/`. Transcribe with word timestamps:
  `.venv-whisperx/bin/python scripts/transcribe.py voiceovers/<file>.wav` → writes `<file>.words.json` (`words[]` with `start`/`end` in seconds). Use `--model medium` or `large-v3` for better accuracy (slower on CPU).
- Channel voice: ElevenLabs "Ethan – Energetic YouTube Narrator", model v4 (chosen by the channel owner for Frankenstein, 2026-12-24). v4 acts out `[tags]` and does not support `<break>`.
- New recording: level it, `transcribe.py`, `align_script.py`, then `scripts/lift_quiet.py` (whispers) and `scripts/add_pauses.py` (room after big lines). Check that every pause falls in real silence.
- whisperX runs in its own Python 3.12 venv: `.venv-whisperx` (never install it into the Node project).
- Studio: `npm run dev` (port 3000). Render: `npx remotion render`.
- Finished a video or Short? Send everything in one zip without being asked (channel owner, 2026-12-26): `1-video.mp4`, `2-thumbnail.jpg`, `3-upload-details.txt` (title, description, tags, settings). Keep it under the 400 MiB send limit.
- Writing a script? Follow `Channel/script-rules.md` (hook, structure/timing, sentence style, twist placement, endings).

## Channel look: "Pixel Quest HD" (use for new videos, starting with Frankenstein)

Approved by the channel owner on 2026-12-22 from `Channel/frankenstein/art-sample.mp4`. Reference code: `src/frank/`. Where this section and the older "Pixel Quest" section disagree, this one wins.

**Art**
- All art is drawn in code as vector scenes in a 640×360 `viewBox` at 1920×1080. No ChatGPT or other generated images.
- Characters are jointed rigs (`src/frank/people.tsx`): outline `INK` `#170d26`, base, shade and a rim of light from the scene's main light source. Faces change through blink, wide, brow, mouth and look.
- "You" always has the green hoodie and spiky brown hair. Sam has glasses, a blue shirt, a lanyard and a coffee mug.
- Rooms use real 3D projection (`proj` in `FrankSample.tsx`), so a moving camera gives parallax. Backgrounds always have life in them (blinking lights, dust, steam, weather).
- Gradients, glows, soft blur and flicker are allowed. Each place gets its own light colour (lab: purple and cyan).

**Quality (from the video after Frankenstein; the channel owner asked for better quality on 2026-12-24)**
- No pixel pass. It cut every frame to 640×360 and 72 colours, which looked rough. Render the vector art straight from Remotion in 4K at 60 fps with `scripts/render_4k.py` (resumable pieces; composition `Frank60` shows how: same shots, `fps={60}`, time from `useVideoConfig().fps`).
- Compare `Channel/frankenstein/quality-compare.png` (left: old, right: new). Before a full render, look at one frame at full size for soft, jagged or empty areas.

**Shorts (channel owner, 2026-12-26)**
- Look approved by the channel owner from `Channel/shorts/new/full-screen-sample.png`. The scene fills the whole 9:16 screen. Never a small picture between empty title panels at the top and bottom, as in the old Shorts (`ShortBank.mp4` and others).
- Draw each scene tall on a 360×640 stage (`Tall` in `src/shorts/kit.tsx`). On-screen words sit on top of the art, only while they matter. Keep faces and words out of the bottom fifth and the right edge, where YouTube puts its buttons.
- One complete story of 35–50 s that loops, vertical 4K (2160×3840, asked for by the channel owner), 60 fps, no pixel pass. Render with `scripts/render_4k.py`; check stills with `scripts/short_sheet.sh`. Reference: `src/shorts/text.tsx`. See `Channel/research-shorts-2026-12.md`.

**Pixel pass (Frankenstein only, no longer used)**
- Render with Remotion, then run `.venv-whisperx/bin/python scripts/pixelate.py raw.mp4 out.mp4 <cut times in seconds>`. It puts everything on one 640×360 grid with a limited palette per shot. Always give it the cut times.
- Text is PressStart at multiples of 8 units in a shot with no zoom.

**How a full video is built** (reference: `src/frank/`)
- `shots.tsx` holds every shot and the `ROWS` table: `[spoken phrase, shot, sound effects]`. A row with `[zoom, x, y]` instead of a shot is a closer cut of the shot above it.
- `kit.tsx` holds places and props, and `people.tsx` holds the characters (`Person`, `Head`, `HEADS`, `OUTFITS`).
- Word times come from `src/frank/aligned.json`. Before the voiceover exists, make an estimate with `scripts/estimate_timing.py`. When it is recorded, replace the file with the `align_script.py` output and every shot re-times itself.
- Check stills: `scripts/frank_sheet.sh all 0.7 <dir>` (one frame per shot; it also builds `/tmp/frank-bundle`).
- Render: `.venv-whisperx/bin/python scripts/render_hd.py Frank <out.mp4> <workdir>`. It includes the pixel pass and the cut times. `--redo 3,17` renders only those shots again.

**Motion**
- Smooth at 30 fps with eased movement. Slow camera push-ins and pans are allowed. Cuts between shots stay hard cuts on narration beats.
- Characters walk with a leg cycle and always breathe and blink. Nobody slides.

**Still the same as before:** pacing, short on-screen text in gold item boxes, no subtitles, all sound-effect rules, audio peak below -1.5 dB, and a contact-sheet check before showing the result.

## Older look: "Pixel Quest" (videos before Frankenstein)

Reference implementation: `src/style-tests/PixelQuest.tsx`. Reuse its `Sprite`, `R`, `Coin` and item-box code.

**Canvas**
- 1920×1080, 30 fps. Draw on a 320×180 pixel grid (SVG `viewBox`, scaled 6×) with `shapeRendering="crispEdges"`.
- Integer coordinates only. No gradients, blur, rotation or anti-aliased shapes.
- The camera is the `viewBox`. Use only integer zooms: 320×180 (wide), 160×90 (medium) or 80×45 (close-up).
- Finish every frame with faint CRT scanlines plus a dark vignette.

**Characters**
- Chibi side-view sprites about 32 px tall: a 10×11 head on a 12×12 body with short legs.
- Every part has a 1 px `#2B1B2E` outline, and there is one shade colour per outfit.
- Faces are just a 2×2 eye, a 1 px mouth, a cheek pixel and a nose bump. Expressions come from the eye: sleepy (1 px line), open (2×2), wide (3×3 with a white highlight).
- Characters face right by default; turning means flipping the sprite.
- "You" always wears the green hoodie (`#3FA36B`/`#2B7A50`). Other characters get their own outfit colour from the palette.
- No black blank-faced heads, no realistic proportions.

**Palette (only these)**
- Outline/dark: `#2B1B2E`
- Wall: `#C77D52` / `#B86E47`, trim `#E3B07A`, wood `#7E4A34` / `#9B4A32`
- Floor tiles: `#3B2B3F` / `#54405A`
- Skin: `#F2B58A`, cheek `#E8826E`
- Gold: `#F5C542` / `#C98E1E`
- Cream/white: `#F4EBD9`
- Sky: `#8FD3E8`
- Outfits: green `#3FA36B`, blue `#3D5A9E`, apron `#E8E1CF`, pants `#3A3548`
- New colours only when a scene needs them (e.g. night, danger red `#D9493E`). Keep them flat and outline them.

**Text**
- Font: `PressStart` (Press Start 2P) only, at 6, 7 or 8 grid px.
- On-screen text lives inside game UI: gold-bordered dark item boxes (as for the "$4,212" box), signs, menus or emotes ("z", "!", "?").
- Numbers count up in boxes like a gold counter.
- Story text in the scene stays short (≤ 3 words) and only for key story beats.

**Subtitles**
- No subtitles in the video (removed at the channel owner's request). `src/video/Subtitles.tsx` and `scripts/make_captions.py` are kept in case they are wanted again.

**Motion**
- Everything is stepped at 10 fps: `step = Math.floor(frame / 3)`.
- Allowed moves:
  - 1–2 px hops for reactions;
  - 1 px idle bob on floating UI;
  - flicker or blink by toggling on alternate steps;
  - rising pixel particles (steam, sparkles shaped like crosses);
  - stepped wipes (a blink is pixel bars closing in 4 steps).
- No smooth tweening, easing curves or motion blur.
- Cuts are hard cuts on narration beats, never crossfades.

**Pacing**
- Every visual change lands on a word from `<voiceover>.words.json`: cut, pop or count on the spoken word.
- A new shot or camera zoom every 2–4 s, and nothing static for more than 4 s.
- Go wide to set a place, medium for characters, and close-up for numbers and reveals.
- WhisperX mis-times spoken numbers. Check those moments against pauses in the audio (`ffmpeg silencedetect`) before timing to them.

**Sound effects**
- Only CC0 Kenney sounds from soundcn (put them in `public/sfx/` and log each in `CREDITS.txt`) or sounds generated in `scripts/make_sfx.py`. Never use the Blizzard set.
- No voice clips in the effects: skip soundcn's `voice`, `voiceover` and `jingles` categories, and `arcade-mode` (it is a spoken "ARCADE MODE" voice despite its description). Listen to or transcribe any new effect before using it.
- Standard mapping:

  | On screen | Sound | Volume |
  |---|---|---|
  | Cut or zoom | `click-8bit` | 0.5 |
  | Hop or turn | `jump-8bit` | 0.5 |
  | Something floats up or appears | `high-up` | 0.3 |
  | Mystery or "?" | `pep-sound-3` | 0.5 |
  | Counter ticks | `click-8bit` at about 0.1 s apart, pitch rising | 0.3 |
  | Money or reward lands | `coin-collect` | 0.5 |
  | Blink or glitch | `glitch-004` | 0.6 |
  | Sci-fi or teleport | `phase-jump-2` | 0.35 |

- No room tone or ambience beds (no `cafe-room.wav`, no `computer-noise`). Between words the track should be silent except for effects.
- One sound per on-screen event. The voice always stays on top.
- After rendering, check that the audio peak is below -1.5 dB, and lower the sound effects if it isn't.

**Rendering**
- Render with `npx remotion render <Comp> renders/<name>.mp4`. `remotion.config.ts` already points to the sandbox's preinstalled Chrome.
- Before showing the result, check a contact sheet of frames.
