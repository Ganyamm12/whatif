import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/fonts';
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import data from './aligned.json';

await loadFont({family: 'PressStart', url: staticFile('fonts/press-start-2p-latin-400-normal.woff2')});

// ───────────────────────── Word timing ─────────────────────────
type Word = {word: string; start: number; end: number; sent: number};
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9']/g, '');

/** Word-timing lookups for one voiceover (`<voiceover>.aligned.json`). */
export const makeWords = (aligned: {words: unknown; duration: number}) => {
  const WORDS = aligned.words as Word[];
  const find = (phrase: string, after: number) => {
    const parts = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i < WORDS.length; i++) {
      if (WORDS[i].start < after - 0.05) continue;
      if (parts.every((p, k) => WORDS[i + k] && norm(WORDS[i + k].word) === p)) return i;
    }
    throw new Error(`Word "${phrase}" not found after ${after}s`);
  };
  return {
    duration: aligned.duration,
    /** Start time (s) of the first occurrence of `phrase` at or after `after` seconds. */
    at: (phrase: string, after = 0) => WORDS[find(phrase, after)].start,
    /** End time (s) of the last word of `phrase`. */
    endOf: (phrase: string, after = 0) => {
      const i = find(phrase, after);
      return WORDS[i + phrase.split(/\s+/).filter((p) => norm(p)).length - 1].end;
    },
  };
};

// Video 1 ("Bank Balance") timings.
const BANK = makeWords(data);
export const DURATION = BANK.duration;
export const at = BANK.at;
export const endOf = BANK.endOf;

// ───────────────────────── Scene + time ─────────────────────────
const SceneCtx = createContext({start: 0});

/** A scene on the main timeline. Children use useT() (absolute seconds) and <Sfx at={absolute seconds}>. */
export const Scene: React.FC<{name: string; start: number; end: number; children: React.ReactNode}> = ({name, start, end, children}) => {
  const {fps} = useVideoConfig();
  const from = Math.round(start * fps);
  return (
    <Sequence name={name} from={from} durationInFrames={Math.round(end * fps) - from}>
      <SceneCtx.Provider value={{start: from / fps}}>
        <AbsoluteFill style={{backgroundColor: P.outline}}>{children}</AbsoluteFill>
      </SceneCtx.Provider>
    </Sequence>
  );
};

/** Absolute time in seconds, stepped to 10 fps (the channel's animation rate). */
export const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {start} = useContext(SceneCtx);
  const abs = frame + Math.round(start * fps);
  return (Math.floor(abs / 3) * 3) / fps;
};
/** Step counter (10 per second) for flicker / idle loops. */
export const stepOf = (t: number) => Math.round(t * 10);

export const Sfx: React.FC<{at: number; s: string; v?: number; r?: number}> = ({at: time, s, v = 0.5, r = 1}) => {
  const {fps} = useVideoConfig();
  const {start} = useContext(SceneCtx);
  const from = Math.max(0, Math.round((time - start) * fps));
  const file = s.includes('.') ? s : `${s}.mp3`;
  // Global SFX trim keeps the mix under -1.5 dB peak with the voice on top; a few hot files get extra trim.
  const gain = ({'error-buzz': 0.55, 'door-close-4': 0.6, 'card-place-1': 0.6} as Record<string, number>)[s] ?? 1;
  return <Audio name={`sfx ${s}`} src={staticFile(`sfx/${file}`)} from={from} volume={v * 0.75 * gain} playbackRate={r} />;
};

/** Counter ticks: `n` click sounds spread from t0 to t1 with rising pitch. */
export const Ticks: React.FC<{t0: number; t1: number; n?: number; v?: number}> = ({t0, t1, n = 8, v = 0.28}) => (
  <>
    {Array.from({length: n}).map((_, i) => (
      <Sfx key={i} at={t0 + ((t1 - t0) * i) / Math.max(1, n - 1)} s="click-8bit" v={v} r={1 + i * 0.04} />
    ))}
  </>
);

export const Room: React.FC<{file?: string; v?: number}> = ({file = 'cafe-room.wav', v = 0.12}) => (
  <Audio name="room tone" src={staticFile(`sfx/${file}`)} loop volume={v} />
);

// ───────────────────────── Palette ─────────────────────────
export const P = {
  outline: '#2B1B2E',
  wall: '#C77D52',
  stripe: '#B86E47',
  wainscot: '#7E4A34',
  trim: '#E3B07A',
  tileA: '#3B2B3F',
  tileB: '#54405A',
  sky: '#8FD3E8',
  night: '#1E1636',
  board: '#2E3B32',
  chalk: '#E9F1DA',
  counterTop: '#E08A5C',
  counter: '#9B4A32',
  metal: '#B8C2C8',
  metalDark: '#59636A',
  skin: '#F2B58A',
  cheek: '#E8826E',
  gold: '#F5C542',
  goldDark: '#C98E1E',
  white: '#F4EBD9',
  pants: '#3A3548',
  green: '#3FA36B',
  greenDark: '#2B7A50',
  blue: '#3D5A9E',
  blueDark: '#2A3F73',
  apron: '#E8E1CF',
  red: '#D9493E',
  redDark: '#9E2B25',
  redText: '#FF9A8A',
  purple: '#7A4FA0',
  purpleDark: '#5A3778',
  orange: '#E07B39',
  orangeDark: '#B35A22',
  grey: '#8C929B',
  greyDark: '#5B626B',
  ice: '#9FE3F0',
  pink: '#E0607E',
  pinkDark: '#A83D58',
  teal: '#4FB3A9',
  tealDark: '#357F78',
  suit: '#2E2E3A',
  plum: '#3A2440',
};

// ───────────────────────── Primitives ─────────────────────────
export const R: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o}) => (
  <rect x={Math.round(x)} y={Math.round(y)} width={Math.round(w)} height={Math.round(h)} fill={c} opacity={o} />
);

export const Txt: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({
  x,
  y,
  s = 8,
  c = P.white,
  a = 'start',
  children,
}) => (
  <text x={Math.round(x)} y={Math.round(y)} fontFamily="PressStart" fontSize={s} fill={c} textAnchor={a}>
    {children}
  </text>
);

/** The pixel stage: 320×180 grid, camera = viewBox. */
export const Stage: React.FC<{vb?: [number, number, number, number]; children: React.ReactNode}> = ({vb = [0, 0, 320, 180], children}) => (
  <svg width={1920} height={1080} viewBox={vb.join(' ')} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

/** Pick the camera for time t from a list of [fromSeconds, viewBox]. */
export const cam = (t: number, shots: [number, [number, number, number, number]][]) => {
  let vb = shots[0][1];
  for (const [from, v] of shots) if (t >= from) vb = v;
  return vb;
};

export const Scanlines: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 2px, transparent 2px, transparent 6px)',
      boxShadow: 'inset 0 0 220px rgba(20,8,24,0.55)',
      pointerEvents: 'none',
    }}
  />
);

// ───────────────────────── Characters ─────────────────────────
export type Eye = 'sleepy' | 'open' | 'wide' | 'closed' | 'none';
export type Mouth = 'flat' | 'smile' | 'open' | 'frown' | 'none';

export type Look = {top: string; shade: string; hair: string; pants?: string; long?: boolean; tie?: string; hairStyle?: 'short' | 'long' | 'bald' | 'cap'};

export const LOOKS: Record<string, Look> = {
  you: {top: P.green, shade: P.greenDark, hair: '#4A2C2A'},
  theo: {top: P.orange, shade: P.orangeDark, hair: P.outline, hairStyle: 'cap'},
  hollis: {top: P.grey, shade: P.greyDark, hair: '#ECECEC', pants: P.greyDark},
  barista: {top: P.apron, shade: '#C9BFA8', hair: '#6B3B2A', hairStyle: 'long'},
  man: {top: P.blue, shade: P.blueDark, hair: P.outline},
  woman: {top: P.purple, shade: P.purpleDark, hair: '#C9752E', long: true, hairStyle: 'long'},
  benchGuy: {top: P.red, shade: P.redDark, hair: '#3B2A20', hairStyle: 'cap'},
  sales: {top: P.suit, shade: '#1C1C26', hair: '#3B2A20', tie: P.red},
  shiny: {top: '#C9C9D6', shade: '#9A9AAE', hair: '#E3B07A', tie: P.gold},
  boots: {top: '#8A6D3B', shade: '#6A5230', hair: '#5B4636'},
  couple1: {top: P.pink, shade: P.pinkDark, hair: '#2B1B2E'},
  couple2: {top: P.pink, shade: P.pinkDark, hair: '#C9752E', hairStyle: 'long'},
  painter: {top: P.white, shade: '#CFC6B4', hair: '#7A5A3A'},
  waiter: {top: P.white, shade: P.suit, hair: P.outline},
  nurse: {top: P.teal, shade: P.tealDark, hair: '#6B3B2A', pants: P.teal, hairStyle: 'long'},
  exec: {top: P.blueDark, shade: '#1E2C55', hair: '#9A9AAE', tie: P.gold},
  date: {top: P.pink, shade: P.pinkDark, hair: P.outline, long: true, hairStyle: 'long'},
  read: {top: '#7C8C6E', shade: '#5E6B54', hair: '#BDBDBD', hairStyle: 'cap'},
  stranger1: {top: '#5E8C3A', shade: '#45682A', hair: '#2B1B2E'},
  stranger2: {top: '#B05FA0', shade: '#844678', hair: '#E3B07A', hairStyle: 'long'},
  stranger3: {top: '#3A8CB0', shade: '#2A6A86', hair: '#6B3B2A'},
  stranger4: {top: '#C9A03A', shade: '#9A7A2A', hair: '#2B1B2E', hairStyle: 'cap'},
};

/** Chibi side-view sprite facing right, origin at feet centre. ~32 px tall. */
export const Sprite: React.FC<{x: number; y: number; look: Look; flip?: boolean; eye?: Eye; mouth?: Mouth; arm?: 'down' | 'up' | 'out' | 'phone'; squash?: number}> = ({
  x,
  y,
  look,
  flip,
  eye = 'open',
  mouth = 'flat',
  arm = 'down',
  squash = 0,
}) => {
  const {top, shade, hair, pants = P.pants, long, tie, hairStyle = 'short'} = look;
  const s = squash; // px the head/body sink (for nods, slumps)
  return (
    <g transform={`translate(${Math.round(x)} ${Math.round(y)}) scale(${flip ? -1 : 1} 1)`}>
      <R x={-6} y={-7} w={5} h={7} c={P.outline} />
      <R x={1} y={-7} w={5} h={7} c={P.outline} />
      <R x={-5} y={-7} w={3} h={5} c={pants} />
      <R x={2} y={-7} w={3} h={5} c={pants} />
      <g transform={`translate(0 ${s})`}>
        <R x={-7} y={-20} w={14} h={long ? 18 : 14} c={P.outline} />
        <R x={-6} y={-19} w={12} h={long ? 16 : 12} c={top} />
        <R x={-6} y={long ? -5 : -9} w={12} h={2} c={shade} />
        {tie ? <R x={0} y={-19} w={2} h={8} c={tie} /> : null}
        {arm === 'down' ? <R x={2} y={-17} w={3} h={8} c={shade} /> : null}
        {arm === 'up' ? <R x={3} y={-27} w={3} h={10} c={shade} /> : null}
        {arm === 'out' ? <R x={4} y={-16} w={8} h={3} c={shade} /> : null}
        {arm === 'phone' ? (
          <>
            <R x={3} y={-25} w={3} h={9} c={shade} />
            <R x={4} y={-28} w={3} h={5} c={P.outline} />
          </>
        ) : null}
        <R x={-6} y={-32} w={12} h={13} c={P.outline} />
        <R x={-5} y={-31} w={10} h={11} c={P.skin} />
        <R x={5} y={-26} w={2} h={2} c={P.skin} />
        {hairStyle !== 'bald' ? <R x={-5} y={-31} w={10} h={3} c={hair} /> : null}
        {hairStyle === 'short' || hairStyle === 'cap' ? <R x={-5} y={-28} w={3} h={5} c={hair} /> : null}
        {hairStyle === 'long' ? <R x={-6} y={-30} w={4} h={11} c={hair} /> : null}
        {hairStyle === 'cap' ? (
          <>
            <R x={-6} y={-33} w={12} h={4} c={top} />
            <R x={4} y={-30} w={4} h={1} c={shade} />
          </>
        ) : null}
        <R x={0} y={-23} w={2} h={1} c={P.cheek} />
        {eye === 'sleepy' || eye === 'closed' ? <R x={1} y={-26} w={3} h={1} c={P.outline} /> : null}
        {eye === 'open' ? <R x={2} y={-27} w={2} h={2} c={P.outline} /> : null}
        {eye === 'wide' ? (
          <>
            <R x={1} y={-28} w={3} h={3} c={P.outline} />
            <R x={1} y={-28} w={1} h={1} c={P.white} />
          </>
        ) : null}
        {mouth === 'smile' ? <R x={2} y={-22} w={3} h={1} c={P.outline} /> : null}
        {mouth === 'flat' ? <R x={3} y={-22} w={2} h={1} c={P.outline} /> : null}
        {mouth === 'open' ? <R x={3} y={-23} w={2} h={2} c={P.outline} /> : null}
        {mouth === 'frown' ? (
          <>
            <R x={2} y={-21} w={1} h={1} c={P.outline} />
            <R x={3} y={-22} w={2} h={1} c={P.outline} />
          </>
        ) : null}
      </g>
    </g>
  );
};

// ───────────────────────── UI ─────────────────────────
export const Coin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x + 1} y={y} w={4} h={6} c={P.goldDark} />
    <R x={x} y={y + 1} w={6} h={4} c={P.goldDark} />
    <R x={x + 1} y={y + 1} w={4} h={4} c={P.gold} />
    <R x={x + 2} y={y + 2} w={1} h={2} c={P.white} />
  </g>
);

export const Heart: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = P.red}) => (
  <g>
    <R x={x} y={y + 1} w={2} h={2} c={c} />
    <R x={x + 3} y={y + 1} w={2} h={2} c={c} />
    <R x={x} y={y + 2} w={5} h={2} c={c} />
    <R x={x + 1} y={y + 4} w={3} h={1} c={c} />
    <R x={x + 2} y={y + 5} w={1} h={1} c={c} />
  </g>
);

/** Gold (or red, when `neg`) item box centred on cx with its top at y. Text is 7px PressStart. */
export const ItemBox: React.FC<{cx: number; y: number; text: string; neg?: boolean; icon?: 'coin' | 'heart' | 'none'; frozen?: boolean; shake?: number}> = ({
  cx,
  y,
  text,
  neg,
  icon = 'coin',
  frozen,
  shake = 0,
}) => {
  const w = Math.max(24, text.length * 7 + (icon === 'none' ? 8 : 17));
  const x = Math.round(cx - w / 2) + shake;
  const border = frozen ? P.ice : neg ? P.red : P.gold;
  const borderDark = frozen ? '#5FA9BA' : neg ? P.redDark : P.goldDark;
  return (
    <g>
      <R x={x} y={y} w={w} h={16} c={borderDark} />
      <R x={x + 1} y={y + 1} w={w - 2} h={14} c={border} />
      <R x={x + 2} y={y + 2} w={w - 4} h={12} c={P.outline} />
      {icon === 'coin' ? <Coin x={x + 4} y={y + 5} /> : null}
      {icon === 'heart' ? <Heart x={x + 4} y={y + 5} /> : null}
      <Txt x={x + (icon === 'none' ? 4 : 13)} y={y + 12} s={7} c={neg ? P.redText : P.white}>
        {text}
      </Txt>
    </g>
  );
};

/** White speech box with a tail pointing down to (tx, bottom). */
export const Speech: React.FC<{cx: number; y: number; text: string; tx?: number; s?: number; dark?: boolean}> = ({cx, y, text, tx, s = 6, dark}) => {
  const w = text.length * s + 8;
  const x = Math.round(cx - w / 2);
  const h = s + 8;
  const bg = dark ? P.outline : P.white;
  const fg = dark ? P.white : P.outline;
  const tail = Math.round(tx ?? cx);
  return (
    <g>
      <R x={x - 1} y={y - 1} w={w + 2} h={h + 2} c={P.outline} />
      <R x={x} y={y} w={w} h={h} c={bg} />
      <R x={tail - 2} y={y + h} w={4} h={2} c={bg} />
      <R x={tail - 1} y={y + h + 2} w={2} h={2} c={bg} />
      <Txt x={x + 4} y={y + s + 4} s={s} c={fg}>
        {text}
      </Txt>
    </g>
  );
};

/** Small emote bubble ("!", "?", "...", "z"). */
export const Emote: React.FC<{x: number; y: number; ch: string}> = ({x, y, ch}) => {
  const w = ch.length * 6 + 6;
  return (
    <g>
      <R x={x - 1} y={y - 1} w={w + 2} h={12} c={P.outline} />
      <R x={x} y={y} w={w} h={10} c={P.white} />
      <Txt x={x + 3} y={y + 8} s={6} c={P.outline}>
        {ch}
      </Txt>
    </g>
  );
};

/** UI label plate (dark with gold rim) – for short words ≤ 3. */
export const Plate: React.FC<{cx: number; y: number; text: string; s?: number; c?: string; rim?: string}> = ({cx, y, text, s = 8, c = P.white, rim = P.gold}) => {
  const w = text.length * s + 10;
  const x = Math.round(cx - w / 2);
  return (
    <g>
      <R x={x} y={y} w={w} h={s + 10} c={rim} />
      <R x={x + 1} y={y + 1} w={w - 2} h={s + 8} c={P.outline} />
      <Txt x={x + 5} y={y + s + 5} s={s} c={c}>
        {text}
      </Txt>
    </g>
  );
};

export const Sparkles: React.FC<{cx: number; cy: number; t: number; r?: number}> = ({cx, cy, t, r = 22}) => {
  const st = stepOf(t);
  const pts = [
    [-r, -4],
    [r, 2],
    [r - 8, -10],
    [-r + 6, 10],
  ];
  return (
    <g>
      {pts.map(([dx, dy], i) =>
        (st + i) % 4 < 2 ? (
          <g key={i}>
            <R x={cx + dx} y={cy + dy - 2} w={1} h={5} c={P.white} />
            <R x={cx + dx - 2} y={cy + dy} w={5} h={1} c={P.white} />
          </g>
        ) : null,
      )}
    </g>
  );
};

/** Dotted tether from (x, y1) down to y2, revealed from the top over 0.4 s from `from`. */
export const Tether: React.FC<{x: number; y1: number; y2: number; t: number; from: number}> = ({x, y1, y2, t, from}) => {
  if (t < from) return null;
  const n = Math.floor(((y2 - y1) / 4) * Math.min(1, (t - from) / 0.4));
  return (
    <g>
      {Array.from({length: n}).map((_, i) => (
        <R key={i} x={x} y={y1 + i * 4} w={1} h={2} c={P.gold} />
      ))}
    </g>
  );
};

/** Pixel eyelids (screen space): close over 0.3 s from `at`, hold, open. */
export const Lids: React.FC<{t: number; at: number; hold?: number}> = ({t, at: a, hold = 0.15}) => {
  const bl = t - a;
  const rows = bl < 0 ? 0 : bl < 0.3 ? Math.ceil((bl / 0.3) * 4) : bl < 0.3 + hold ? 4 : bl < 0.6 + hold ? 4 - Math.ceil(((bl - 0.3 - hold) / 0.3) * 4) : 0;
  if (rows <= 0) return null;
  return (
    <Stage>
      <R x={0} y={0} w={320} h={rows * 23} c={P.outline} />
      <R x={0} y={180 - rows * 23} w={320} h={rows * 23} c={P.outline} />
    </Stage>
  );
};

/** Pixel "dark UI" backdrop for infographic scenes, with a slow scrolling dot grid. */
export const UIBack: React.FC<{t: number; c?: string}> = ({t, c = P.plum}) => {
  const off = stepOf(t) % 8;
  return (
    <g>
      <R x={-200} y={-200} w={720} h={580} c={c} />
      {Array.from({length: 24 * 14}).map((_, i) => (
        <R key={i} x={(i % 24) * 16 - 16 + off * 2} y={Math.floor(i / 24) * 16 - 16 + off * 2} w={1} h={1} c="#5A3A62" />
      ))}
      <R x={4} y={4} w={312} h={1} c={P.goldDark} />
      <R x={4} y={175} w={312} h={1} c={P.goldDark} />
      <R x={4} y={4} w={1} h={172} c={P.goldDark} />
      <R x={315} y={4} w={1} h={172} c={P.goldDark} />
    </g>
  );
};

// ───────────────────────── Numbers ─────────────────────────
/** Stepped count from a to b between t0 and t1 (ease-out). */
export const count = (t: number, t0: number, t1: number, a: number, b: number) => {
  if (t <= t0) return a;
  if (t >= t1) return b;
  const p = (t - t0) / (t1 - t0);
  return a + (b - a) * (1 - Math.pow(1 - p, 3));
};
export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
export const millions = (n: number) => `$${n.toFixed(1)}M`;

/** Rise helper: integer pixel y that eases from y0 to y1 over `dur` s after `from`. */
export const rise = (t: number, from: number, y0: number, y1: number, dur = 0.6) => {
  const p = Math.min(1, Math.max(0, (t - from) / dur));
  return Math.round(y0 + (y1 - y0) * (1 - Math.pow(1 - p, 2)));
};
/** 1px idle bob. */
export const bob = (t: number, phase = 0) => ((stepOf(t) + phase) % 8 < 4 ? 0 : 1);
/** Short hop (px) after an event. */
export const hop = (t: number, a: number, h = 3) => (t >= a && t < a + 0.2 ? -h : t >= a + 0.2 && t < a + 0.3 ? -1 : 0);
