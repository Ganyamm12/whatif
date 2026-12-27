// Short: "If you get a text from your own number". Every cut lands on a spoken word (text-aligned.json).
import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, rnd} from '../frank/FrankSample';
import {At, Dust, pop, Rain} from '../frank/kit';
import {Head, HEADS, INK, OUTFITS, Person, type Face} from '../frank/people';
import {makeWords} from '../video/engine';
import {Hall, Tall} from './kit';
import aligned from './text-aligned.json';

const W = makeWords(aligned as unknown as {words: unknown; duration: number});
HEADS.mom = {...HEADS.mary, hair: '#5a3a3a', hairHi: '#93604e', iris: '#4a6a3c', brow: '#3c2626'};
OUTFITS.mom = {top: '#c9853a', sh: '#7d4a34', hi: '#dc9a4c', pants: '#46406a', pantsSh: '#2b2648', kind: 'coat', accent: '#f2e6d6', shoe: '#2a1c24'};

const sin = Math.sin;
const PF = {fontFamily: 'PressStart'};
const WARM: [string, string] = ['#ffb347', '#ffe2a0'];
type P = {t: number; u: number; d: number};
type Shot = React.FC<P>;
const io = Easing.inOut(Easing.sin);
export const blinkAt = (u: number, ...at: number[]) => Math.max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.09));
/** Decaying shake after each time in `at`. */
export const hit = (u: number, at: number[], f = 62, k = 9) => at.reduce((s, a) => (u < a ? s : s + sin((u - a) * f) * Math.exp(-(u - a) * k)), 0);
export const buzz = (u: number, a: number) => (u > a && u < a + 0.44 && !(u > a + 0.16 && u < a + 0.23) ? sin(u * 190) : 0);
export const Cam: React.FC<{p: P; a?: number; b?: number; x?: number; y?: number; dx?: number; dy?: number; sh?: number; children: React.ReactNode}> = ({p: {u, d}, a = 1.02, b = 1.12, x = 180, y = 320, dx = 0, dy = 0, sh = 0, children}) => {
  const k = ease(u, 0, d, 0, 1, io); const z = a + (b - a) * k;
  return <g transform={`translate(${x + dx * k + sh} ${y + dy * k + sh * 0.6}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};
export const Glow: React.FC<{id: string; x: number; y: number; r: number; c: string; o?: number}> = ({id, x, y, r, c, o = 0.8}) => (<g><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.45" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>);

/** Head and shoulders, big. `grin` stretches the mouth far too wide. */
export const Big: React.FC<{who: string; t: number; x: number; y: number; s: number; f: Face; flip?: boolean; tilt?: number; grin?: number; top?: string; sh?: string; tears?: boolean; br?: number}> = ({who, t, x, y, s, f, flip, tilt = 0, grin = 0, top = OUTFITS[who].top, sh = OUTFITS[who].sh, tears, br = 1}) => (
  <g transform={`translate(${x} ${y + sin(t * 2.1) * 1.6 * br}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-52,66 C-46,36 -30,29 -14,25 L10,25 C24,29 38,36 44,66 V150 H-52Z" fill={top} stroke={INK} strokeWidth={1.4} /><path d="M-52,66 C-46,36 -30,29 -14,25 L-6,25 L-10,66 V150 H-52Z" fill={sh} /><path d="M-52,66 C-46,36 -30,29 -14,25 L10,25 C24,29 38,36 44,66 V150 H-52Z" fill="url(#fKey)" opacity={0.55} />
    <g transform={`rotate(${tilt} -3 20)`}><Head who={who} f={f} sway={sin(t * 1.3) * 0.7} />
      {grin > 0.12 && <g><path d={`M${8 - 10 * grin},${13.6 - 5 * grin} Q8.5,${14 + 7.5 * grin} ${10 + 7.6 * grin},${13.6 - 5 * grin} Q9,${14.4 + 0.6 * grin} ${8 - 10 * grin},${13.6 - 5 * grin}Z`} fill="#fdfbff" stroke={INK} strokeWidth={0.35 + 0.75 * Math.min(1, grin)} strokeLinejoin="round" />{grin > 0.5 && [-0.55, -0.3, 0, 0.3, 0.55].map((k) => <path key={k} d={`M${8.8 + k * 13 * grin},${13.2 - Math.abs(k) * 5 * grin} v${2.3 * grin * (1 - Math.abs(k) * 0.9)}`} stroke={INK} strokeWidth={0.5} opacity={0.7} />)}</g>}
      {tears && [0, 1].map((i) => {const q = (t * 0.9 + i * 0.45) % 1; return <path key={i} d={`M${i ? 14 : 4},${7 + q * 13} q-1.8,3 0,4 q1.8,-1 0,-4Z`} fill="#bfeaff" opacity={1 - q * 0.7} />;})}
    </g>
    {who === 'you' && <g><path d="M-20,25 C-24,34 -8,39 3,37 C14,36 16,29 11,24 C3,31 -9,31 -20,25Z" fill="#38b373" stroke={INK} strokeWidth={1.3} /><path d="M3,37 V50 M9,35 V48" stroke="#efeaff" strokeWidth={1.4} /></g>}
    {who === 'mom' && <path d="M-16,26 C-10,38 6,38 14,26 L18,32 C8,46 -12,46 -22,31Z" fill="#f2e6d6" stroke={INK} strokeWidth={1.2} />}
  </g>
);

const SmallPhone: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 12, s = 1}) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-5} y={-13} width={11} height={21} rx={2} fill="#1a1238" stroke={INK} strokeWidth={1.3} /><rect x={-5.4} y={-11} width={3} height={17} fill="#c8fbff" /></g>);

/** Message bubble centred near the top; text keeps to the safe area. */
const Msg: React.FC<{u: number; at?: number; y?: number; lines: string[]; red?: number}> = ({u, at = 0, y = 70, lines, red = 1}) => {
  if (u < at) return null;
  const k = pop(u, at); const w = Math.max(...lines.map((l) => l.length), 9) * 22 + 34; const h = 40 + lines.length * 31;
  return (<g transform={`translate(${168 + buzz(u, at) * 1.6} ${y + h / 2}) scale(${k}) translate(${-w / 2} ${-h / 2})`}><rect x={3} y={5} width={w} height={h} rx={16} fill="#05030f" opacity={0.6} /><rect width={w} height={h} rx={16} fill="#eafcff" stroke={INK} strokeWidth={3} /><g {...PF}><text x={18} y={26} fontSize={10} fill="#2a7f9a">FROM: YOU</text>{lines.map((l, i) => <text key={l} x={18} y={57 + i * 31} fontSize={22} fill={i >= red ? '#d92a44' : INK}>{l}</text>)}</g></g>);
};

export const Finger: React.FC<{x: number; y: number; w?: number; l?: number; r?: number; nail?: boolean}> = ({x, y, w = 30, l = 78, r = 0, nail}) => (<g transform={`translate(${x} ${y}) rotate(${r})`}><rect width={l} height={w} y={-w / 2} rx={w / 2} fill="#f0ae86" stroke={INK} strokeWidth={3} /><path d={`M12,${w / 2 - 5} H${l - 14}`} stroke="#c0705f" strokeWidth={5} strokeLinecap="round" opacity={0.7} />{nail && <rect x={l - 21} y={-w / 2 + 6} width={14} height={w - 13} rx={5} fill="#ffd9c2" stroke="#c0705f" strokeWidth={1.4} />}</g>);
type Txt = {at: number; lines: string[]; red?: number};
/** Big phone in your hand. The background is the hallway or the dark under the bed. */
const PhoneShot: React.FC<{p: P; texts: Txt[]; bg?: 'hall' | 'bed' | 'dawn'; typing?: {at: number; s: string}; vib?: number[]}> = ({p, texts, bg = 'hall', typing, vib = []}) => {
  const {t, u} = p; const v = vib.reduce((a, x) => a + buzz(u, x), 0);
  const typed = typing ? typing.s.slice(0, Math.max(0, Math.floor((u - typing.at) * 13))) : '';
  let y = 60;
  return (
    <Cam p={p} a={1.02} b={1.1} y={300}>
      {bg === 'bed' ? <UnderBed t={t} /> : <g filter="url(#blur6)" transform="translate(-60 -60) scale(1.35)"><Hall t={t} /></g>}
      <Glow id="pg" x={176} y={300} r={330} c="#4fd8ff" o={0.75} />
      <Dust t={t} n={22} o={0.6} />
      <g transform={`translate(${176 + v * 2.6 + sin(t * 1.7) * 1.5} ${308 + sin(t * 2.2) * 2.4}) rotate(${-4 + v * 0.7 + sin(t * 1.3) * 0.7})`}>
        <path d="M-150,470 L-120,196 C-96,150 -40,176 0,186 C52,176 112,170 128,214 L150,470Z" fill="#f0ae86" stroke={INK} strokeWidth={4} /><path d="M-150,470 L-120,196 C-108,172 -90,172 -70,176 C-96,240 -92,360 -84,470Z" fill="#c0705f" opacity={0.6} />
        <path d="M-176,470 L-150,268 Q0,310 152,268 L180,470Z" fill="#2f9e63" stroke={INK} strokeWidth={4} /><path d="M-150,268 Q0,310 152,268 L156,296 Q0,338 -154,296Z" fill="#36ad6e" stroke={INK} strokeWidth={3} />
        <rect x={-116} y={-212} width={232} height={446} rx={30} fill="#15102e" stroke={INK} strokeWidth={5} /><rect x={-112} y={-208} width={224} height={438} rx={27} fill="none" stroke="#54508a" strokeWidth={2.4} />
        <linearGradient id="ps" x1="0" x2="0.4" y1="0" y2="1"><stop offset="0" stopColor="#123a6a" /><stop offset="0.55" stopColor="#1b2a72" /><stop offset="1" stopColor="#4a2a7a" /></linearGradient>
        <rect x={-103} y={-198} width={206} height={418} rx={20} fill="url(#ps)" />
        <g {...PF}><text x={-90} y={-176} fontSize={9} fill="#cfeaff">2:13</text><g fill="#cfeaff">{[0, 1, 2].map((i) => <rect key={i} x={62 + i * 6} y={-179 - i * 3} width={4} height={4 + i * 3} />)}<rect x={82} y={-185} width={13} height={9} /></g>
          <circle cx={0} cy={-136} r={21} fill="#2f9e63" stroke="#cfeaff" strokeWidth={2} /><g transform="translate(-1 -135) scale(0.62)"><Head who="you" f={{lit: 0}} /></g>
          <text x={0} y={-100} fontSize={10} fill="#fff" textAnchor="middle">YOU</text>
          {texts.map((m, i) => {const Y = y - 134; const h = 22 + m.lines.length * 26; y += h + 12; if (u < m.at) return null; const k = pop(u, m.at); return <g key={i} transform={`translate(-92 ${Y}) scale(${k})`}><rect width={184} height={h} rx={12} fill="#eafcff" stroke={INK} strokeWidth={2} />{m.lines.map((l, j) => <text key={l} x={12} y={29 + j * 26} fontSize={l.length > 9 ? 13 : l.length > 7 ? 17 : 20} fill={j >= (m.red ?? 9) ? '#d92a44' : INK}>{l}</text>)}</g>;})}
          {typing && <g><rect x={-92} y={168} width={184} height={38} rx={12} fill="#0d1438" stroke="#7fe8ff" strokeWidth={2} /><text x={-82} y={191} fontSize={11} fill="#d8fbff">{typed}{Math.floor(t * 3) % 2 ? '_' : ''}</text></g>}
        </g>
        <path d="M-96,-190 L-20,-198 L-103,40 Z" fill="#fff" opacity={0.07} />
        {[-34, 10, 54, 96].map((yy, i) => <Finger key={yy} x={-140} y={yy} l={54 - i * 3} w={34} r={6 - i * 4} />)}
        <Finger x={typing ? 176 : 150} y={typing ? 182 : 110} l={typing ? 86 + 10 * Math.abs(sin(u * 13)) : 74} w={40} r={typing ? 176 : 214} nail />
      </g>
    </Cam>
  );
};

/** Under the bed: slats above, floor below, dust bunnies, a strip of the room far behind. */
const UnderBed: React.FC<{t: number; gap?: number}> = ({t, gap = 1}) => (
  <g>
    <defs><linearGradient id="ub" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0c0824" /><stop offset="1" stopColor="#1b1444" /></linearGradient><linearGradient id="uf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2c2050" /><stop offset="1" stopColor="#0e0822" /></linearGradient></defs>
    <rect x={-60} y={-60} width={480} height={760} fill="url(#ub)" />
    <rect x={-60} y={262} width={480} height={96} fill="#2a2466" opacity={0.75 * gap} /><path d="M200,262 h70 v96 h-70Z" fill="#5a4aa0" opacity={0.45 * gap} />
    <path d="M-60,-60 H420 V150 Q180,196 -60,150Z" fill="#3a2f78" /><path d="M-60,-60 H420 V120 Q180,164 -60,120Z" fill="#4a3d92" opacity={0.6} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${-60 - i * 4},${-20 + i * 44} H${420 + i * 4} v24 H-60Z`} fill="#6a4252" stroke={INK} strokeWidth={3} /><path d={`M-60,${-15 + i * 44} H420`} stroke="#a06a62" strokeWidth={3} opacity={0.45} /></g>)}
    {[30, 118, 236, 322].map((x, i) => <path key={x} d={`M${x},${168 + (i % 2) * 8} q8,18 -3,34 q-6,10 4,18`} fill="none" stroke="#c8b8ff" strokeWidth={1.6} opacity={0.4} transform={`rotate(${sin(t * 1.2 + i) * 4} ${x} 170)`} />)}
    <path d="M-60,356 H420 V700 H-60Z" fill="url(#uf)" />{[-150, -20, 70, 150, 230, 330, 480].map((x) => <path key={x} d={`M${x},700 L${180 + (x - 160) * 0.42},356`} stroke={INK} strokeWidth={2} opacity={0.6} />)}
    {[[40, 420, 1], [318, 408, 0.8], [250, 392, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + sin(t * 0.8 + i) * 3} ${y}) scale(${s})`} opacity={0.7}><path d="M-14,4 q-6,-10 6,-12 q4,-9 13,-2 q12,0 8,11 q-12,8 -27,3Z" fill="#6a5f96" /><path d="M-10,-4 l-6,-5 M6,-9 l3,-6 M13,0 l7,-3" stroke="#8d82bb" strokeWidth={1.4} /></g>)}
  </g>
);
/** Floor in front of someone lying down, with their sleeves and phone. */
const Lying: React.FC<{t: number; x?: number; flip?: boolean; s?: number; y?: number; o?: number}> = ({t, x = 170, flip, s = 1, y = 520, o = 1}) => (
  <g transform={`translate(${x} ${y + sin(t * 2.1)}) scale(${flip ? -s : s} ${s})`}>
    <g opacity={o}><path d="M-150,60 C-140,4 -70,-14 10,-6 C44,-2 60,16 58,40 L50,70 H-150Z" fill="#2f9e63" stroke={INK} strokeWidth={4} /><path d="M-150,60 C-140,30 -80,18 -20,26 L30,70 H-150Z" fill="#1b5f4c" /><path d="M-60,2 C-20,-6 20,-4 44,14" fill="none" stroke="#7ff0d0" strokeWidth={4} opacity={0.6} /></g>
    <g transform="translate(96 4) rotate(14)"><rect x={-20} y={-44} width={30} height={82} rx={6} fill="#15102e" stroke={INK} strokeWidth={3.4} /><rect x={-22} y={-37} width={8} height={68} rx={3} fill="#c8fbff" /></g>
    <g opacity={o}><Finger x={42} y={26} l={64} w={26} r={-8} /><Finger x={44} y={44} l={58} w={24} r={-6} /></g>
  </g>
);

// ───────── shots ─────────
const S1: Shot = (p) => <Tall><PhoneShot p={p} texts={[{at: 0.12, lines: ['NEW TEXT']}, {at: 1.25, lines: ['FROM:', 'YOU'], red: 1}]} vib={[0.12, 1.25]} /></Tall>;
const S2: Shot = (p) => {const {t, u} = p; return <Tall><Cam p={p} a={1} b={1.16} y={330}><g filter="url(#blur6)" transform="translate(-40 -40) scale(1.25)"><Hall t={t} /></g><Glow id="f2" x={330} y={470} r={300} c="#4fe8ff" o={0.8} /><Big who="you" t={t} x={150} y={350} s={5.6} f={{wide: ease(u, 0.5, 0.8, 0.3, 1), blink: blinkAt(u, 0.4), mouth: u > 0.8 ? 'small' : 'flat', look: 0.4, lit: 1, reflect: true}} /></Cam><Dust t={t} n={20} /></Tall>;};
const S3: Shot = (p) => {const {t, u} = p; return <Tall ui={<Msg u={u} at={0.05} lines={["DON'T OPEN", 'THE DOOR']} />}><Cam p={p} b={1.08} y={400}><Hall t={t} /><circle cx={150} cy={430} r={190} fill="url(#glow)" opacity={0.55} /><At x={84} y={752} s={2.35}><Person who="you" near="hold" f={{wide: 1, brow: 0.1, mouth: 'small', look: 0.7, lit: 1, blink: blinkAt(u, 1.0)}} breathe={sin(t * 2) * 0.7}><SmallPhone x={29} y={47} /></Person></At></Cam><Dust t={t} n={26} o={0.5} /></Tall>;};
const KN = [0.08, 0.7];
const S4: Shot = (p) => {const {t, u} = p; const h = hit(u, KN); return <Tall light={WARM}><g transform="translate(-222 -230) scale(1.88)"><g transform={`translate(${h * 0.7} ${h * 0.4})`}><Hall t={t} shake={h} /></g></g>
  {KN.map((a, i) => u > a && u < a + 0.5 && <g key={i} opacity={1 - (u - a) / 0.5} fill="none" stroke="#ffe6a8" strokeWidth={5}>{[0, 1, 2].map((j) => <path key={j} d={`M${120 + i * 150},${230 + i * 70} m${-26 - j * 14 - (u - a) * 60},0 q${10},${-26 - j * 8} ${26 + j * 14},${-34 - j * 12}`} opacity={1 - j * 0.25} />)}</g>)}
  <Dust t={t} n={20} o={0.4} /></Tall>;};
const Porch: React.FC<{t: number}> = ({t}) => (<g><defs><linearGradient id="ns" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0e1238" /><stop offset="0.6" stopColor="#27306e" /><stop offset="1" stopColor="#3b3f7c" /></linearGradient></defs><rect x={-80} y={-80} width={520} height={800} fill="url(#ns)" /><circle cx={70} cy={110} r={26} fill="#e8ecff" opacity={0.85} /><circle cx={80} cy={104} r={24} fill="#1a2050" opacity={0.6} />
  {[-30, 30, 96, 160].map((x, i) => <path key={x} d={`M${x},470 V${330 - (i % 2) * 40} l26,-30 l26,30 V470Z`} fill="#141a44" />)}{[-14, 52, 116].map((x, i) => <rect key={x} x={x} y={360 + (i % 2) * 14} width={9} height={12} fill="#ffcf7a" opacity={0.5} />)}<path d="M-80,470 H440 V720 H-80Z" fill="#1b2148" /><path d="M-80,556 H440 V720 H-80Z" fill="#4a3050" /><path d="M-80,556 H440" stroke={INK} strokeWidth={4} /><path d="M-80,600 H440 M-80,650 H440" stroke={INK} strokeWidth={2} opacity={0.5} />
</g>);
// Through the peephole: the lens fills the screen.
const S5: Shot = (p) => {const {t, u} = p; return <Tall light={WARM}><Cam p={p} a={1.05} b={1.2} y={330}><Porch t={t} /><Glow id="pl" x={180} y={60} r={330} c="#ffc46a" o={0.8} /><Rain2 t={t} o={0.3} /><Big who="mom" t={t} x={164} y={330} s={5.3} f={{mouth: u < 1.75 && Math.floor(u * 8) % 2 === 0 ? 'open' : 'smile', blink: blinkAt(u, 0.95), lit: 1, look: 0.1}} tilt={ease(u, 0.2, 1.8, 0, 7)} /></Cam>
  <radialGradient id="lens" cx="0.5" cy="0.5" r="0.5"><stop offset="0.72" stopColor="#05030f" stopOpacity={0} /><stop offset="0.9" stopColor="#05030f" stopOpacity={0.75} /><stop offset="1" stopColor="#05030f" /></radialGradient><rect x={-90} y={-30} width={540} height={700} fill="url(#lens)" /><path d="M40,150 Q90,60 190,44" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.16} /></Tall>;};
const Rain2: React.FC<{t: number; o?: number}> = ({t, o = 0.45}) => <g transform="scale(1 1.8)"><Rain t={t} n={70} o={o} /></g>;
const S6: Shot = (p) => <Tall><PhoneShot p={p} texts={[{at: -1, lines: ["DON'T OPEN", 'THE DOOR'], red: 1}, {at: 0.05, lines: ["THAT'S NOT", 'YOUR MOM'], red: 1}]} vib={[0.05]} /></Tall>;
const S7: Shot = (p) => {const {t, u} = p; const near = ease(u, 0, 0.55, -120, 0, Easing.out(Easing.cubic)); const tr = u > 0.6 ? sin(u * 47) * 1.5 : 0; return <Tall light={WARM}><Cam p={p} a={1} b={1.14} x={230} y={300}>
  <rect x={-60} y={-60} width={480} height={760} fill="url(#dr2)" /><defs><linearGradient id="dr2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5a2540" /><stop offset="0.55" stopColor="#8a3a4c" /><stop offset="1" stopColor="#6a2c42" /></linearGradient><linearGradient id="br" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffe2a0" /><stop offset="0.5" stopColor="#d99b3c" /><stop offset="1" stopColor="#8a5628" /></linearGradient></defs>
  {[-40, 420].map((y) => <g key={y}><rect x={-30} y={y} width={176} height={250} fill="#47203a" stroke={INK} strokeWidth={4} /><path d={`M-20,${y + 240} V${y + 10} H136`} stroke="#b85a62" strokeWidth={4} fill="none" opacity={0.5} /></g>)}
  {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${166 + i * 22},-60 q${sin(i) * 14},340 0,760`} stroke="#4a1f36" strokeWidth={2} fill="none" opacity={0.45} />)}
  <rect x={326} y={-60} width={100} height={760} fill="#1a1138" stroke={INK} strokeWidth={4} /><Glow id="lk" x={350} y={300} r={220} c="#ffb347" o={0.5} />
  <rect x={196} y={196} width={104} height={236} rx={18} fill="url(#br)" stroke={INK} strokeWidth={5} /><path d="M206,208 V418" stroke="#fff2c8" strokeWidth={4} opacity={0.6} /><circle cx={248} cy={370} r={30} fill="#d99b3c" stroke={INK} strokeWidth={4.5} /><circle cx={240} cy={361} r={9} fill="#fff2c8" opacity={0.9} />
  <circle cx={248} cy={262} r={32} fill="#8a5628" stroke={INK} strokeWidth={4} /><rect x={239} y={232} width={18} height={60} rx={8} fill="#ffe2a0" stroke={INK} strokeWidth={4} />
  <g transform={`translate(${near + tr} ${-near * 0.5 + tr * 0.6})`}><path d="M-80,560 L70,330 L150,392 L30,700 H-80Z" fill="#2f9e63" stroke={INK} strokeWidth={5} /><path d="M-80,620 L96,372 L150,392 L30,700 H-80Z" fill="#1b5f4c" opacity={0.8} /><path d="M58,336 L82,308 L168,374 L146,404Z" fill="#38b373" stroke={INK} strokeWidth={4} />
    <path d="M88,318 C96,268 130,250 166,262 L192,300 C196,340 184,372 160,382 Z" fill="#f0ae86" stroke={INK} strokeWidth={4.5} /><path d="M96,322 C120,350 150,356 180,346 L160,382Z" fill="#c0705f" opacity={0.7} /><Finger x={148} y={272} l={92} w={27} r={-9} nail /><Finger x={158} y={336} l={56} w={26} r={-4} /><Finger x={150} y={360} l={52} w={24} r={-2} /><Finger x={128} y={298} l={104} w={29} r={2} nail /></g>
  </Cam><Dust t={t} n={18} o={0.4} /></Tall>;};
const FAST = Array.from({length: 14}).map((_, i) => 0.05 + i * 0.27 - i * i * 0.0085);
const S8: Shot = (p) => {const {t, u} = p; const h = hit(u, FAST, 70, 11) * (0.7 + u * 0.5); return <Tall light={WARM}><Cam p={p} a={1.05} b={1.3} x={210} y={330} sh={h * 1.6}><Hall t={t} shake={h} /><At x={104 - ease(u, 0, 1.4, 0, 14)} y={690} s={1.85}><Person who="you" near="shrug" far="shrug" lean={-6} walk={-u * 7} stride={0.5} f={{wide: 1, mouth: 'open', brow: 0, look: 0.6, lit: 1}} breathe={sin(t * 6) * 0.8} /></At></Cam><Dust t={t} n={26} o={0.7} /></Tall>;};
const S9: Shot = (p) => {const {t, u} = p; const now = u > 1.68; return <Tall ui={now ? <Msg u={u} at={1.68} y={86} lines={['NOW!']} red={0} /> : <Msg u={u} at={0.05} lines={['HIDE UNDER', 'THE BED']} />}><Cam p={p} a={now ? 1.35 : 1} b={now ? 1.42 : 1.1} y={380} sh={now ? hit(u, [1.68]) * 5 : 0}><g filter="url(#blur6)" transform="translate(-40 -40) scale(1.25)"><Hall t={t} shake={hit(u % 0.24, [0], 70, 9)} /></g><Glow id="f9" x={330} y={520} r={300} c="#4fe8ff" o={0.9} /><Big who="you" t={t} x={150} y={396} s={5.2} f={{wide: 1, blink: blinkAt(u, 0.9), mouth: now ? 'open' : 'small', look: now ? -0.8 : 0.4, lit: 1, reflect: true}} /></Cam></Tall>;};
const Bedroom: React.FC<{t: number; dx?: number}> = ({t, dx = 0}) => (<g transform={`translate(${dx} 0)`}>
  <defs><linearGradient id="bw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1b1448" /><stop offset="1" stopColor="#3a2c7a" /></linearGradient><linearGradient id="bf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4a3158" /><stop offset="1" stopColor="#1a1030" /></linearGradient></defs>
  <rect x={-200} y={-60} width={800} height={520} fill="url(#bw)" />{Array.from({length: 18}).map((_, i) => <path key={i} d={`M${-190 + i * 44},-60 V450`} stroke="#5344a0" strokeWidth={9} opacity={0.18} />)}
  <rect x={36} y={90} width={116} height={164} fill="#6f8fe0" stroke={INK} strokeWidth={5} /><rect x={42} y={96} width={104} height={152} fill="#20307a" /><circle cx={116} cy={134} r={17} fill="#e8ecff" /><path d="M94,96 V248 M42,172 H146" stroke={INK} strokeWidth={5} /><path d="M20,76 H168 L158,266 Q140,170 132,84 H56 Q48,180 28,266Z" fill="#7a2f5a" stroke={INK} strokeWidth={4} />
  <g transform="translate(236 150)"><rect width={64} height={80} fill="#e0a84a" stroke={INK} strokeWidth={4} /><rect x={8} y={8} width={48} height={64} fill="#2a6f8a" /><path d="M8,60 l16,-22 l12,12 l10,-14 l10,24 v12 H8Z" fill="#1f4f5a" /></g>
  <path d="M-200,450 H600 V720 H-200Z" fill="url(#bf)" />{[480, 520, 574].map((y) => <path key={y} d={`M-200,${y} H600`} stroke={INK} strokeWidth={2.4} opacity={0.5} />)}<path d="M60,452 L150,452 L250,640 L20,640Z" fill="#8fa8ff" opacity={0.13} />
</g>);
const Bed: React.FC = () => (<g><rect x={352} y={286} width={28} height={250} rx={8} fill="#6e3f4e" stroke={INK} strokeWidth={4} /><path d="M104,470 H372 V532 H104Z" fill="#0a061c" /><rect x={92} y={430} width={282} height={44} rx={6} fill="#8a4f52" stroke={INK} strokeWidth={4} /><rect x={96} y={470} width={16} height={66} fill="#6e3f4e" stroke={INK} strokeWidth={4} /><path d="M96,432 V398 Q100,376 128,376 H372 V432Z" fill="#e8e4fa" stroke={INK} strokeWidth={4} /><path d="M92,446 V392 Q96,366 130,368 H292 Q304,400 298,454 Q250,440 216,456 Q170,440 140,458 Q112,444 92,446Z" fill="#3a5fb8" stroke={INK} strokeWidth={4} /><path d="M112,392 Q190,376 284,390" stroke="#7fa4f0" strokeWidth={5} fill="none" opacity={0.7} /><rect x={296} y={344} width={66} height={36} rx={15} fill="#fff" stroke={INK} strokeWidth={4} /></g>);
const S10: Shot = (p) => {const {t, u} = p; const ph = u * 17; return <Tall><g transform="translate(0 0)"><Bedroom t={t} dx={90 - u * 330} /><g transform={`translate(${430 - u * 330} 0)`}><Bed /></g></g><Glow id="r1" x={210} y={440} r={190} c="#4fe8ff" o={0.45} /><At x={150 + u * 26} y={574 - Math.abs(sin(ph)) * 9} s={1.72}><Person who="you" near="run" far="run" lean={13} walk={ph} stride={1.1} f={{wide: 0.8, mouth: 'open', look: 0.6, lit: 1}} /></At>
  {Array.from({length: 12}).map((_, i) => {const x = 380 - ((u * 900 + rnd(i) * 520) % 520); return <path key={i} d={`M${x},${80 + rnd(i + 9) * 480} h${50 + rnd(i + 4) * 60}`} stroke="#dff6ff" strokeWidth={2.6} opacity={0.35} strokeLinecap="round" />;})}</Tall>;};
const S11: Shot = (p) => {const {t, u} = p; const k = ease(u, 0, 0.75, 0, 1, Easing.out(Easing.cubic)); return <Tall><Cam p={p} a={1.02} b={1.22} x={230} y={490}><Bedroom t={t} /><rect x={104} y={470} width={262} height={66} fill="#0a061c" />
  <g transform={`translate(${-60 + k * 345} 508) rotate(84) translate(0 -20) scale(1.08)`}><g transform="rotate(4)"><Person who="you" near={[[4, 18], [-3, -30]]} far={[[0, 18], [-14, -32]]} f={{wide: 1, mouth: 'flat', lit: 0.6}} /></g></g>
  <Bed />{u < 0.9 && Array.from({length: 8}).map((_, i) => <circle key={i} cx={-20 + k * 200 - i * 17} cy={534 - rnd(i) * 14 * (1 + u * 2)} r={(4 + rnd(i + 3) * 8) * (0.6 + u)} fill="#cfc4ff" opacity={0.4 * (1 - u / 0.9)} />)}
  <Glow id="ug" x={240} y={502} r={90} c="#4fe8ff" o={0.7 * k} /></Cam><Dust t={t} n={20} /></Tall>;};
const S12: Shot = (p) => {const {t, u} = p; return <Tall><Cam p={p} a={1.02} b={1.14} y={380}><UnderBed t={t} /><Glow id="g12" x={280} y={480} r={270} c="#4fe8ff" o={0.75} /><Big who="you" t={t} br={0.2} x={150} y={372} s={4.3} f={{wide: 1, mouth: 'flat', blink: blinkAt(u, 0.9), look: 0.2, lit: 1, reflect: true}} /><Lying t={t} /></Cam><Dust t={t} n={26} o={0.7} /></Tall>;};
const FrontDoor: React.FC<{sh: number}> = ({sh}) => (<g><rect x={218} y={-80} width={260} height={660} fill="#5a5486" stroke={INK} strokeWidth={4} />{Array.from({length: 15}).map((_, i) => <path key={i} d={`M220,${-60 + i * 44} H480`} stroke="#3c376a" strokeWidth={3} />)}<rect x={236} y={150} width={150} height={416} fill="#241a44" stroke={INK} strokeWidth={4} /><g transform={`translate(${sh * 2} 0)`}><rect x={246} y={162} width={140} height={402} fill="#8a3a4c" stroke={INK} strokeWidth={4} />{[180, 372].map((y) => <rect key={y} x={262} y={y} width={110} height={160} fill="#5e2740" stroke={INK} strokeWidth={3} />)}<circle cx={262} cy={356} r={9} fill="#e0a84a" stroke={INK} strokeWidth={3} /></g><path d="M196,120 H440 L440,150 H210Z" fill="#3a2c5e" stroke={INK} strokeWidth={4} /><g><rect x={214} y={196} width={16} height={26} rx={4} fill="#ffe6a8" stroke={INK} strokeWidth={3} /></g></g>);
const POUND = Array.from({length: 20}).map((_, i) => 0.1 + i * 0.235);
const S13: Shot = (p) => {const {t, u} = p; const h = hit(u, POUND, 60, 12); const q = (k: number) => 0.5 + 0.5 * Math.cos(((u - 0.1) / 0.47 + k) * 2 * Math.PI); const z = u > 2.28; const arm = (v: number): [[number, number], [number, number]] => [[6 + 8 * v, 34 + 4 * v], [18 + 22 * v, 4 + 14 * v]]; return <Tall light={WARM}><Cam p={p} a={z ? 1.42 : 1} b={z ? 1.56 : 1.12} x={190} y={300} sh={h * 1.2}><Porch t={t} /><FrontDoor sh={h} /><Glow id="g13" x={220} y={208} r={260} c="#ffc46a" o={0.65} /><At x={152} y={606} s={1.86}><Person who="mom" near={arm(q(0))} far={arm(q(0.5))} lean={4 + q(0) * 3} f={{mouth: Math.floor(u * 7) % 3 ? 'open' : 'sad', brow: -0.6, wide: 0.6, lit: 1}} /></At><Rain2 t={t} o={0.5} /></Cam></Tall>;};
const S14: Shot = (p) => {const {t, u} = p; return <Tall light={WARM}><Cam p={p} a={1.05} b={1.25} y={340} sh={sin(u * 40) * 1.2}><Porch t={t} /><Glow id="g14" x={330} y={200} r={330} c="#ffb347" o={0.8} /><Big who="mom" t={t} x={150} y={350} s={5.7} tears f={{mouth: 'open', brow: -0.4, wide: 1, look: 0.4, lit: 1}} tilt={-3 + sin(u * 9) * 2} /><Rain2 t={t} o={0.5} /></Cam></Tall>;};
const S14b: Shot = (p) => {const {t, u} = p; const f = 0.5 + 0.5 * ease(u, 0.15, 0.5, 0, 1); return <Tall light={WARM}><Cam p={p} a={1} b={1.7} x={236} y={252}><Porch t={t} />
  <path d="M40,250 L190,96 L350,250Z" fill="#2a2150" stroke={INK} strokeWidth={5} /><path d="M66,246 H326 V560 H66Z" fill="#4a4478" stroke={INK} strokeWidth={5} />{Array.from({length: 12}).map((_, i) => <path key={i} d={`M66,${268 + i * 25} H326`} stroke="#332d5e" strokeWidth={2.4} />)}
  <rect x={96} y={278} width={62} height={78} fill="#141036" stroke={INK} strokeWidth={5} /><path d="M127,278 V356 M96,317 H158" stroke={INK} strokeWidth={4} />
  <g><rect x={204} y={204} width={66} height={96} fill="#2fb4d8" opacity={f} stroke={INK} strokeWidth={5} /><clipPath id="wn"><rect x={206} y={206} width={62} height={92} /></clipPath><g clipPath="url(#wn)"><g transform="translate(238 256) scale(1.25)"><path d="M-22,60 C-24,34 -12,24 -6,20 L6,20 C14,24 24,34 22,60Z M-15,9 C-21,6 -24,-3 -22.5,-10 L-27,-12 L-21,-17 L-24,-24 L-15,-24.5 L-14,-32 L-6,-28.5 L0,-35 L4,-29 L12,-33 L13,-26.5 L21,-26 L18.5,-20 L23,-14 L18.6,-12.5 L19,2 Q10,20 -4,18Z" fill="#07041a" /><circle cx={-3} cy={0} r={2.2} fill="#fff" /><circle cx={9} cy={0} r={2.2} fill="#fff" /></g></g><path d="M200,300 H274 v9 H200Z" fill="#6e6aa8" stroke={INK} strokeWidth={3} /></g>
  <rect x={166} y={410} width={76} height={150} fill="#8a3a4c" stroke={INK} strokeWidth={5} /><circle cx={228} cy={488} r={5} fill="#e0a84a" /><Glow id="gh" x={204} y={396} r={130} c="#ffc46a" o={0.7} /><Rain2 t={t} o={0.5} /></Cam></Tall>;};
const S15: Shot = (p) => {const a = W.at('Good', 28) - (p.t - p.u); const b = W.at('Now stay', 29) - (p.t - p.u); return <Tall><PhoneShot p={p} bg="bed" texts={[{at: a - 0.1, lines: ['GOOD.']}, {at: b - 0.05, lines: ['NOW STAY', 'QUIET.'], red: 1}]} vib={[0.05]} /></Tall>;};
const S16: Shot = (p) => {const {t, u} = p; const k = ease(u, 1.7, 3.6, 0, 1, io); return <Tall><Cam p={p} a={1} b={1.12} x={170} y={390} dx={-k * 44}><UnderBed t={t} gap={0.6} /><Glow id="g16" x={270} y={490} r={250} c="#4fe8ff" o={0.75} /><Glow id="g17" x={440} y={400} r={340} c="#b48cff" o={0.95 * k} /><Big who="you" t={t} br={0.4} x={150} y={372} s={4.3} f={{wide: 0.6 + 0.4 * k, blink: blinkAt(u, 0.8, 2.3), mouth: k > 0.5 ? 'small' : 'flat', look: -0.3 + 1.2 * ease(u, 2.4, 3.0, 0, 1), lit: 1, reflect: true}} /><Lying t={t} /></Cam><Dust t={t} n={30} o={0.8} /></Tall>;};
/** Both of you under the bed. `show` = how lit the other one is. */
const Two: React.FC<{p: P; show: number; grin: number; a: number; b: number; fx?: number}> = ({p, show, grin, a, b, fx = 180}) => {const {t, u} = p; return (<Cam p={p} a={a} b={b} x={fx} y={400}><UnderBed t={t} gap={0.45} />
  <Glow id="gt" x={182} y={478} r={230} c="#4fe8ff" o={0.6} /><Glow id="gu" x={236} y={470} r={200} c="#b48cff" o={0.35 + 0.45 * show} />
  <g><Big who="you" t={t} br={0.3} x={62} y={390} s={2.8} f={{wide: 1, mouth: 'small', look: 0.9, blink: blinkAt(u, 1.6), lit: 0.9}} /><Lying t={t} x={66} s={0.62} y={486} /></g>
  <g><Big who="you" t={t + 9} br={0.2} flip x={298} y={390} s={2.8} f={{wide: 1, mouth: 'flat', look: 0.9, lit: 1}} grin={grin} /><g opacity={0.97 * (1 - show)} transform="translate(298 390) scale(-2.8 2.8)"><path d="M-53,150 V67 C-47,35 -31,28 -15,24 L-15,12 C-24,10 -25,-3 -23.5,-9 L-28,-12 L-22,-17 L-25,-25 L-15.5,-25.5 L-14.5,-33 L-6,-29.5 L0,-36 L4,-30 L12.5,-34 L13.6,-27 L22,-26.6 L19.4,-20 L24,-14 L19.8,-12 L20,2 Q14,18 9,20 L12,25 C25,28 39,35 45,67 V150Z" fill="#0a0620" /></g><Lying t={t} x={294} flip s={0.62} y={486} o={0.12 + 0.88 * show} /></g></Cam>);};
const S17: Shot = (p) => <Tall><Two p={p} show={0} grin={0} a={1.0} b={1.14} fx={230} /><Dust t={p.t} n={26} /></Tall>;
const S18: Shot = (p) => {const f = W.at('They have your', 39) - (p.t - p.u); const k = p.u < f ? ease(p.u, 0, f, 0, 0.32) : ease(p.u, f, f + 0.25, 0.32, 1); return <Tall><Two p={p} show={k} grin={0} a={1.2} b={1.42} fx={300} /><Dust t={p.t} n={26} /></Tall>;};
const S19: Shot = (p) => {const {t, u} = p; const g = ease(u, 0.08, 0.6, 0, 1, Easing.inOut(Easing.cubic)); return <Tall light={['#b48cff', '#efe2ff']}><Cam p={p} a={1} b={1.18} y={380}><UnderBed t={t} gap={0.3} /><Glow id="g19" x={90} y={500} r={300} c="#b48cff" o={0.9} /><Big who="you" t={t} br={0.2} flip x={196} y={360} s={5.5} f={{wide: 1, mouth: 'flat', look: 0, lit: 1, reflect: true}} grin={0.02 + g} tilt={ease(u, 0.1, 1, 0, 9)} /></Cam><Dust t={t} n={26} /></Tall>;};
const S20: Shot = (p) => <Tall light={['#b48cff', '#efe2ff']}><PhoneShot p={p} bg="bed" texts={[{at: -1, lines: ['TO:', 'THE NEXT ONE'], red: 1}]} typing={{at: 0.1, s: "DON'T OPEN IT"}} /></Tall>;

type Row = [string, Shot, ([string | number, string, number, number?])[]?];
const ROWS: Row[] = [
  ['If you get', S1, [[0.12, 'phone-buzz.wav', 0.5], [1.25, 'phone-buzz.wav', 0.5]]],
  ['do exactly', S2, [[0.5, 'pep-sound-3', 0.35]]],
  ["Don't open", S3, [[0.05, 'phone-buzz.wav', 0.5]]],
  ['Knock', S4, [[0.08, 'impact-wood-medium-000', 0.9], [0.7, 'impact-wood-medium-000', 0.9]]],
  ["It's Mom", S5],
  ['Buzz', S6, [[0.05, 'phone-buzz.wav', 0.55]]],
  ['Your hand', S7, [[0.6, 'metal-latch', 0.4]]],
  ['The knocking', S8, FAST.filter((x) => x < 1.4).map((x) => [x, 'impact-wood-medium-000', 0.6 + x * 0.2] as [number, string, number])],
  ['Buzz', S9, [[0.05, 'phone-buzz.wav', 0.55], [1.68, 'low-sting.wav', 0.35]]],
  ['You run', S10, [[0, 'whoosh-fast.wav', 0.5]]],
  ['You slide', S11, [[0.05, 'cloth-2', 0.9]]],
  ['You hold', S12, [[0.15, 'heartbeat.wav', 0.8], [0.85, 'heartbeat.wav', 0.8]]],
  ['Outside', S13, POUND.filter((x, i) => i % 2 === 0 && x < 4).map((x) => [x, 'impact-wood-medium-000', 0.38, 0.8] as [number, string, number, number])],
  ['Get out', S14],
  ["It's in", S14b, [[0.1, 'low-sting.wav', 0.6]]],
  ['Buzz', S15, [[0.05, 'phone-buzz.wav', 0.5]]],
  ['You stare', S16, [[0.3, 'heartbeat.wav', 0.6], [1.5, 'heartbeat.wav', 0.6], [2.7, 'heartbeat.wav', 0.75]]],
  ["There's a", S17, [[0.1, 'switch-on', 0.5]]],
  ["Somebody's", S18, [['They have', 'low-sting.wav', 0.75]]],
  ['They smile', S19, [[0.15, 'phase-jump-2', 0.25]]],
  ['they start', S20, Array.from({length: 7}).map((_, i) => [0.14 + i * 0.155, 'click-8bit', 0.3, 1 + (i % 3) * 0.08] as [number, string, number, number])],
  ['If you get', S1, [[0.12, 'phone-buzz.wav', 0.4]]],
];
let prev = -1;
export const CUTS = ROWS.map(([ph, C, sfx = []], i) => {const start = i ? W.at(ph, prev + 0.4) - 0.08 : 0; prev = i ? start : 0; return {start, C, sfx, name: ph};});
export const TEXT_SECONDS = 46.6;
export const TextShort: React.FC<{voice?: string}> = ({voice}) => {
  const {fps} = useVideoConfig(); const t = useCurrentFrame() / fps;
  let i = CUTS.length - 1; while (i > 0 && t < CUTS[i].start - 1e-6) i--;
  const {C, start} = CUTS[i]; const d = (CUTS[i + 1]?.start ?? TEXT_SECONDS) - start;
  return (<AbsoluteFill style={{background: '#0a0620'}}><C key={i} t={t} u={t - start} d={d} />
    {CUTS.flatMap((c, n) => c.sfx.map(([a, f, v, r = 1], k) => <Audio key={`${n}-${k}`} src={staticFile(`sfx/${f.includes('.') ? f : `${f}.mp3`}`)} from={Math.round((typeof a === 'number' ? c.start + a : W.at(a, c.start)) * fps)} volume={v * 0.48} playbackRate={r} />))}
    {voice && <Audio src={staticFile(voice)} volume={0.88} />}</AbsoluteFill>);
};

/** Vertical cover. Words and faces stay in the middle, clear of cropping and buttons. */
export const TextCover: React.FC = () => (
  <AbsoluteFill style={{background: '#0a0620'}}><Tall>
    <g transform="translate(-150 -60) scale(1.42)"><Hall t={1.2} /></g>
    <Glow id="cv1" x={262} y={330} r={210} c="#ff4a5e" o={0.6} />
    <g transform="translate(272 336) scale(-3.5 3.5)"><path d="M-53,150 V67 C-47,35 -31,28 -15,24 L-15,12 C-24,10 -25,-3 -23.5,-9 L-28,-12 L-22,-17 L-25,-25 L-15.5,-25.5 L-14.5,-33 L-6,-29.5 L0,-36 L4,-30 L12.5,-34 L13.6,-27 L22,-26.6 L19.4,-20 L24,-14 L19.8,-12 L20,2 Q14,18 9,20 L12,25 C25,28 39,35 45,67 V150Z" fill="#07041a" stroke="#ff5a6c" strokeWidth={0.9} /><circle cx={-1} cy={-1} r={2.7} fill="#fff" /><circle cx={11} cy={-1} r={2.5} fill="#fff" /><path d="M-9,8 Q4,20 14,7 Q4,13 -9,8Z" fill="#fff" /></g>
    <Glow id="cv2" x={190} y={560} r={240} c="#4fe8ff" o={0.85} />
    <Big who="you" t={0} x={122} y={420} s={4.5} f={{wide: 1, mouth: 'small', look: 0.9, brow: 0.1, lit: 1, reflect: true}} tilt={-4} />
    <g transform="translate(24 88) rotate(-3)"><rect x={4} y={7} width={300} height={132} rx={20} fill="#05030f" opacity={0.7} /><rect width={300} height={132} rx={20} fill="#eafcff" stroke={INK} strokeWidth={5} /><g {...PF}><text x={20} y={32} fontSize={14} fill="#2a7f9a">FROM: YOU</text><text x={20} y={76} fontSize={36} fill={INK}>DON'T</text><text x={20} y={119} fontSize={36} fill="#d92a44">OPEN IT</text></g></g>
  </Tall></AbsoluteFill>
);
