// Shared pieces for the Frankenstein scenes: timing, framing, light, UI and places.
import React, {createContext, useContext} from 'react';
import {Easing} from 'remotion';
import {Bokeh, Defs, Dust, ease, LED, Mug, proj, quad, Room3D, rnd, typed, type Cam} from './FrankSample';
import {Head, INK, LightCtx, Person} from './people';

/** What a shot gets: t = seconds in the video, u = seconds into the shot, d = shot length, w = time of a phrase spoken in or after this shot. */
export type S = {t: number; u: number; d: number; w: (phrase: string) => number};
export type Shot = React.FC<S>;

export const LIGHT: Record<string, [string, string]> = {
  cyan: ['#4fe8ff', '#a5fbff'], gold: ['#ffb347', '#ffe2a0'], red: ['#ff4a5a', '#ffa0a0'], white: ['#cfd8ff', '#ffffff'], green: ['#6dffa8', '#d8ffe6'], day: ['#ffcf96', '#fff3d8'], storm: ['#8fa8ff', '#dfe6ff'], dusk: ['#ff8a5a', '#ffd0a0'],
};
export const SKY: Record<string, string[]> = {night: ['#1b2a6b', '#6a4aa5', '#e07a9a'], dawn: ['#6a5ac0', '#ff9a9e', '#ffe0a0'], dusk: ['#5a3a8a', '#ff7a5a', '#ffc860'], storm: ['#1a2040', '#33456e', '#5f7a98'], day: ['#5ab0ee', '#a5dcf5', '#eaf8f0'], gold: ['#7a4a90', '#ffb060', '#fff0b0'], grey: ['#5a6480', '#8a94aa', '#b8bcc8']};
/** Closer cut of the same shot: [zoom, centre x, centre y]. Item boxes keep their size and place on screen. */
export const PunchCtx = createContext<[number, number, number]>([1, 320, 180]);
const punchT = ([z, x, y]: [number, number, number]) => {const m = (v: number, h: number) => Math.max(h / z, Math.min(2 * h - h / z, v)); return [320 - z * m(x, 320), 180 - z * m(y, 180)];};
type Mode = 'multiply' | 'screen' | 'soft-light' | 'overlay' | 'normal';
export const Fr: React.FC<{light?: string; sky?: string; grade?: [string, number, Mode?]; dark?: number; flash?: number; children: React.ReactNode}> = ({light = 'cyan', sky = 'night', grade, dark = 0, flash = 0, children}) => {const pc = useContext(PunchCtx); const [px, py] = punchT(pc); return (
  <LightCtx.Provider value={LIGHT[light][0]}>
    <svg width={1920} height={1080} viewBox="0 0 640 360" style={{position: 'absolute', inset: 0}}>
      <Defs key1={LIGHT[light][0]} key2={LIGHT[light][1]} sky={SKY[sky]} />
      <g style={{isolation: 'isolate'}}>
        <rect width={640} height={360} fill="#0d0820" />
        <g transform={`translate(${px} ${py}) scale(${pc[0]})`}>{children}</g>
        {grade && <rect width={640} height={360} fill={grade[0]} opacity={grade[1]} style={{mixBlendMode: grade[2] ?? 'multiply'}} />}
      </g>
      {dark > 0 && <rect width={640} height={360} fill="#05030f" opacity={dark} />}
      {flash > 0 && <rect width={640} height={360} fill="#eef2ff" opacity={flash * 0.55} />}
      <rect width={640} height={360} fill="url(#vig)" />
    </svg>
  </LightCtx.Provider>
);};
/** Slow camera move over the whole shot: zoom a→b around (cx, cy), with an optional pan. */
export const Push: React.FC<{s: S; a?: number; b?: number; cx?: number; cy?: number; px?: number; py?: number; children: React.ReactNode}> = ({s, a = 1, b = 1.1, cx = 320, cy = 180, px = 0, py = 0, children}) => {
  const k = ease(s.u, 0, s.d, 0, 1, Easing.inOut(Easing.sin));
  const z = a + (b - a) * k;
  return <g transform={`translate(${cx + px * (k - 0.5)} ${cy + py * (k - 0.5)}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};
/** Lightning: 1 → 0 double flash after each listed time. */
export const bolt = (u: number, at: number[]) => Math.max(0, ...at.map((a) => (u < a || u > a + 0.5 ? 0 : u < a + 0.08 ? 1 : u < a + 0.14 ? 0.2 : 0.8 * (1 - (u - a - 0.14) / 0.36))));
export const pop = (t: number, at: number) => (t < at ? 0 : ease(t, at, at + 0.3, 0.3, 1, Easing.out(Easing.back(2.2))));
/** Place something with its feet (178 units below its origin) at (x, y). */
export const At: React.FC<{x: number; y: number; s?: number; flip?: boolean; children: React.ReactNode}> = ({x, y, s = 1, flip, children}) => <g transform={`translate(${x} ${y - 178 * s}) scale(${flip ? -s : s} ${s})`}>{children}</g>;

/** Gold item box, centred on x. Text is PressStart 8 (or 16) so it lands exactly on the pixel grid. */
export const Box: React.FC<{t: number; at?: number; x: number; y: number; s?: 8 | 16; c?: string; neg?: boolean; children: string}> = ({t, at = -9, x, y, s = 8, c = '#fff3d6', neg, children}) => {
  const pc = useContext(PunchCtx);
  if (t < at) return null;
  const [px, py] = punchT(pc);
  const dy = Math.round(ease(t, at, at + 0.28, -9, 0, Easing.out(Easing.back(2.5))) + (Math.sin(t * 2.4) > 0 ? 0 : 1));
  const w = children.length * s + (s === 8 ? 20 : 32);
  const h = s === 8 ? 24 : 38;
  const X = Math.round(x - w / 2);
  const Y = Math.round(y) + dy;
  return (<g transform={`scale(${1 / pc[0]}) translate(${-px} ${-py})`}><rect x={X} y={Y + 2} width={w} height={h} fill="#0d0820" opacity={0.6} /><rect x={X} y={Y} width={w} height={h} fill={neg ? '#8e2434' : '#c98e1e'} /><rect x={X + 1} y={Y + 1} width={w - 2} height={h - 2} fill={neg ? '#ff5a6a' : '#f5c542'} /><rect x={X + 3} y={Y + 3} width={w - 6} height={h - 6} fill="#1d1232" /><text x={X + (s === 8 ? 10 : 16)} y={Y + (s === 8 ? 16 : 27)} fontFamily="PressStart" fontSize={s} fill={neg ? '#ffb3b3' : c}>{children}</text></g>);
};

/** Prometheus / Mary: a living flame of light. Origin = base centre, about 100 tall at s = 1. */
export const Flame: React.FC<{t: number; x: number; y: number; s?: number; tone?: 'cyan' | 'white' | 'gold' | 'red'; o?: number; calm?: number}> = ({t, x, y, s = 1, tone = 'cyan', o = 1, calm = 0}) => {
  const C = {cyan: ['#1477c9', '#2fd4f5', '#a8fbff', '#ffffff'], white: ['#6a78b8', '#b8c6f5', '#eef2ff', '#ffffff'], gold: ['#d9662a', '#ffb03a', '#ffe58a', '#fffbe6'], red: ['#8e1f3f', '#ff4a4a', '#ffa07a', '#ffe9d0']}[tone];
  const a = (1 - calm * 0.7) * 7;
  const f = (k: number, ph: number) => {
    const w1 = Math.sin(t * 5 + ph) * a * k;
    const w2 = Math.sin(t * 7.3 + ph * 2) * a * 0.8 * k;
    const h = 104 * k + Math.sin(t * 6 + ph) * 3;
    return `M0,0 C${-34 * k},0 ${-40 * k},${-30 * k} ${-28 * k + w2 * 0.4},${-52 * k} C${-24 * k},${-42 * k} ${-18 * k},${-40 * k} ${-16 * k},${-44 * k} C${-20 * k + w1},${-70 * k} ${-2 * k + w1},${-82 * k} ${w1 * 1.6},${-h} C${6 * k + w1},${-84 * k} ${24 * k + w2},${-72 * k} ${22 * k + w2 * 0.6},${-50 * k} C${26 * k},${-50 * k} ${29 * k},${-55 * k} ${29 * k},${-60 * k} C${42 * k},${-34 * k} ${34 * k},0 0,0Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <radialGradient id={`fl-${tone}`}><stop offset="0" stopColor={C[1]} stopOpacity={0.55} /><stop offset="0.5" stopColor={C[1]} stopOpacity={0.2} /><stop offset="1" stopColor={C[1]} stopOpacity={0} /></radialGradient><circle cy={-44} r={150} fill={`url(#fl-${tone})`} opacity={0.85 + 0.12 * Math.sin(t * 4)} />
      <path d={f(1, 0)} fill={C[0]} /><path d={f(0.8, 1.3)} fill={C[1]} /><path d={f(0.52, 2.2)} fill={C[2]} /><path d={f(0.26, 3)} fill={C[3]} />
      {Array.from({length: 9}).map((_, i) => {const k = (t * (0.35 + rnd(i) * 0.35) + rnd(i + 4)) % 1; return <rect key={i} x={(rnd(i + 9) - 0.5) * 74 + Math.sin(t * 2 + i) * 6} y={-30 - k * 116} width={2.6} height={2.6} fill={C[2]} opacity={(1 - k) * 0.95} />;})}
    </g>
  );
};

export const Rain: React.FC<{t: number; n?: number; o?: number; slant?: number; snow?: boolean}> = ({t, n = 110, o = 0.45, slant = 0.25, snow}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const v = snow ? 26 + rnd(i) * 30 : 420 + rnd(i) * 260;
    const y = (rnd(i + 40) * 400 + t * v) % 400 - 20;
    const x = (rnd(i + 90) * 760 - y * slant + (snow ? Math.sin(t + i) * 9 : 0)) - 10;
    return snow ? <circle key={i} cx={x} cy={y} r={0.9 + rnd(i + 2) * 1.2} fill="#eaf0ff" opacity={0.85} /> : <line key={i} x1={x} y1={y} x2={x - 14 * slant} y2={y + 13} stroke="#c9dcff" strokeWidth={0.9} opacity={o} />;
  })}</g>
);
const Cloud: React.FC<{x: number; y: number; s: number; c: string; c2: string}> = ({x, y, s, c, c2}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70,14 C-82,2 -66,-14 -48,-10 C-42,-30 -12,-34 -2,-18 C14,-32 42,-24 42,-8 C62,-14 80,2 68,14Z" fill={c} /><path d="M-70,14 C-60,4 -30,8 -6,4 C20,8 50,2 68,14Z" fill={c2} /></g>
);
export const Clouds: React.FC<{t: number; y?: number; dark?: boolean; n?: number}> = ({t, y = 46, dark = true, n = 9}) => (
  <g>{Array.from({length: n}).map((_, i) => <Cloud key={i} x={((rnd(i) * 860 + t * (5 + rnd(i + 3) * 7)) % 860) - 110} y={y + rnd(i + 7) * 44 - 20} s={0.9 + rnd(i + 5) * 0.9} c={dark ? (i % 2 ? '#3d4a72' : '#333d64') : '#f4f7ff'} c2={dark ? '#242b4c' : '#c3d4ee'} />)}</g>
);
export const Bolt: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (f > 0.05 ? <g transform={`translate(${x} ${y}) scale(${s})`} opacity={f}><path d="M0,0 L-14,44 L2,40 L-20,96 L-4,88 L-26,150" fill="none" stroke="#b8c8ff" strokeWidth={6} opacity={0.5} /><path d="M0,0 L-14,44 L2,40 L-20,96 L-4,88 L-26,150 M2,40 L22,70 L16,72 L34,100" fill="none" stroke="#fff" strokeWidth={2.2} /></g> : null);
const Tree: React.FC<{x: number; y: number; s: number; t: number; c?: string}> = ({x, y, s, t, c = '#1a2a38'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) skewX(${Math.sin(t * 2.2 + x) * 2.6 - 3})`}><path d="M-3,0 L3,0 L2,-20 L-2,-20Z" fill="#1d1628" /><path d="M0,-92 L10,-66 L5,-67 L17,-42 L9,-44 L22,-14 L-22,-14 L-9,-44 L-17,-42 L-5,-67 L-10,-66Z" fill={c} stroke={INK} strokeWidth={1.2} /><path d="M0,-88 L-8,-66 L-4,-67 L-14,-44 L-7,-45 L-17,-17 L-6,-17Z" fill="#fff" opacity={0.07} /></g>
);

/** Lake Geneva with the villa on its shore. */
export const Lake: React.FC<{t: number; f?: number; snow?: boolean}> = ({t, f = 0, snow}) => (
  <g>
    <rect x={-60} y={-60} width={760} height={300} fill="url(#sky)" />
    {snow && <g><circle cx={168} cy={74} r={34} fill="#fff" opacity={0.1} /><circle cx={168} cy={74} r={17} fill="#dfe3ee" opacity={0.75} /></g>}
    <path d="M-60,200 L20,118 L62,150 L128,82 L190,146 L240,112 L330,176 L410,120 L470,160 L560,98 L700,190 V240 H-60Z" fill="#3a4a74" /><path d="M128,82 L150,104 L132,108 L122,98 L108,106Z M20,118 L34,130 L18,134 L8,131Z M560,98 L584,114 L562,118 L542,112Z" fill="#cdd8f0" opacity={0.8} />
    <path d="M-60,214 L60,168 L150,196 L260,162 L380,204 L520,170 L700,206 V244 H-60Z" fill="#27355a" />
    <Clouds t={t} y={40} /><Bolt x={250} y={36} f={f} />
    <rect x={-60} y={226} width={760} height={200} fill="#22406a" /><rect x={-60} y={226} width={760} height={34} fill="#4a6c94" opacity={0.5} />
    {Array.from({length: 46}).map((_, i) => {const y = 230 + (i / 46) ** 1.4 * 130; const x = ((rnd(i) * 760 + t * (8 + i * 0.6)) % 760) - 60; return <path key={i} d={`M${x},${y} q${8 + i * 0.5},${-2 - i * 0.06} ${16 + i},0`} stroke={i % 3 ? '#6f95c0' : '#a8c4e4'} strokeWidth={1 + i * 0.025} fill="none" opacity={0.65} />;})}
    <path d="M330,262 C390,226 480,212 560,214 L700,210 V420 H400 C360,330 320,290 330,262Z" fill="#1f3a3c" stroke={INK} strokeWidth={1.8} /><path d="M330,262 C390,226 480,212 560,214 L700,210 V228 C560,230 420,238 340,276Z" fill="#355a50" />
    {[[372, 252, 0.62], [402, 246, 0.8], [604, 236, 0.95], [634, 244, 1.2]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} t={t} />)}
    <g transform="translate(500 226)">
      <path d="M-74,8 V-62 H74 V8Z" fill="#d9c4b0" stroke={INK} strokeWidth={2} /><path d="M-74,8 V-62 H-40 V8Z" fill="#9a8494" /><path d="M-86,-60 L-56,-96 H56 L86,-60Z" fill="#7a4252" stroke={INK} strokeWidth={2} /><path d="M-86,-60 L-56,-96 H-30 L-48,-60Z" fill="#4e2c44" />{[-30, 26].map((x) => <path key={x} d={`M${x},-90 v-18 h12 v18Z`} fill="#8a6a68" stroke={INK} strokeWidth={1.6} />)}
      <path d="M-80,-26 H80 V-20 H-80Z" fill="#f0e2cc" stroke={INK} strokeWidth={1.4} />{[-70, -42, -14, 14, 42, 70].map((x) => <rect key={x} x={x - 2.5} y={-20} width={5} height={28} fill="#f0e2cc" stroke={INK} strokeWidth={1.2} />)}
      {[-54, -28, 0, 28, 54].map((x, i) => <g key={x}><rect x={x - 6} y={-54} width={12} height={20} fill={i === 1 || i === 3 ? '#ffd27a' : '#34406a'} stroke={INK} strokeWidth={1.3} /><path d={`M${x},-54 v20 M${x - 6},-45 h12`} stroke={INK} strokeWidth={0.9} /><rect x={x - 11} y={-54} width={4} height={20} fill="#3f6a5c" stroke={INK} strokeWidth={0.8} /><rect x={x + 7} y={-54} width={4} height={20} fill="#3f6a5c" stroke={INK} strokeWidth={0.8} /></g>)}
      <circle cx={-28} cy={-44} r={24} fill="url(#warm)" opacity={0.6} /><circle cx={28} cy={-44} r={24} fill="url(#warm)" opacity={0.6 + 0.1 * Math.sin(t * 7)} />
      <rect x={-26} y={-16} width={16} height={24} fill="#4e2c44" stroke={INK} strokeWidth={1.3} /><rect x={8} y={-16} width={22} height={18} fill="#ffb85a" stroke={INK} strokeWidth={1.3} />
    </g>
    <Rain t={t} snow={snow} n={snow ? 120 : 130} />
  </g>
);

export const Volcano: React.FC<{t: number; u: number}> = ({t, u}) => {
  const k = Math.min(1, u / 3.2);
  return (
    <g>
      <rect x={-60} y={-60} width={760} height={420} fill="url(#sky)" />
      {Array.from({length: 40}).map((_, i) => {const a = i / 40; const h = a * 250 * (0.25 + k * 0.75); const sp = 16 + a * a * 190 * (0.3 + k); const x = 320 + (rnd(i) - 0.5) * sp * 1.6 + a * a * 70; return <circle key={i} cx={x + Math.sin(t * 0.8 + i) * 4} cy={150 - h * 0.75 + Math.cos(t + i) * 3} r={15 + a * 38 + rnd(i + 5) * 10} fill={i % 3 === 0 ? '#5a4668' : i % 3 === 1 ? '#3f3354' : '#2f2744'} />;})}
      {Array.from({length: 14}).map((_, i) => <circle key={i} cx={320 + (rnd(i + 30) - 0.5) * 44} cy={150 - rnd(i + 12) * 50} r={8 + rnd(i) * 10} fill="#ff7a4a" opacity={0.32 + 0.15 * Math.sin(t * 6 + i)} />)}
      <Bolt x={400} y={10} f={bolt(u, [1.3, 2.6])} s={0.8} />
      {Array.from({length: 46}).map((_, i) => {const c = ((t * (0.5 + rnd(i) * 0.4) + rnd(i + 3)) % 1) * 1.5; const vx = (rnd(i + 8) - 0.5) * 170; const vy = 120 + rnd(i + 6) * 130; const x = 320 + vx * c; const y = 152 - vy * c + 150 * c * c; return <circle key={i} cx={x} cy={y} r={1.6 + rnd(i + 2) * 2.2} fill={i % 2 ? '#ffd257' : '#ff7a3a'} opacity={c < 1.2 ? 1 : 0.3} />;})}
      <path d="M-60,300 L110,268 L226,206 L292,150 Q320,160 350,150 L414,210 L530,268 L700,300 V420 H-60Z" fill="#4a2f4e" stroke={INK} strokeWidth={2} /><path d="M-60,300 L110,268 L226,206 L292,150 L306,154 L262,232 L200,300Z" fill="#2f2040" />
      <path d="M292,150 Q320,160 350,150 L346,156 Q320,168 298,156Z" fill="#ffd257" /><path d={`M312,157 C306,190 326,206 312,238 C304,262 318,272 310,${262 + k * 28}`} stroke="#ff6a3a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${30 + k * 140} 400`} /><path d="M312,157 C306,190 326,206 312,238" stroke="#ffd257" strokeWidth={3} fill="none" strokeDasharray={`${20 + k * 90} 300`} /><path d="M336,156 C344,186 372,204 380,236" stroke="#ff6a3a" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={`${k * 110} 300`} />
      <circle cx={320} cy={150} r={90} fill="url(#warm)" opacity={0.7} />
      <rect x={-60} y={296} width={760} height={110} fill="#2a2c5c" />{Array.from({length: 26}).map((_, i) => <path key={i} d={`M${((rnd(i) * 700 + t * 12) % 720) - 40},${300 + i * 2.4} h${10 + rnd(i + 2) * 30}`} stroke={Math.abs(((rnd(i) * 700 + t * 12) % 720) - 360) < 90 ? '#ff9a5a' : '#5a60a8'} strokeWidth={1.4} opacity={0.75} />)}
      <g transform={`translate(${116 + Math.sin(t) * 2} ${312 + Math.sin(t * 1.6) * 2})`}><path d="M-22,0 H24 L16,10 H-15Z" fill="#6e3f4e" stroke={INK} strokeWidth={1.4} /><path d="M0,0 V-34 M0,-32 L17,-6 H0Z M-2,-28 L-15,-6 H-2Z" fill="#e9dccb" stroke={INK} strokeWidth={1.3} /></g>
    </g>
  );
};

export const Fire: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g><circle cx={x} cy={y - 14 * s} r={130 * s} fill="url(#warm)" opacity={0.62 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23)} /><path d={`M${x - 24 * s},${y} l${48 * s},${-6 * s} M${x - 24 * s},${y - 6 * s} l${48 * s},${6 * s}`} stroke={INK} strokeWidth={9 * s} strokeLinecap="round" /><path d={`M${x - 24 * s},${y} l${48 * s},${-6 * s} M${x - 24 * s},${y - 6 * s} l${48 * s},${6 * s}`} stroke="#7a4636" strokeWidth={6 * s} strokeLinecap="round" /><Flame t={t * 1.4} x={x - 9 * s} y={y - 3} s={0.36 * s} tone="red" /><Flame t={t * 1.3 + 2} x={x + 9 * s} y={y - 3} s={0.44 * s} tone="gold" /></g>
);
export const Candle: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-30} r={70} fill="url(#warm)" opacity={0.6 + 0.07 * Math.sin(t * 11 + x)} /><path d="M-9,0 H9 L6,-5 H-6Z" fill="#d9a441" stroke={INK} strokeWidth={1.3} /><rect x={-3.5} y={-24} width={7} height={19} fill="#f7ecd4" stroke={INK} strokeWidth={1.2} /><path d="M1,-24 h2.5 v13 h-2.5Z" fill="#cbb090" /><Flame t={t * 1.5 + x} x={0} y={-24} s={0.13} tone="gold" /></g>
);
const Pane: React.FC<{x: number; y: number; w: number; h: number; t: number; f: number}> = ({x, y, w, h, t, f}) => (
  <g><clipPath id={`p${x}`}><path d={`M${x},${y + 24} Q${x + w / 2},${y - 14} ${x + w},${y + 24} V${y + h} H${x}Z`} /></clipPath><g clipPath={`url(#p${x})`}><rect x={x} y={y - 14} width={w} height={h + 20} fill="url(#sky)" /><path d={`M${x},${y + h * 0.8} l${w * 0.3},-30 l${w * 0.25},18 l${w * 0.25},-28 l${w * 0.3},26 V${y + h} H${x}Z`} fill="#27355a" /><Bolt x={x + w * 0.6} y={y} f={f} s={0.8} /><rect x={x} y={y - 14} width={w} height={h + 20} fill="#dfe8ff" opacity={f * 0.5} /><g transform={`translate(${x - 200} ${y - 40})`}><Rain t={t} n={90} o={0.6} /></g></g><path d={`M${x},${y + 24} Q${x + w / 2},${y - 14} ${x + w},${y + 24} V${y + h} H${x}Z M${x + w / 2},${y + 5} V${y + h} M${x},${y + h * 0.4} h${w} M${x},${y + h * 0.7} h${w}`} fill="none" stroke={INK} strokeWidth={5} /><path d={`M${x},${y + 24} Q${x + w / 2},${y - 14} ${x + w},${y + 24} V${y + h} H${x}Z M${x + w / 2},${y + 5} V${y + h} M${x},${y + h * 0.4} h${w} M${x},${y + h * 0.7} h${w}`} fill="none" stroke="#a5795a" strokeWidth={2.2} /></g>
);
/** 1816 drawing room: panelled wall, storm window, fireplace on the right. */
export const Parlour: React.FC<{t: number; f?: number; children?: React.ReactNode}> = ({t, f = 0, children}) => (
  <g>
    <rect x={-60} y={-60} width={760} height={350} fill="#4a3450" />{Array.from({length: 20}).map((_, i) => <g key={i}><rect x={-60 + i * 40} y={-60} width={20} height={270} fill="#53395a" /><path d={`M${-50 + i * 40},${20 + (i % 2) * 24} l5,-8 l5,8 l-5,8Z M${-50 + i * 40},${96 + (i % 2) * 24} l5,-8 l5,8 l-5,8Z`} fill="#7a5470" /></g>)}
    <rect x={-60} y={206} width={760} height={84} fill="#5e3a3c" stroke={INK} strokeWidth={1.6} /><rect x={-60} y={206} width={760} height={6} fill="#a86e55" />{Array.from({length: 13}).map((_, i) => <rect key={i} x={-48 + i * 58} y={222} width={44} height={56} fill="#4a2c34" stroke="#80504a" strokeWidth={1.2} />)}
    <rect x={-60} y={288} width={760} height={140} fill="#6e4238" />{[288, 300, 316, 338].map((y) => <path key={y} d={`M-60,${y} H700`} stroke="#48282e" strokeWidth={1.6} />)}<ellipse cx={320} cy={336} rx={250} ry={34} fill="#8c3448" stroke={INK} strokeWidth={1.6} /><ellipse cx={320} cy={336} rx={222} ry={27} fill="none" stroke="#e3b07a" strokeWidth={2.4} />
    <Pane x={74} y={44} w={108} h={176} t={t} f={f} />{[[58, -1], [198, 1]].map(([x, d]) => <path key={x} d={`M${x - d * 14},26 C${x + d * 8},80 ${x - d * 6},140 ${x + d * 14},236 L${x + d * 34},236 L${x + d * 26},26Z`} fill="#8c3448" stroke={INK} strokeWidth={1.8} />)}<path d="M36,24 H220" stroke={INK} strokeWidth={6} /><path d="M36,24 H220" stroke="#d9a441" strokeWidth={3} />
    <g transform="translate(288 66)"><rect width={64} height={78} fill="#d9a441" stroke={INK} strokeWidth={2} /><rect x={6} y={6} width={52} height={66} fill="#2f4456" /><path d="M6,58 L22,38 L34,50 L46,34 L58,52 V72 H6Z" fill="#55786a" /><circle cx={42} cy={22} r={6} fill="#ffe2a0" /></g>
    <g><path d="M438,290 V148 H586 V290Z" fill="#8a7a88" stroke={INK} strokeWidth={2} /><path d="M438,290 V148 H460 V290Z" fill="#5e5068" /><path d="M428,150 V138 H596 V150Z" fill="#b8a4a8" stroke={INK} strokeWidth={2} /><path d="M466,290 V196 Q512,166 558,196 V290Z" fill="#1c1020" stroke={INK} strokeWidth={2} /><Fire t={t} x={512} y={284} s={1.05} /><g transform="translate(512 112)"><circle r={24} fill="#d9a441" stroke={INK} strokeWidth={2} /><circle r={18} fill="#f7ecd4" /><path d={`M0,0 L0,-13 M0,0 L${9 * Math.cos(t * 0.1)},4`} stroke={INK} strokeWidth={2} /></g></g><Candle t={t} x={456} y={138} s={0.9} /><Candle t={t} x={570} y={138} s={0.9} />
    {children}
  </g>
);

/** Victor's laboratory. */
export const VLab: React.FC<{t: number; f: number; bed?: React.ReactNode; children?: React.ReactNode}> = ({t, f, bed, children}) => (
  <g>
    <rect x={-60} y={-60} width={760} height={360} fill="#2d3450" />{Array.from({length: 90}).map((_, i) => <rect key={i} x={-60 + (i % 15) * 52 + (Math.floor(i / 15) % 2) * 26} y={-20 + Math.floor(i / 15) * 48} width={48} height={44} rx={3} fill={rnd(i) > 0.6 ? '#3b4464' : rnd(i) > 0.3 ? '#343c5a' : '#2f3652'} stroke="#1c2038" strokeWidth={1.6} />)}
    <path d="M40,-60 C60,60 20,120 30,290 H8 V-60Z M610,-60 C590,60 630,120 620,290 H650 V-60Z" fill="#20253e" stroke={INK} strokeWidth={2} /><path d="M-60,16 L700,16 M120,-60 L160,16 M520,-60 L480,16" stroke={INK} strokeWidth={15} /><path d="M-60,16 L700,16 M120,-60 L160,16 M520,-60 L480,16" stroke="#54404e" strokeWidth={11} />
    <circle cx={320} cy={92} r={58} fill="#161a30" stroke={INK} strokeWidth={3} /><clipPath id="rw"><circle cx={320} cy={92} r={50} /></clipPath><g clipPath="url(#rw)"><rect x={270} y={42} width={100} height={100} fill="url(#sky)" /><g transform="translate(120 20)"><Clouds t={t} y={50} /></g><Bolt x={332} y={34} f={f} s={0.8} /><rect x={270} y={42} width={100} height={100} fill="#eaffee" opacity={f * 0.7} /><Rain t={t} n={120} /></g><circle cx={320} cy={92} r={50} fill="none" stroke="#6e5a50" strokeWidth={4} /><path d="M320,42 V142 M270,92 H370 M285,57 L355,127 M355,57 L285,127" stroke="#6e5a50" strokeWidth={3} />
    {[92, 548].map((x, k) => <g key={x}><rect x={x - 26} y={236} width={52} height={56} fill="#5a4048" stroke={INK} strokeWidth={2} /><rect x={x - 6} y={130} width={12} height={106} fill="#b56e42" stroke={INK} strokeWidth={1.6} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={i} cx={x} cy={148 + i * 11} rx={16} ry={4.4} fill="#e39a5a" stroke={INK} strokeWidth={1.3} />)}<circle cx={x} cy={122} r={14} fill="#c9d4e4" stroke={INK} strokeWidth={2} /><circle cx={x - 4} cy={118} r={4} fill="#fff" /><circle cx={x} cy={122} r={60} fill="url(#glow)" opacity={0.35 + f * 0.6} />{Math.sin(t * 13 + k * 2) > -0.3 && <path d={Array.from({length: 6}).map((_, i) => `${i ? 'L' : 'M'}${x + (k ? -1 : 1) * i * 21},${122 - i * 4 + (i ? (rnd(Math.floor(t * 18) + i * 7 + k * 50) - 0.5) * 26 : 0)}`).join(' ')} fill="none" stroke="#d8ffe6" strokeWidth={2} />}</g>)}
    <path d="M150,196 H238 V202 H150Z M402,196 H490 V202 H402Z" fill="#7a5040" stroke={INK} strokeWidth={1.6} />{[162, 184, 208, 228, 414, 438, 462, 482].map((x, i) => <g key={x}><path d={`M${x - 7},195 v-${16 + (i % 3) * 5} q0,-4 4,-4 v-5 h6 v5 q4,0 4,4 v${16 + (i % 3) * 5}Z`} fill="#9fe0d0" fillOpacity={0.35} stroke={INK} strokeWidth={1.3} /><rect x={x - 5.6} y={184} width={11.4} height={10.4} fill={['#6dffa8', '#ff8a6a', '#b88aff', '#ffd257'][i % 4]} opacity={0.8} /><circle cx={x + Math.sin(t * 2 + i) * 3} cy={192 - ((t * 8 + i * 3) % 8)} r={1.2} fill="#fff" /></g>)}
    <rect x={-60} y={290} width={760} height={140} fill="#232840" />{Array.from({length: 16}).map((_, i) => <path key={i} d={`M${320 + (i - 8) * 34},290 L${320 + (i - 8) * 90},380`} stroke="#151930" strokeWidth={2} />)}<path d="M-60,312 H700 M-60,340 H700" stroke="#151930" strokeWidth={2} /><ellipse cx={320} cy={316} rx={210} ry={20} fill={f > 0.1 ? '#cfffe0' : '#6dffa8'} opacity={0.12 + f * 0.25} />
    {bed}{children}
  </g>
);
/** Operating table with the creature lying under a sheet; `rise` 0..1 lifts the arm. */
export const Slab: React.FC<{t: number; rise?: number; x?: number; y?: number; open?: number}> = ({t, rise = 0, x = 330, y = 268, open = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-96,10 L-88,52 M96,10 L88,52" stroke={INK} strokeWidth={11} /><path d="M-96,10 L-88,52 M96,10 L88,52" stroke="#7a5040" strokeWidth={7} /><rect x={-116} y={0} width={232} height={13} fill="#8d5f4a" stroke={INK} strokeWidth={2} /><rect x={-114} y={1.5} width={228} height={3} fill="#c98e66" />
    <g transform="translate(-74 -17) rotate(-86) scale(0.92)"><Person2Head open={open} /></g>
    {rise > 0 && <g transform={`rotate(${-70 * rise} -22 -12)`}><path d="M-22,-10 H30" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d="M-22,-10 H30" stroke="#7d8a70" strokeWidth={11.5} strokeLinecap="round" /><circle cx={36} cy={-10} r={8.5} fill="#b4bd94" stroke={INK} strokeWidth={1.8} /><path d="M38,-17 l9,-3 M42,-11 h9 M39,-4 l8,3" stroke={INK} strokeWidth={5.4} strokeLinecap="round" /><path d="M38,-17 l9,-3 M42,-11 h9 M39,-4 l8,3" stroke="#b4bd94" strokeWidth={3} strokeLinecap="round" /></g>}
    <path d={`M-48,0 C-46,-24 -28,-30 -8,${-28 - Math.sin(t * 2) * 1.6} C20,-28 40,-24 70,-22 C84,-30 98,-28 100,-14 L104,0 L98,18 L80,12 L60,22 L40,13 L18,23 L-4,13 L-26,22 L-44,12Z`} fill="#dfe6ee" stroke={INK} strokeWidth={1.9} /><path d="M-40,-4 C-20,-10 10,-6 40,-8 M-10,8 C10,2 40,4 60,0 M66,-14 C78,-20 90,-20 94,-10" stroke="#94a2b8" strokeWidth={2} fill="none" />
  </g>
);
const Person2Head: React.FC<{open: number}> = ({open}) => <Head who="creature" f={{blink: 1 - open, wide: open * 0.5, lit: 1}} />;

/** The lab seen down the aisle, with controllable mood. */
export const Lab: React.FC<{t: number; c: Cam; p?: number; tint?: [string, number, Mode?]; children?: React.ReactNode}> = ({t, c, p = 1, tint, children}) => (<g><Room3D c={c} t={t} p={p} />{tint && <rect width={640} height={360} fill={tint[0]} opacity={tint[1]} style={{mixBlendMode: tint[2] ?? 'soft-light'}} />}{children}</g>);

type Msg = {who: 'you' | 'ai'; at: number; lines: string[]};
/** Monitor close-up used for every conversation. Latest message is large; earlier ones sit above it. */
export const Monitor: React.FC<{s: S; msgs: Msg[]; tone?: 'cyan' | 'white' | 'gold'; zoom?: [number, number]; head?: boolean; center?: boolean; code?: React.ReactNode; p?: number}> = ({s: {t, u, d}, msgs, tone = 'cyan', zoom = [1, 1.18], head = true, center, code, p = 1}) => {
  const z = ease(u, 0, d, zoom[0], zoom[1], Easing.inOut(Easing.sin));
  const col = {cyan: ['#7ff8ff', '#3be6ff', 'url(#scr)'], white: ['#ffffff', '#cfd8ff', '#080614'], gold: ['#ffe9a8', '#ffb03a', '#3a1c2c']}[tone];
  const shown = msgs.filter((m) => t >= m.at);
  let y = center ? 158 : 100;
  return (
    <g>
      <Bokeh t={t} p={p} dx={-(z - 1) * 24} />{tone !== 'cyan' && <rect width={640} height={360} fill={tone === 'gold' ? '#ff9a4a' : '#05030f'} opacity={tone === 'gold' ? 0.22 : 0.6} />}
      <g transform={`translate(330 150) scale(${z}) translate(-330 -150)`}>
        <ellipse cx={330} cy={160} rx={330} ry={210} fill="url(#glow)" opacity={0.7 * p} />
        <path d="M-60,296 H700 V420 H-60Z" fill="#4e2c48" /><path d="M-60,296 H700 V304 H-60Z" fill="#b06b58" /><path d="M-60,304 H700" stroke={INK} strokeWidth={2} /><ellipse cx={330} cy={315} rx={230} ry={20} fill={col[1]} opacity={0.25} />
        <path d="M296,268 H364 L374,298 H286Z" fill="#2c2556" stroke={INK} strokeWidth={2.5} /><path d="M300,270 H312 L306,297 H291Z" fill="#6c62b4" /><rect x={122} y={36} width={416} height={236} rx={9} fill="#2c2556" stroke={INK} strokeWidth={3} /><path d="M130,41 H530" stroke="#7d73cc" strokeWidth={2.2} /><rect x={134} y={48} width={392} height={208} fill={col[2]} stroke="#0a0620" strokeWidth={2} />{tone === 'gold' && <ellipse cx={330} cy={150} rx={230} ry={140} fill="url(#warm)" opacity={0.6} />}
        <clipPath id="sc"><rect x={135} y={49} width={390} height={206} /></clipPath>
        <g clipPath="url(#sc)">{Array.from({length: 27}).map((_, i) => <rect key={i} x={134} y={44 + i * 8 + ((t * 6) % 8)} width={392} height={1.4} fill={col[1]} opacity={0.08} />)}{code}
          {shown.map((m, i) => {
            const ai = m.who === 'ai';
            const fs = ai ? 24 : 16;
            const y0 = y;
            y += m.lines.length * (fs + 14) + 16;
            let n = Math.floor((t - m.at) * (ai ? 18 : 14));
            const last = i === shown.length - 1;
            const total = m.lines.join('').length;
            const cur = Math.floor(t * 2.5) % 2 === 0;
            return m.lines.map((l, k) => {
              const str = l.slice(0, Math.max(0, n));
              const active = last && n >= 0 && (n < l.length || (k === m.lines.length - 1 && n >= 0));
              n -= l.length;
              const x = center ? 330 - (l.length * fs) / 2 : 182;
              const yy = y0 + k * (fs + 14) + (ai ? 8 : 0);
              return (<g key={`${i}-${k}`}>{!ai && !center && k === 0 && <text x={156} y={yy} fontFamily="PressStart" fontSize={16} fill="#8d84d8">&gt;</text>}{ai && <text x={x} y={yy} fontFamily="PressStart" fontSize={fs} fill={col[1]} filter="url(#blur6)" opacity={0.8}>{str}</text>}<text x={x} y={yy} fontFamily="PressStart" fontSize={fs} fill={ai ? col[0] : '#f4f0ff'}>{str}</text>{active && cur && <rect x={x + str.length * fs + 2} y={yy - fs} width={fs * 0.65} height={fs} fill={ai ? col[0] : '#f4f0ff'} />}{total < 0 && null}</g>);
            });
          })}
        </g>
        <circle cx={330} cy={264} r={2.4} fill={col[0]} /><path d="M232,318 L428,318 L444,342 L216,342Z" fill="#c3b9ee" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />{[0, 1, 2].map((r) => Array.from({length: 13}).map((_, k) => <rect key={`${r}-${k}`} x={236 - r * 4.4 + k * (14.4 + r * 0.66)} y={320.5 + r * 7} width={12.2} height={5.2} fill="#5d5398" />))}<Mug x={498} y={316} s={1.9} />
      </g>
      {head && <YouBack t={t} z={z} light={col[0]} />}
    </g>
  );
};
export const YouBack: React.FC<{t: number; z?: number; light: string; x?: number; y?: number; s?: number}> = ({t, z = 1, light, x = 86, y = 292, s = 2.7}) => (
  <g transform={`translate(${x - (z - 1) * 90} ${y + Math.sin(t * 2.1) * 1.2 + (z - 1) * 70}) scale(${s * (1 + (z - 1) * 0.5)})`}>
    <path d="M-60,60 C-56,34 -30,26 -8,25 C16,25 40,34 48,60Z" fill="#1b5f4c" stroke={INK} strokeWidth={1.6} /><path d="M8,25 C28,27 41,36 47,56" fill="none" stroke={light} strokeWidth={1.7} opacity={0.8} /><path d="M-22,28 C-18,20 10,20 15,28 C10,38 -16,38 -22,28Z" fill="#2f9e63" stroke={INK} strokeWidth={1.5} />
    <path d="M-20,22 C-28,10 -28,-14 -20,-22 L-23,-28 L-13,-28 L-10,-35 L-3,-30 L4,-36 L7,-29 L16,-30 L16,-22 L22,-15 L18,-8 L20,4 L15,10 L14,20 L8,16 L4,25 L-2,18 L-8,26 L-12,18Z" fill="#4b2734" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" /><path d="M7,-29 L16,-30 L16,-22 L22,-15 L18,-8 L20,4 L15,10 L14,19" fill="none" stroke={light} strokeWidth={1.8} strokeLinejoin="round" /><path d="M4,-30 L3,-12 L-1,-22Z M12,-20 L9,2 L6,-10Z M-10,-27 L-9,-8 L-14,-18Z M10,5 L7,15 L4,4Z" fill="#8a4a3a" />
  </g>
);

/** Boardroom: long table in perspective, city window, wall screen. */
export const Boardroom: React.FC<{t: number; screen?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode}> = ({t, screen, children, front}) => (
  <g>
    <rect x={-60} y={-60} width={760} height={330} fill="#3b4060" /><rect x={-40} y={20} width={400} height={190} fill="url(#sky)" stroke={INK} strokeWidth={2} />{Array.from({length: 15}).map((_, i) => <g key={i}><rect x={-40 + i * 27} y={120 - rnd(i) * 64} width={24} height={200} fill={i % 2 ? '#4c5474' : '#586284'} />{Array.from({length: 12}).map((__, k) => <rect key={k} x={-36 + i * 27 + (k % 3) * 6.4} y={134 - rnd(i) * 64 + Math.floor(k / 3) * 10} width={3.4} height={5} fill={rnd(i * 13 + k) > 0.55 ? '#ffe2a0' : '#3a4260'} />)}</g>)}
    <rect x={-60} y={208} width={760} height={62} fill="#2d3150" />{[-40, 60, 160, 260, 360].map((x) => <path key={x} d={`M${x},20 V210`} stroke={INK} strokeWidth={5} />)}<path d="M-60,210 H362" stroke="#7a80a8" strokeWidth={3} />
    <rect x={410} y={38} width={190} height={118} rx={4} fill="#1a1c34" stroke={INK} strokeWidth={3} /><rect x={416} y={44} width={178} height={106} fill="#0e1024" />{screen}
    <rect x={-60} y={268} width={760} height={160} fill="#262a46" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={120 + i * 160} cy={-6} rx={46} ry={6} fill="#fff6dc" opacity={0.9} />)}
    <g>{children}</g>
    <path d="M40,262 H600 L690,330 H-50Z" fill="#6e4452" stroke={INK} strokeWidth={2.2} /><path d="M40,262 H600 L608,268 H32Z" fill="#b47a70" /><path d="M200,264 L150,328 H270 L284,264Z M420,264 L440,328 H500 L460,264Z" fill="#fff" opacity={0.08} /><path d="M-50,330 H690 V346 H-50Z" fill="#46293c" stroke={INK} strokeWidth={2} />{[130, 300, 470].map((x) => <path key={x} d={`M${x},282 h34 l6,14 h-46Z`} fill="#f0ecff" stroke={INK} strokeWidth={1.2} />)}
    {front}<Dust t={t} n={16} o={0.35} />
  </g>
);

/** Round clock face showing h:m. */
export const ClockFace: React.FC<{x: number; y: number; r: number; min: number; t: number; tone?: string}> = ({x, y, r, min, t, tone = '#ff8a5a'}) => {
  const a = (min / 60) * 360;
  const h = ((min / 60) % 12) * 30;
  const sec = Math.floor(t) * 6 + ease(t % 1, 0, 0.12, -6, 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <circle r={112} fill="#3a2a4c" stroke={INK} strokeWidth={4} /><circle r={104} fill="none" stroke="#d9a441" strokeWidth={6} /><circle r={98} fill="#f7ecd4" stroke={INK} strokeWidth={2} /><path d="M-98,0 A98,98 0 0 1 0,-98 L0,0Z" fill="#fff" opacity={0.45} />
      {Array.from({length: 60}).map((_, i) => <rect key={i} x={i % 5 ? -0.8 : -2.4} y={-92} width={i % 5 ? 1.6 : 4.8} height={i % 5 ? 6 : 14} fill={INK} transform={`rotate(${i * 6})`} />)}<path d="M0,0 V-88 A88,88 0 0 0 -46,-75Z" fill={tone} opacity={0.45} />
      <path d="M-5,14 L-4,-52 L0,-60 L4,-52 L5,14Z" fill={INK} transform={`rotate(${h})`} /><path d="M-3.6,18 L-3,-78 L0,-86 L3,-78 L3.6,18Z" fill={INK} transform={`rotate(${a})`} /><path d="M-1.2,24 L-1.2,-84 L1.2,-84 L1.2,24Z" fill="#d9493e" transform={`rotate(${sec})`} /><circle r={7} fill="#d9493e" stroke={INK} strokeWidth={2} />
    </g>
  );
};
export {W} from './time';
export {Bokeh, Dust, ease, LED, Mug, proj, quad, Room3D, rnd, typed, Person};
export type {Cam};
