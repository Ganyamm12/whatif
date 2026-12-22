import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/fonts';
import {staticFile, useVideoConfig} from 'remotion';

// Fonts (OFL / Apache licensed, from @fontsource) copied into public/fonts.
await Promise.all([
  loadFont({family: 'PressStart', url: staticFile('fonts/press-start-2p-latin-400-normal.woff2')}),
  loadFont({family: 'ArchivoBlack', url: staticFile('fonts/archivo-black-latin-400-normal.woff2')}),
  loadFont({family: 'Marker', url: staticFile('fonts/permanent-marker-latin-400-normal.woff2')}),
]);

/**
 * Beat times (seconds) in voiceover.mp3, taken from whisperX word timings (0–9 s)
 * and measured pauses in the audio (9–15 s, where whisperX mis-aligned the spoken numbers).
 */
export const B = {
  coffee: 1.19,
  asleep: 1.91,
  turn: 4.19, // "turns around"
  turnEnd: 4.93,
  shot2: 4.13,
  float: 5.63, // "Floating above his head"
  priceTag: 7.29, // "price tag"
  number: 8.33, // "is a number"
  four: 9.59, // "Four thousand,"
  twoHundred: 10.63, // "two hundred and twelve"
  twelve: 11.33,
  dollars: 11.8,
  numEnd: 12.37,
  blink: 12.95, // "You blink."
  still: 14.05, // "It's still there."
  end: 15,
} as const;

export const CLIP_SECONDS = 15;

export const sfx = (file: string) => staticFile(`sfx/${file}`);

/** The amount shown on the tag at time t (seconds), following the narration. */
export const amountAt = (t: number): number | null => {
  if (t < B.four) return null;
  if (t < B.twoHundred) return 4000;
  const p = Math.min(1, (t - B.twoHundred) / (B.dollars - B.twoHundred));
  const eased = 1 - Math.pow(1 - p, 3);
  return 4000 + Math.round(212 * eased);
};

export const formatAmount = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Voiceover (first 15 s) plus a quiet café room tone under it. */
export const VoiceAndRoom: React.FC<{roomVolume: number}> = ({roomVolume}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      <Audio name="Voiceover" src={staticFile('voiceover.mp3')} durationInFrames={CLIP_SECONDS * fps} />
      <Audio
        name="Café room tone"
        src={sfx('cafe-room.wav')}
        durationInFrames={CLIP_SECONDS * fps}
        volume={roomVolume}
      />
    </>
  );
};
