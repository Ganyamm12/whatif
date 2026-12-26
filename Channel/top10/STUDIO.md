# Top 10 studio (Hindi Shorts)

A second series beside "What If Lab". Same drawing style and quality, different format. The general rules in `Channel/CLAUDE.md` still apply (4K, sound, delivery zip); where the two differ, this file wins for top 10 Shorts.

## Format
- Vertical 9:16 Short, about 60-80 s, countdown from 10 to 1.
- Hook in the first 4 s as a question, then "remember number 10" or another promise that pays off at the end.
- Each item: number, a short gap to guess, name, then the exact figure.
- A twist after number 1 that changes how the viewer sees the list. End with a question to comment on.
- Topics: Indian states, kings, richest, GDP, army, world records. Research: `Channel/research-top10-kings-gdp-2026-12.md`, `Channel/facts-indian-states-2026-12.md`, `Channel/research-quiz-shorts-2026-12.md`.

## Language and voice
- Spoken Hindi, simple everyday words, script in Devanagari with numbers written as words. Titles in Hindi using English letters.
- On-screen words, names and numbers in English. No subtitles.
- Voice: ElevenLabs "Srikant - Friendly, Helpful and Neutral", v4. The channel owner records it and sends the MP3.

## Look (same family as "Pixel Quest HD", but its own)
- Code-drawn vector scenes on the 360x640 `Tall` stage. The scene fills the screen.
- Raised 3D table map: blue and purple land, the current item rises in gold, finished ones stay bronze.
- A big host on the left suited to the topic (soldier, king, businessman), and a small crowd that shows the number (say what one figure stands for).
- A different landscape, sky colour and weather for each item. Large gold "#10", gold-edged dark name and number boxes, PressStart font.
- The camera flies from one item to the next. Ranking board, pause and rewind, crowd of real counted people, and confetti are ready to reuse.
- Reference: `src/shorts/army.tsx` (all scenes, `ITEMS`, `ROWS`, cover), `src/shorts/india.json` (map), registered in `src/shorts/index.tsx`. Script, plan and upload details: `Channel/shorts/new/*army-states*`.

## Facts
- Check every number before writing the script. Give the source and date, prefer official ones, and say what could not be confirmed. Leave out disputed facts.
- Put the data's date on screen. Neutral wording about religion, caste and states; nobody is shown as better.
- Map: `@svg-maps/india`, CC BY 4.0, Victor Cazanave. Credit it in every description. Full official outline of India; it predates 2019, so Jammu & Kashmir and Ladakh are one shape.
- No real regiment badges, no copied logos, no real person's likeness made to do or say things.

## Steps
1. Facts, then the Hindi script. 2. Owner sends the MP3. 3. Level it to about -15 LUFS, then `scripts/align_hindi.py`; compare what was heard with the script. 4. Scene plan and one sample picture; wait for the owner's OK. 5. Build, check with `scripts/short_sheet.sh`. 6. Render sound alone and measure it (peak below -1.5 dB; the army Short used voice 0.84 and effects 0.44). 7. `scripts/render_4k.py` in the background (about an hour); nothing else heavy at the same time. 8. Check for frozen and black frames, size, length and sound. 9. One zip: `1-video.mp4`, `2-thumbnail.jpg`, `3-upload-details.txt`.

## New files
Scripts, plans, covers and upload details go in `Channel/top10/<topic>/`; code goes in `src/shorts/<topic>.tsx`. Move shared parts out of `army.tsx` into `src/shorts/top10-kit.tsx` when the second top 10 Short is built.
