// Hindi Short: which state has the most soldiers. Map: @svg-maps/india (CC BY 4.0, Victor Cazanave).
import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, rnd} from '../frank/FrankSample';
import {HEADS, INK, OUTFITS, Person, type Arm, type Face} from '../frank/people';
import {pop} from '../frank/kit';
import aligned from './army-aligned.json';
import {Tall} from './kit';
import {Big, Glow} from './text';
import india from './india.json';

type StateShape = {id: string; name: string; d: string; b: number[]};
export const STATES = india as StateShape[];
const LAND = STATES.map((s) => s.d).join(' ');
const ST = Object.fromEntries(STATES.map((s) => [s.id, s]));
HEADS.soldier = {...HEADS.sam, skin: '#b9774f', skinSh: '#7d4a3a', hair: '#221a22', hairHi: '#3d3040', brow: '#1d1418', iris: '#3a2418', glasses: false};
OUTFITS.soldier = {top: '#5f7040', sh: '#39482d', hi: '#74874c', pants: '#54643a', pantsSh: '#324028', kind: 'plain' as 'suit', shoe: '#1a1418'};
const PF = {fontFamily: 'PressStart'};
const sin = Math.sin;

/** Olive uniform, green beret, moustache. No real regiment badge. Origin = head centre, feet 178 below. */
export const Soldier: React.FC<{t: number; f?: Face; near?: Arm; walk?: number; stride?: number; lit?: number}> = ({t, f = {}, near = 'down', walk = 0, stride = 0, lit = 1}) => {
  const br = sin(t * 2.2) * 0.8;
  return (<g><Person who="soldier" f={f} near={near} walk={walk} stride={stride} breathe={br} lit={lit}>
    <path d="M-9,23 L3,34 L10,24 L14,31 L5,43 L-13,31Z" fill="#74874c" stroke={INK} strokeWidth={1.2} />
    <path d="M4,42 V90" stroke={INK} strokeWidth={1} opacity={0.6} />
    <path d="M-13,48 h12 v13 h-12Z M7,48 h7 v13 h-7Z" fill="#6b7d46" stroke={INK} strokeWidth={1.1} /><path d="M-13,52 h12 M7,52 h7" stroke={INK} strokeWidth={0.9} />
    <path d="M-23,80 L15,80 L15,87 L-23,87Z" fill="#2a2119" stroke={INK} strokeWidth={1.2} /><rect x={-1} y={79} width={9} height={9} rx={1.4} fill="#e0b04a" stroke={INK} strokeWidth={1.1} />
    <path d="M7,44 h7 v3 h-7Z" fill="#ff9933" /><path d="M7,45 h7 v1 h-7Z" fill="#fff" /><path d="M7,46 h7 v1 h-7Z" fill="#2f9e4f" />
  </Person>
    <g transform={`translate(0 ${br * 0.7})`}>
      <path d="M4,11.4 Q9.6,8.8 15.6,11.2 Q12,14 9.6,12.2 Q7,14.2 4,11.4Z" fill="#221a22" />
      <path d="M-18,-10 C-24,-15 -25,-25 -15,-29 C-4,-34 12,-34 19,-26 C23,-21 21,-14 19,-9.6 C8,-14.6 -7,-14.6 -18,-10Z" fill="#34563a" stroke={INK} strokeWidth={1.6} /><path d="M-18,-10 C-24,-15 -25,-25 -15,-29 C-19,-22 -16,-15 -9,-13.2Z" fill="#213a2b" />
      <path d="M-18,-10 C-7,-14.6 8,-14.6 19,-9.6 L18.6,-6.6 C8,-11.4 -7,-11.4 -17.4,-6.8Z" fill="#1c1a1e" stroke={INK} strokeWidth={0.8} />
      <circle cx={9} cy={-19} r={3.5} fill="#f0c04a" stroke={INK} strokeWidth={1} /><path d="M7,-31 C15,-31 20,-26 20.4,-19" fill="none" stroke="#7fa56a" strokeWidth={1.6} opacity={0.8} />
      {near === SALUTE && <g transform="translate(1.5 -3.5)"><path d="M13,2 L22,3 L23,-6 C22,-11 13,-16 7,-16.4 C3,-16.4 3,-13 6,-12.4 L13,-8.4Z" fill="#b9774f" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" /><path d="M8,-13.8 L17,-8.6" stroke="#7d4a3a" strokeWidth={0.9} /></g>}
    </g></g>);
};
export const SALUTE: Arm = [[17, 40], [18, -5]];

/** The whole country as a raised table map. `on` lifts one state (0..1 = `up`). */
export const India: React.FC<{t: number; x: number; y: number; z: number; cy?: number; on?: string; up?: number; done?: string[]}> = ({t, x, y, z, cy = 250, on, up = 1, done = []}) => {
  const h = 12 * up / Math.sqrt(z);
  // only what the camera can see
  const seen = STATES.filter(({b: [bx, by, bw, bh]}) => {const X = 180 + (bx - x) * z, Y = cy + (by - y) * z * 0.94; const m = 40; return X < 360 + m && X + bw * z > -m && Y < 640 + m && Y + bh * z * 0.94 > -m;});
  const land = seen.length === STATES.length ? LAND : seen.map((q) => q.d).join('');
  return (<g transform={`translate(180 ${cy}) scale(${z} ${z * 0.94}) translate(${-x} ${-y})`}>
    <defs><path id="land" d={land} /></defs><use href="#land" fill="#3fc8ff" opacity={0.16} stroke="#5fd8ff" strokeWidth={16 / z + 4} strokeLinejoin="round" />
    {[7, 4, 1.5].map((k) => <use key={k} href="#land" transform={`translate(0 ${k * 1.5})`} fill={k > 5 ? '#0d0a26' : '#221a4c'} stroke={k > 5 ? '#0d0a26' : '#221a4c'} strokeWidth={1.6} />)}
    {seen.map((s) => {const i = STATES.indexOf(s); const d = done.includes(s.id); return <path key={s.id} d={s.d} fill={d ? '#8a5a34' : ['#3f4f96', '#46459a', '#385a94', '#4e4a9e'][i % 4]} stroke={d ? '#ffcf7a' : '#8fa4f0'} strokeWidth={1.5 / Math.sqrt(z)} strokeLinejoin="round" />;})}
    {on && up > 0.01 && (<g>
      <path d={ST[on].d} transform="translate(0 4)" fill="#05030f" opacity={0.55} stroke="#05030f" strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 4}).map((_, k) => <path key={k} d={ST[on].d} transform={`translate(0 ${-h * (k / 4)})`} fill={k ? '#a8541c' : '#6e3014'} stroke={k ? '#a8541c' : '#6e3014'} strokeWidth={0.5} />)}
      <path d={ST[on].d} transform={`translate(0 ${-h})`} fill="url(#gold)" stroke="#fff0b8" strokeWidth={2.2 / Math.sqrt(z)} strokeLinejoin="round" opacity={0.96 + 0.04 * sin(t * 4)} />
    </g>)}
  </g>);
};

/** Gold item box centred on x. */
const Tag: React.FC<{x: number; y: number; size: number; c?: string; children: string}> = ({x, y, size, c = '#fff3d6', children}) => {
  const w = children.length * size + 26; const h = size + 24;
  return (<g transform={`translate(${x - w / 2} ${y})`}><rect y={4} width={w} height={h} rx={5} fill="#05030f" opacity={0.6} /><rect width={w} height={h} rx={5} fill="#f5c542" stroke={INK} strokeWidth={2} /><rect x={4} y={4} width={w - 8} height={h - 8} rx={3} fill="#1d1232" /><text x={13} y={h / 2 + size / 2} fontSize={size} fill={c} {...PF}>{children}</text></g>);
};


type W1 = {word: string; start: number};
const WORDS = aligned.words as W1[];
const clean = (w: string) => w.replace(/[।.,?!]/g, '');
/** Start of the first `word` at or after `after` seconds. */
const at = (word: string, after = 0) => {const w = WORDS.find((x) => x.start >= after - 0.02 && clean(x.word) === word); if (!w) throw new Error(`${word} after ${after}`); return w.start;};

const Snow: React.FC<{t: number; n?: number}> = ({t, n = 60}) => <g>{Array.from({length: n}).map((_, i) => {const q = 0.6 + rnd(i) * 1.6; return <circle key={i} cx={(rnd(i + 90) * 400 + sin(t + i) * 9 + t * 8 * q) % 400 - 20} cy={(rnd(i + 40) * 660 + t * 34 * q) % 660 - 10} r={q} fill="#fff" opacity={0.75} />;})}</g>;
const RainT: React.FC<{t: number}> = ({t}) => <g stroke="#bfe0ff" strokeWidth={1.3} opacity={0.45}>{Array.from({length: 80}).map((_, i) => {const y = (rnd(i + 3) * 700 + t * (520 + rnd(i) * 200)) % 700 - 30; const x = (rnd(i + 55) * 460 - y * 0.18 + 460) % 460 - 30; return <path key={i} d={`M${x},${y} l-4,20`} />;})}</g>;
const Birds: React.FC<{t: number; y?: number}> = ({t, y = 398}) => <g fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round">{[0, 1, 2, 3].map((i) => {const x = (120 + i * 26 + t * 16) % 420 - 20; const f = 3 + 3 * sin(t * 9 + i * 2); return <path key={i} d={`M${x - 7},${y + i % 2 * 9 - f} Q${x - 3},${y + i % 2 * 9 - f} ${x},${y + i % 2 * 9} Q${x + 3},${y + i % 2 * 9 - f} ${x + 7},${y + i % 2 * 9 - f}`} />;})}</g>;
type L = React.FC<{t: number}>;
const O = {stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' as const};
const Hill: React.FC<{c: string; y?: number; a?: number}> = ({c, y = 452, a = 14}) => <path d={`M-20,${y + 8} C60,${y - a} 130,${y + a} 210,${y} S330,${y - a} 390,${y + 6} V640 H-20Z`} fill={c} {...O} />;
const Peaks: L = () => (<g>
  <path d="M-10,470 L40,392 L74,430 L128,366 L176,428 L222,384 L268,436 L334,362 L380,440 V640 H-10Z" fill="#3b3f86" {...O} />
  <path d="M40,392 L22,420 L36,414 L46,426 L56,412Z M128,366 L100,400 L118,394 L130,410 L142,396 L154,400Z M222,384 L202,406 L218,402 L228,412 L240,404Z M334,362 L306,400 L324,392 L334,408 L346,394 L360,404Z" fill="#eaf4ff" />
  <path d="M-10,520 L60,466 L110,494 L190,452 L262,498 L330,460 L372,488 V640 H-10Z" fill="#27285f" {...O} /></g>);
const Palm: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-3,0 Q4,-34 -2,-66 L3,-66 Q10,-32 5,0Z" fill="#7a4e34" {...O} />{[-150, -110, -60, -20, 20, 200].map((r, i) => <path key={i} transform={`translate(0 -66) rotate(${r + sin(t * 1.6 + i) * 4})`} d="M0,0 Q16,-12 34,2 Q18,-2 0,4Z" fill={i % 2 ? '#2f8a58' : '#3fa76a'} stroke={INK} strokeWidth={1.4} />)}</g>);
const Temple: L = ({t}) => (<g><Hill c="#2b6b58" y={462} />
  <g transform="translate(140 474)">{[0, 1, 2, 3, 4, 5, 6].map((i) => {const w = 62 - i * 7; return <g key={i}><rect x={-w / 2} y={-14 - i * 14} width={w} height={14} fill={['#e0894a', '#d9a04a', '#c9685a', '#5aa39a', '#e0894a', '#d9a04a', '#c9685a'][i]} {...O} strokeWidth={1.4} />{Array.from({length: Math.floor(w / 9)}).map((_, k) => <rect key={k} x={-w / 2 + 4 + k * 9} y={-11 - i * 14} width={4} height={8} fill="#5e2c3a" />)}</g>;})}<path d="M-11,-98 Q0,-114 11,-98Z" fill="#f0c04a" {...O} strokeWidth={1.4} /><rect x={-8} y={-18} width={16} height={18} fill="#2a1838" /></g>
  <Palm x={338} y={478} s={1.25} t={t} /><Palm x={206} y={470} s={0.8} t={t + 2} /></g>);
const Bridge: L = ({t}) => (<g><rect x={-10} y={436} width={390} height={210} fill="#3a74a8" />{Array.from({length: 16}).map((_, i) => <path key={i} d={`M${(rnd(i) * 420 + t * 12) % 420 - 30},${446 + rnd(i + 9) * 70} h${16 + rnd(i) * 20}`} stroke="#bfe6ff" strokeWidth={1.8} opacity={0.5} />)}
  <g fill="none" stroke={INK} strokeWidth={7}><path d="M-10,434 H380 M146,452 V366 M326,452 V366 M-10,420 Q90,414 146,368 Q236,452 326,368 Q350,396 380,408" /></g>
  <g fill="none" stroke="#b9c6d8" strokeWidth={3.4}><path d="M-10,434 H380 M146,452 V366 M326,452 V366 M-10,420 Q90,414 146,368 Q236,452 326,368 Q350,396 380,408" /></g>
  <path d={Array.from({length: 17}).map((_, i) => {const x = 158 + i * 9.7; const q = (x - 236) / 90; return `M${x},434 V${410 - 42 * (1 - Math.abs(q)) * -0.05 - 38 * q * q + 2}`;}).join(' ')} stroke="#b9c6d8" strokeWidth={1.4} />
  <rect x={(t * 34) % 440 - 40} y={424} width={26} height={9} rx={2} fill="#ffcf3f" {...O} strokeWidth={1.3} /></g>);
const Pines: L = ({t}) => (<g><path d="M-10,450 L60,388 L118,430 L190,374 L262,428 L332,370 L380,420 V640 H-10Z" fill="#4a7a92" {...O} /><path d="M190,374 L172,392 L188,390 L198,398 L208,390Z M332,370 L312,390 L330,386 L340,396 L352,388Z" fill="#eaf4ff" /><Hill c="#2a5d56" y={450} a={18} />
  {Array.from({length: 13}).map((_, i) => {const x = 6 + i * 29; const y = 462 + 9 * sin(i * 2.1); const w = 0.8 + rnd(i) * 0.45; return <g key={i} transform={`translate(${x} ${y}) scale(${w}) rotate(${sin(t * 1.4 + i) * 1.2})`}><rect x={-2.5} y={-6} width={5} height={8} fill="#5a3a2e" /><path d="M0,-52 L11,-32 H6 L15,-17 H8 L18,-3 H-18 L-8,-17 H-15 L-6,-32 H-11Z" fill="#1f7a56" {...O} strokeWidth={1.6} /><path d="M0,-50 L-9,-33 H-5 L-13,-18 H-6 L-16,-4 H-4Z" fill="#14523f" /></g>;})}
  {[0, 1, 2].map((i) => <ellipse key={i} cx={(i * 170 + t * 10) % 520 - 80} cy={426 + i * 18} rx={90} ry={9} fill="#e8f6ff" opacity={0.26} />)}</g>);
const Field: React.FC<{t: number; c: string; stalk: string; tip: string; tractor?: boolean}> = ({t, c, stalk, tip, tractor}) => (<g><Hill c={c} y={444} a={8} />
  {tractor && <g transform={`translate(${(t * 13) % 260 + 120} ${444 + sin(t * 22) * 0.6})`}><rect x={-14} y={-26} width={16} height={18} fill="#9fd8ff" {...O} /><rect x={-16} y={-14} width={40} height={14} rx={2} fill="#e2574c" {...O} /><circle cx={-8} cy={0} r={10} fill="#2a2030" {...O} /><circle cx={-8} cy={0} r={4} fill="#f0c04a" /><circle cx={18} cy={3} r={6.5} fill="#2a2030" {...O} /><path d="M18,-14 V-24" stroke={INK} strokeWidth={3} /></g>}
  {Array.from({length: 60}).map((_, i) => {const x = i * 6.4 - 8; const y = 468 + (i % 3) * 9; const b = sin(t * 1.9 + x * 0.05) * 4; return <g key={i}><path d={`M${x},${y + 16} Q${x},${y - 6} ${x + b},${y - 16}`} stroke={stalk} strokeWidth={2} fill="none" /><ellipse cx={x + b} cy={y - 20} rx={2.6} ry={5.4} fill={tip} stroke={INK} strokeWidth={0.8} /></g>;})}</g>);
const Wheat: L = ({t}) => <Field t={t} c="#c08a38" stalk="#d9a94a" tip="#ffd766" tractor />;
const Mustard: L = ({t}) => <Field t={t} c="#5f8a3a" stalk="#4c9a48" tip="#ffe23f" />;
const Ganga: L = ({t}) => (<g><circle cx={128} cy={420} r={36} fill="#ffe08a" /><circle cx={128} cy={420} r={90} fill="url(#warm)" /><rect x={-10} y={430} width={390} height={210} fill="#c9685a" />{Array.from({length: 18}).map((_, i) => <path key={i} d={`M${128 - 40 + rnd(i) * 70 + sin(t * 2 + i) * 6},${436 + i * 5} h${14 + rnd(i + 4) * 26}`} stroke="#ffe9a8" strokeWidth={2.2} opacity={0.75} />)}
  <g transform={`translate(${340 - t * 5 % 60} ${438 + sin(t * 1.6) * 1.4}) rotate(${sin(t * 1.3) * 1.5})`}><path d="M-34,0 Q0,16 34,0 L26,12 Q0,20 -26,12Z" fill="#5a3040" {...O} /><path d="M-4,0 V-46 L22,-6 H-4" fill="#f7e6c8" {...O} /></g><Birds t={t} y={384} /></g>);
const Camel: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {const w = (k: number) => sin(t * 4 + k) * 6; return (<g transform={`translate(${x} ${y + Math.abs(sin(t * 4)) * -1.2})`} strokeLinejoin="round"><g stroke={INK} strokeWidth={7} strokeLinecap="round">{[-14, -10, 12, 16].map((q, i) => <path key={q} d={`M${q},0 L${q + w(i * 1.7)},27`} />)}</g><g stroke="#c98a4a" strokeWidth={4} strokeLinecap="round">{[-14, -10, 12, 16].map((q, i) => <path key={q} d={`M${q},0 L${q + w(i * 1.7)},27`} />)}</g><path d="M-20,4 C-24,-8 -12,-12 -7,-13 C-4,-28 6,-28 9,-13 C18,-12 22,-10 25,-14 L30,-32 C30,-39 38,-40 45,-35 L45,-31 L36,-30 L32,-8 C28,4 20,6 14,5Z" fill="#dba35c" stroke={INK} strokeWidth={1.8} /><path d="M-8,-12 L10,-12 L13,2 L-10,2Z" fill="#c9364a" stroke={INK} strokeWidth={1.3} /><path d="M-9,-3 H12" stroke="#ffd34d" strokeWidth={2} /><circle cx={37} cy={-35} r={1.1} fill={INK} /></g>);};
const Fort: React.FC<{x: number; y: number; c: string; c2: string}> = ({x, y, c, c2}) => (<g transform={`translate(${x} ${y})`}><path d="M-92,0 V-32 h8 v-6 h8 v6 h8 v-6 h8 v6 h10 V-52 h6 v-6 h7 v6 h7 v-6 h7 v6 h6 v20 h12 v-6 h8 v6 h8 v-6 h8 v6 h8 V-48 h5 v-6 h7 v6 h7 v-6 h7 v6 h5 V0Z" fill={c} {...O} /><path d="M-50,-52 q16.500,-20 33,0Z M39,-48 q15,-18 31,0Z" fill={c2} {...O} strokeWidth={1.6} /><path d="M-6,0 v-16 q8,-10 16,0 v16Z" fill="#3a1c2a" />{[-80, -66, 24, 48, 58, -40, -27].map((q) => <rect key={q} x={q} y={-24} width={4} height={8} fill="#3a1c2a" />)}</g>);
const Desert: L = ({t}) => (<g><circle cx={322} cy={392} r={24} fill="#ffe08a" /><Hill c="#d98a48" y={440} a={16} /><Fort x={190} y={442} c="#e0a55a" c2="#c9743c" /><Hill c="#e8a85a" y={458} a={-12} /><Camel x={128 + t * 7 % 90} y={448} t={t} /></g>);
const HillFort: L = ({t}) => (<g><path d="M-10,480 L70,440 L108,404 H290 L330,436 L380,470 V640 H-10Z" fill="#3f6a4c" {...O} /><path d="M108,404 L92,436 L120,430 L140,452 L170,428 L200,450 L236,426 L262,446 L290,404Z" fill="#6a5a58" stroke={INK} strokeWidth={1.4} /><Fort x={200} y={408} c="#7d6a72" c2="#5e4c5a" /><path d={`M206,360 V338`} stroke={INK} strokeWidth={2.4} /><path d={`M207,338 q9,${-3 + sin(t * 7) * 3} 20,2 l-6,5 l6,5 q-11,${-3 + sin(t * 7 + 1) * 3} -20,0Z`} fill="#ff8a2a" stroke={INK} strokeWidth={1.3} /><Hill c="#2c5540" y={468} a={10} /></g>);
const Taj: L = ({t}) => (<g><Hill c="#6b7a3a" y={452} a={6} /><g transform="translate(232 452)" fill="#fff3e2" {...O}><rect x={-88} y={-8} width={176} height={10} />{[-80, 74].map((x) => <g key={x}><rect x={x} y={-70} width={7} height={62} /><path d={`M${x - 2},-70 q5.500,-12 11,0Z`} /></g>)}<rect x={-44} y={-44} width={88} height={36} /><path d="M-22,-44 C-34,-62 -20,-76 0,-92 C20,-76 34,-62 22,-44Z" /><path d="M-40,-44 q9,-17 18,0Z M22,-44 q9,-17 18,0Z" /><path d="M-10,-8 V-28 Q0,-40 10,-28 V-8Z M-34,-8 V-22 q5,-8 10,0 V-8Z M24,-8 V-22 q5,-8 10,0 V-8Z" fill="#8a6a8a" strokeWidth={1.3} /></g><Birds t={t} y={384} /></g>);

export type Item = {n: number; id: string; name: string; num: number; z: number; land: L; sky: [string, string]; ground: string; front: string; fx?: 'snow' | 'rain'; per: number; t: [number, number, number]};
const I = (n: number, id: string, name: string, num: number, z: number, land: L, sky: [string, string], ground: string, front: string, t: [number, number, number], per: number, fx?: 'snow' | 'rain'): Item => ({n, id, name, num, z, land, sky, ground, front, t, per, fx});
const T9 = at('नंबर', 12.8), T8 = at('नंबर', 16), T7 = at('नंबर', 20), T6 = at('नंबर', 26.8), T5 = at('नंबर', 30.5), T4 = at('नंबर', 37), T3 = at('नंबर', 40.5), T2 = at('नंबर', 44), T10 = at('नंबर', 8);
const nameAt = (w: string, a: number) => at(w, a);
export const ITEMS: Item[] = [
  I(10, 'hp', 'HIMACHAL PRADESH', 48840, 2.3, Peaks, ['#141b52', '#4b62b8'], '#9fb2dd', '#cfdcf5', [T10, nameAt('हिमाचल', T10), at('करीब', T10)], 141, 'snow'),
  I(9, 'tn', 'TAMIL NADU', 51017, 1.5, Temple, ['#0f3a62', '#38a3a5'], '#c98f56', '#e0b070', [T9, nameAt('तमिलनाडु', T9), at('इक्यावन', T9)], 1414),
  I(8, 'wb', 'WEST BENGAL', 54871, 1.35, Bridge, ['#1c2a66', '#6a8ed0'], '#4f7a4a', '#6a9a58', [T8, nameAt('पश्चिम', T8), at('करीब', T8)], 1663),
  I(7, 'ut', 'UTTARAKHAND', 59978, 2.3, Pines, ['#1a3a5e', '#6fb0b8'], '#3f7a55', '#57966a', [T7, nameAt('उत्तराखंड', T7), at('साठ', T7) - 0.5], 168),
  I(6, 'hr', 'HARYANA', 65910, 2.2, Wheat, ['#2a4a8a', '#ffb86a'], '#a87432', '#c9964a', [T6, nameAt('हरियाणा', T6), at('करीब', T6)], 385),
  I(5, 'br', 'BIHAR', 73400, 1.75, Ganga, ['#4a2468', '#ff9a5a'], '#8a5a3c', '#a8744a', [T5, nameAt('बिहार', T5), at('तिहत्तर', T5)], 1418),
  I(4, 'rj', 'RAJASTHAN', 80034, 1.08, Desert, ['#7a2f5a', '#ffb05a'], '#e0a052', '#f0bc70', [T4, nameAt('राजस्थान', T4), at('अस्सी', T4)], 856),
  I(3, 'mh', 'MAHARASHTRA', 84373, 1.15, HillFort, ['#1f2c4a', '#5f7f98'], '#2f5a42', '#3f7050', [T3, nameAt('महाराष्ट्र', T3), at('चौरासी', T3)], 1332, 'rain'),
  I(2, 'pb', 'PUNJAB', 90290, 2.3, Mustard, ['#2467b0', '#a8dcf0'], '#4f8038', '#6a9c46', [T2, nameAt('पंजाब', T2), at('नब्बे', T2)], 307),
  I(1, 'up', 'UTTAR PRADESH', 162724, 1.25, Taj, ['#2a1750', '#e0703f'], '#6b5a34', '#4a3a26', [at('और', 47.3), at('उत्तर', 48), at('लाख', 50) - 0.4], 1228),
];
const comma = (n: number) => {const q = String(n); const h = q.slice(-3); const r = q.slice(0, -3); return r.length > 2 ? `${r.slice(0, -2)},${r.slice(-2)},${h}` : r ? `${r},${h}` : h;};
const view = (it: Item) => {const [x, y, w, h] = ST[it.id].b; return [x + w / 2, y + h / 2, it.z];};
const WIDE = [306, 340, 0.56];
const Num: React.FC<{n: number; k: number; hot?: boolean}> = ({n, k, hot}) => <g transform={`translate(180 72) scale(${k})`}><text y={20} fontSize={46} textAnchor="middle" fill={hot ? '#ff8a3a' : '#ffd34d'} stroke={INK} strokeWidth={9} paintOrder="stroke" {...PF}>{`#${n}`}</text></g>;
const Note: React.FC<{x?: number; y: number; size?: number; children: string}> = ({x = 180, y, size = 9, children}) => <text x={x} y={y} fontSize={size} textAnchor="middle" fill="#fff3d6" stroke={INK} strokeWidth={4} paintOrder="stroke" {...PF}>{children}</text>;
const Pop: React.FC<{u: number; at: number; x: number; y: number; children: React.ReactNode}> = ({u, at: a, x, y, children}) => u < a ? null : <g transform={`translate(${x} ${y}) scale(${pop(u, a)}) translate(${-x} ${-y})`}>{children}</g>;
const Sky: React.FC<{c: [string, string]; t: number}> = ({c, t}) => (<g>
  <defs><linearGradient id="gold" x1="0" x2="0.4" y1="0" y2="1"><stop offset="0" stopColor="#ffe48a" /><stop offset="0.55" stopColor="#ffb13b" /><stop offset="1" stopColor="#f07a2a" /></linearGradient><linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.72" stopColor={c[1]} /></linearGradient></defs>
  <rect width={360} height={640} fill="url(#sea)" />{Array.from({length: 40}).map((_, i) => <circle key={i} cx={(rnd(i) * 400 + t * 3) % 400 - 20} cy={rnd(i + 60) * 460} r={0.8 + rnd(i + 7)} fill="#dcecff" opacity={0.2 + 0.15 * sin(t * 2 + i)} />)}</g>);
const Ranks: React.FC<{t: number; n: number; u: number; from: number}> = ({t, n, u, from}) => {
  const rows = n > 8 ? 2 : 1; const per = Math.ceil(n / rows); const sc = n > 10 ? 0.36 : rows > 1 ? 0.4 : 0.46; const gap = Math.min(39, 214 / Math.max(1, per - 1));
  return (<g>{Array.from({length: n}).map((_, i) => {const r = Math.floor(i / per); const c = i % per; const a = from + (per - 1 - c) * 0.05 + r * 0.1; const x = ease(u, a, a + 1.25, -260, 0, Easing.out(Easing.quad)); const mv = x < -2;
    return u < a - 0.05 && from > 0 ? null : <g key={i} transform={`translate(${342 - (per - 1 - c) * gap - (rows > 1 ? (1 - r) * 12 : 0) + x} ${526 - 172 * sc - (rows > 1 ? (1 - r) * 26 : 0) - (mv ? Math.abs(sin(t * 10 + i)) * 1.6 : 0)}) scale(${sc})`}><Soldier t={t + i * 0.2} near={mv ? 'down' : SALUTE} walk={t * 10 + i * 0.3} stride={mv ? 0.8 * Math.min(1, -x / 30) : 0} f={{look: 0.4}} /></g>;})}</g>);
};
const Stage: React.FC<{it: Item; t: number; children?: React.ReactNode}> = ({it, t, children}) => {const Land = it.land; return (<g><Land t={t} /><path d="M-10,526 C90,500 260,500 372,512 V640 H-10Z" fill={it.ground} stroke={INK} strokeWidth={2} />{children}<path d="M-10,574 C80,548 250,552 372,572 V650 H-10Z" fill={it.front} stroke={INK} strokeWidth={2.4} /></g>);};

/** One state: camera flies there, the state rises on its name, soldiers march in, the number counts up. */
export const StateShot: React.FC<{i: number; t: number; u: number; rank?: number; a: number; b: number; from: number[]; party?: boolean; text?: string}> = ({i, t, u, rank, a, b, from, party, text}) => {
  const it = ITEMS[i]; const v = view(it); const k = ease(u, 0, a + 0.15, 0, 1); const hop = Math.sin(Math.PI * k);
  const q = (j: number) => from[j] + (v[j] - from[j]) * k; const z = Math.exp(Math.log(from[2]) + (Math.log(v[2]) - Math.log(from[2])) * k) * (1 - 0.3 * hop) * (1 + u * 0.008);
  const up = ease(u, a - 0.05, a + 0.4, 0, 1, Easing.out(Easing.back(2))); const cnt = ease(u, b, b + 0.8, 0, it.num, Easing.out(Easing.cubic)); const n = Math.round(it.num / 10000);
  const punch = 1 + 0.035 * Math.max(0, 1 - Math.abs(u - a - 0.12) / 0.22);
  return (<Tall light={['#ffb347', '#ffe2a0']} ui={<g>
      {(!party || u >= 0) && <Num n={rank ?? it.n} k={pop(u, 0.05)} hot={party} />}
      <Pop u={u} at={a - 0.03} x={180} y={122}><Tag x={180} y={100} size={it.name.length > 13 ? 16 : it.name.length > 11 ? 18 : 22}>{it.name}</Tag></Pop>
      <Pop u={u} at={b - 0.03} x={236} y={368}><Tag x={236} y={346} size={text ? 15 : it.num > 1e5 ? 21 : 25} c="#ffd34d">{text ?? comma(Math.round(cnt))}</Tag></Pop>
      {u > a + 0.5 && !party && <g opacity={ease(u, a + 0.5, a + 0.8, 0, 1)}><Note x={232} y={543}>1 FIGURE = ABOUT 10,000</Note><Note x={232} y={559} size={7.5}>31 DEC 2021, NO OFFICERS</Note></g>}
      {party && <g opacity={ease(u, b, b + 0.3, 0, 1)}><Note x={236} y={548} size={8}>AMONG THESE 10 STATES</Note></g>}
    </g>}>
    <g transform={`translate(180 250) scale(${punch}) translate(-180 -250)`}>
      <Sky c={it.sky} t={t} />
      <India t={t} x={q(0)} y={q(1)} z={z} on={it.id} up={up} done={ITEMS.slice(0, party ? 0 : i).map((x) => x.id)} />
      <Glow id="sg" x={180} y={250} r={200} c="#ffb45e" o={0.35 * up} />
      <g transform={`translate(0 ${ease(u, 0, 0.45, 60, 0, Easing.out(Easing.cubic))})`}><Stage it={it} t={t}><Ranks t={t} n={n} u={u} from={party ? 0.05 : Math.max(0.15, a - 0.35)} /></Stage>
        <g transform={`translate(62 440) scale(1.62)`}><Soldier t={t} near={u > a - 0.1 ? SALUTE : 'down'} f={{look: 0.7, brow: 0.2, blink: Math.max(0, 1 - Math.abs((u % 2.6) - 1.9) / 0.09), mouth: party ? 'smile' : 'flat'}} /></g></g>
      {it.fx === 'snow' && <Snow t={t} />}{it.fx === 'rain' && <RainT t={t} />}
      {party && u > a && Array.from({length: 70}).map((_, j) => {const w = u - a; const y = -20 + w * (150 + rnd(j) * 190) - rnd(j + 5) * 120; return <rect key={j} x={rnd(j + 30) * 360 + sin(w * 4 + j) * 10} y={y} width={5} height={8} transform={`rotate(${w * 200 + j * 40} ${rnd(j + 30) * 360} ${y})`} fill={['#ff9933', '#ffffff', '#2fae5a', '#ffd34d'][j % 4]} />;})}
    </g></Tall>);
};

type P = {t: number; u: number; d: number};
type Shot = React.FC<P>;
const HOP = ['rj', 'ka', 'as', 'pb', 'mh', 'up', 'kl', 'gj', 'br', 'tn', 'or', 'hr'];
const Hook: Shot = ({t, u}) => {const s = Math.floor(u / 0.36); const f = (u % 0.36) / 0.36; const lines = (r: number) => Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${(i * 62 + t * (r ? 78 : 60)) % 434 - 40} ${(r ? 478 : 440) - Math.abs(sin(t * 11 + i)) * 3}) scale(${r ? 0.62 : 0.5})`}><Soldier t={t + i} walk={t * 11 + i} stride={0.9} f={{look: 0.5}} /></g>);
  return (<Tall light={['#ffb347', '#ffe2a0']} ui={<g><Tag x={180} y={42} size={22}>INDIAN ARMY</Tag><Pop u={u} at={2.55} x={180} y={118}><Tag x={180} y={96} size={19} c="#ffd34d">WHICH STATE?</Tag></Pop></g>}><Sky c={['#141b52', '#c0603f']} t={t} /><India t={t} x={306} y={345} z={0.55 + u * 0.007} cy={300} on={HOP[s % HOP.length]} up={sin(Math.PI * Math.min(1, f * 1.05))} /><path d="M-10,530 C90,508 260,508 372,520 V640 H-10Z" fill="#8a6a3c" stroke={INK} strokeWidth={2} />{lines(0)}<path d="M-10,580 C90,566 260,566 372,576 V650 H-10Z" fill="#5a4228" stroke={INK} strokeWidth={2} />{lines(1)}</Tall>);};
const Remember: Shot = ({t, u, d}) => (<Tall light={['#ffb347', '#ffe2a0']} ui={<g><g transform={`rotate(${sin(u * 5) * 2} 180 130)`}><Num n={10} k={1.75 * pop(u, 0.3)} /></g><Pop u={u} at={0.6} x={180} y={150}><Tag x={180} y={130} size={20}>REMEMBER!</Tag></Pop></g>}>
  <Sky c={['#3a1a58', '#d9643f']} t={t} />{Array.from({length: 14}).map((_, i) => <path key={i} d="M180,380 L-60,-300 L40,-300Z" transform={`rotate(${i * 25.7 + t * 14} 180 380)`} fill="#ffb347" opacity={0.13} />)}<Glow id="rg" x={190} y={390} r={260} c="#ffb45e" /><g transform={`translate(${168} ${402}) scale(${3.5 + 0.35 * u / d})`}><Soldier t={t} near={SALUTE} f={{look: 0.2, wide: 0.4, brow: 0.8, blink: Math.max(0, 1 - Math.abs(u - 1.2) / 0.09), reflect: true}} /></g></Tall>);

/** Ranking board. `k` 0 = by number of soldiers, 1 = by soldiers per person. */
const PER = [...ITEMS].sort((a, b) => a.per - b.per);
const Board: React.FC<{t: number; k?: number; hide?: boolean; hot: number; title: string; note?: string; reveal?: number}> = ({t, k = 0, hide, hot, title, note, reveal = 1}) => (<g><rect x={16} y={62} width={328} height={452} rx={12} fill="#05030f" opacity={0.6} transform="translate(4 7)" /><rect x={16} y={62} width={328} height={452} rx={12} fill="#1d1232" stroke="#f5c542" strokeWidth={5} /><text x={180} y={93} fontSize={12} textAnchor="middle" fill="#ffd34d" {...PF}>{title}</text>
  {[...ITEMS].reverse().map((it, r) => {const to = PER.indexOf(it); const pos = r + (to - r) * k; const me = it.id === 'hp'; const y = 106 + pos * 38; const lift = me ? Math.sin(Math.PI * k) : 0; const show = r >= 10 - reveal * 10; if (!show) return null;
    return (<g key={it.id} transform={`translate(${26 - lift * 6} ${y}) scale(${1 + lift * 0.05})`} style={{}}><rect width={308} height={33} rx={5} fill={me ? '#f0903a' : r % 2 ? '#33265e' : '#2b2052'} stroke={me ? '#ffe48a' : '#54479a'} strokeWidth={me ? 2.4 + hot * (1 + sin(t * 9)) : 1.2} /><text x={10} y={23} fontSize={12} fill={me ? '#fff' : '#ffd34d'} {...PF}>{`${Math.round(pos) + 1}`}</text><text x={44} y={22} fontSize={hide ? 13 : 10} fill="#fff" {...PF}>{hide ? '? ? ?' : it.name}</text>{!hide && <text x={300} y={22} fontSize={10} textAnchor="end" fill="#ffe6a8" {...PF}>{k > 0.5 ? `1 IN ${comma(it.per)}` : comma(it.num)}</text>}</g>);}).sort((a) => (a?.key === 'hp' ? 1 : 0))}
  {note && <Note y={530} size={8}>{note}</Note>}</g>);
const BoardHook: Shot = ({t, u, d}) => <Tall light={['#ffb347', '#ffe2a0']}><Sky c={['#141b52', '#7a4a9a']} t={t} /><India t={t} x={306} y={345} z={0.6} cy={300} /><rect width={360} height={640} fill="#0a0620" opacity={0.45} /><g transform={`translate(180 290) scale(${1 + 0.05 * ease(u, 0.4, d, 0, 1)}) translate(-180 ${-290 + ease(u, 0, 0.35, 500, 0, Easing.out(Easing.back(1.1)))})`}><Board t={t} hide hot={1} title="MOST SOLDIERS" /></g></Tall>;

const TopFour: Shot = ({t, u}) => (<Tall light={['#ffb347', '#ffe2a0']} ui={<g transform={`translate(180 210) scale(${pop(u, 0.3)}) rotate(${-4 + sin(u * 40) * Math.exp(-u * 4) * 3})`}><text y={0} fontSize={56} textAnchor="middle" fill="#ffd34d" stroke={INK} strokeWidth={12} paintOrder="stroke" {...PF}>TOP</text><text y={98} fontSize={100} textAnchor="middle" fill="#ff8a3a" stroke={INK} strokeWidth={14} paintOrder="stroke" {...PF}>4</text></g>}>
  <Sky c={['#6a2040', '#ffa24a']} t={t} />{Array.from({length: 14}).map((_, i) => <path key={i} d="M180,250 L-60,-460 L60,-460Z" transform={`rotate(${i * 25.7 + t * 30} 180 250)`} fill="#ffd34d" opacity={0.22} />)}<India t={t} x={306} y={345} z={0.56 + 0.05 * u} cy={270} done={ITEMS.slice(0, 6).map((x) => x.id)} />
  <path d="M-10,560 C90,540 260,540 372,552 V650 H-10Z" fill="#5a3328" stroke={INK} strokeWidth={2.4} />{[70, 180, 290].map((x, i) => {const h = Math.abs(sin(u * 14 + i)); return <g key={x} transform={`translate(${x} 470)`}><g transform="translate(0 -30) scale(0.72)"><Soldier t={t} near={[[2, 56], [18, 62 + h * 14]]} f={{look: 0.3, mouth: 'open'}} /></g><path d="M-30,30 H34 L28,82 H-24Z" fill="#c9364a" stroke={INK} strokeWidth={2} /><path d="M-28,42 L-16,80 L-4,34 L6,80 L18,34 L28,72" fill="none" stroke="#ffd34d" strokeWidth={2.6} /><ellipse cx={2} cy={30 + h} rx={32} ry={8} fill="#fff0d8" stroke={INK} strokeWidth={2} /></g>;})}</Tall>);
const YouAsk: Shot = ({t, u, d}) => (<Tall light={['#ffb347', '#ffe2a0']} ui={<Pop u={u} at={0.25} x={180} y={96}><Tag x={180} y={74} size={22} c="#ffd34d">YOUR STATE?</Tag></Pop>}><Sky c={['#1c2a66', '#d9743f']} t={t} /><India t={t} x={330 - u * 6} y={330} z={0.95} done={ITEMS.slice(0, 6).map((x) => x.id)} /><Glow id="yg" x={180} y={400} r={260} c="#ffb45e" /><Big who="you" t={t} x={176} y={400} s={4.6 + 0.4 * u / d} f={{wide: 0.5, brow: 1, look: 0.1, mouth: 'smile', lit: 1, reflect: true, blink: Math.max(0, 1 - Math.abs(u - 0.9) / 0.09)}} tilt={-3 + 6 * ease(u, 0.1, 0.7, 0, 1)} /></Tall>);
const Wait: Shot = ({t, u}) => {const up = ITEMS[9]; const f = 53.5; return (<g><AbsoluteFill style={{filter: `saturate(${ease(u, 0, 0.25, 1, 0.12)}) brightness(${ease(u, 0, 0.25, 1, 0.72)})`}}><StateShot i={9} t={f} u={f - (up.t[0] - 0.08)} a={up.t[1] - up.t[0] + 0.08} b={up.t[2] - up.t[0] + 0.08} from={view(ITEMS[8])} /></AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%" style={{position: 'absolute', inset: 0}}><g transform={`translate(180 290) scale(${pop(u, 0.02) * (1 + 0.04 * sin(t * 8))})`}><circle r={74} fill="#05030f" opacity={0.6} cy={5} /><circle r={74} fill="#d9493e" stroke="#fff3d6" strokeWidth={6} /><rect x={-30} y={-36} width={22} height={72} rx={3} fill="#fff" /><rect x={8} y={-36} width={22} height={72} rx={3} fill="#fff" /></g></svg></g>);};
const Rewind: Shot = ({t, u, d}) => {const k = ease(u, 0, d - 0.25, 0, 1, Easing.inOut(Easing.quad)) * 9; const j = Math.min(8, Math.floor(k)); const f = k - j; const A = view(ITEMS[9 - j]), B = view(ITEMS[8 - j]); const q = (n: number) => A[n] + (B[n] - A[n]) * f; const cur = Math.round(10 - (9 - k)); const it = ITEMS[Math.max(0, 9 - Math.round(k))];
  return (<Tall light={['#4fe8ff', '#a5fbff']} ui={<g><Num n={Math.max(1, Math.min(10, cur))} k={1.5} /><g transform={`translate(${180 - (u * 90) % 24} 470)`} fill="#fff3d6" stroke={INK} strokeWidth={3}><path d="M-6,-28 L-46,0 L-6,28Z M40,-28 L0,0 L40,28Z" /></g>{Array.from({length: 9}).map((_, i) => <rect key={i} x={0} y={(rnd(i) * 640 + t * 900) % 640} width={360} height={1.5 + rnd(i + 4) * 5} fill="#dff" opacity={0.2} />)}</g>}><Sky c={it.sky} t={t} /><India t={t} x={q(0)} y={q(1)} z={Math.min(1.3, q(2) * 0.7)} cy={290} on={it.id} up={1} done={ITEMS.slice(0, 9 - j).map((x) => x.id)} /></Tall>);};

/** Every person is really there: one soldier among `n` people. */
const Crowd: React.FC<{p: P; n: number; cols: number; name: string; line: string; sky: [string, string]}> = ({p: {t, u, d}, n, cols, name, line, sky}) => {
  const W0 = 316; const g = W0 / cols; const rows = Math.ceil(n / cols); const gy = Math.min(g * 1.12, 352 / rows); const top = 134 + (352 - gy * rows) / 2; const me = Math.floor(rows * 0.55) * cols + Math.floor(cols * 0.5); const s = Math.min(g, gy) / 10;
  const icon = (x: number, y: number, k: number) => `M${x - 3.2 * k},${y - 4 * k} a${3.2 * k},${3.2 * k} 0 1 1 ${6.4 * k},0 a${3.2 * k},${3.2 * k} 0 1 1 ${-6.4 * k},0Z M${x - 4.4 * k},${y + 5 * k} q0,${-6 * k} ${4.4 * k},${-6 * k} t${4.4 * k},${6 * k}Z`;
  const xy = (i: number) => [22 + (i % cols + 0.5) * g, top + (Math.floor(i / cols) + 0.5) * gy]; const shown = Math.floor(n * ease(u, 0.05, 1.0, 0, 1, Easing.inOut(Easing.quad)));
  const groups = ['#8fa4f0', '#b7a0ea', '#7fc4e0', '#e0a8b8'].map((c, q) => [c, Array.from({length: shown}).map((_, i) => i).filter((i) => i !== me && Math.floor(rnd(i) * 4) === q).map((i) => {const [x, y] = xy(i); return icon(x, y + sin(t * 3 + i * 1.3) * 0.5 * s, s * 0.92);}).join(' ')]);
  const [mx, my] = xy(me); const big = Math.max(1.15, s * 0.95) * (0.85 + 0.15 * pop(u, 0.9)); const zo = 1 + 0.05 * u / d;
  return (<Tall light={['#ffb347', '#ffe2a0']} ui={<g><Tag x={180} y={50} size={name.length > 13 ? 16 : 18}>{name}</Tag><Pop u={u} at={1.0} x={180} y={518}><Tag x={180} y={492} size={line.length > 13 ? 18 : 22} c="#ffd34d">{line}</Tag></Pop><Note y={556} size={8}>POPULATION: CENSUS 2011</Note></g>}>
    <Sky c={sky} t={t} /><g transform={`translate(180 310) scale(${zo}) translate(-180 -310)`}>{groups.map(([c, dd]) => <path key={c} d={dd} fill={c} stroke={INK} strokeWidth={0.5 * s} />)}
      {u > 0.85 && <g><Glow id="cg" x={mx} y={my} r={48 * big} c="#ffd34d" o={0.95} /><circle cx={mx} cy={my} r={(29 + 2 * sin(t * 6)) * big} fill="none" stroke="#ffd34d" strokeWidth={2.4} /><g transform={`translate(${mx} ${my - 17 * big}) scale(${0.27 * big})`}><Soldier t={t} near={SALUTE} f={{mouth: 'smile'}} /></g></g>}</g></Tall>);
};
const CrowdUP: Shot = (p) => <Crowd p={p} n={1228} cols={33} name="UTTAR PRADESH" line="1 IN 1,228" sky={['#2a1750', '#a8503f']} />;
const CrowdHP: Shot = (p) => <Crowd p={p} n={141} cols={12} name="HIMACHAL PRADESH" line="1 IN 141" sky={['#141b52', '#4b62b8']} />;
const AskHP: Shot = ({t, u, d}) => (<Tall light={['#ffb347', '#ffe2a0']} ui={<g transform={`translate(180 190) scale(${pop(u, 0.15)}) rotate(${sin(u * 6) * 5})`}><text y={40} fontSize={120} textAnchor="middle" fill="#ffd34d" stroke={INK} strokeWidth={14} paintOrder="stroke" {...PF}>?</text></g>}><Sky c={ITEMS[0].sky} t={t} /><g transform={`translate(180 420) scale(${1.25 + 0.12 * u / d}) translate(-180 -440)`}><Peaks t={t} /><path d="M-60,526 C90,500 260,500 420,512 V700 H-60Z" fill="#cfdcf5" stroke={INK} strokeWidth={2} /><g transform="translate(180 414) scale(0.9)"><Soldier t={t} f={{look: 0.4, wide: 0.5, brow: 0.8}} /></g></g><Snow t={t} n={80} /></Tall>);
const BoardFlip: Shot = ({t, u, d}) => <Tall light={['#ffb347', '#ffe2a0']}><Sky c={['#3a1a58', '#d9643f']} t={t} /><Glow id="bf" x={180} y={280} r={330} c="#ffb45e" o={0.6} /><g transform={`translate(180 290) scale(${1 + 0.03 * u / d}) translate(-180 -290)`}><Board t={t} hot={1} k={ease(u, 0.45, 1.75, 0, 1)} title={u < 1.05 ? 'NUMBER OF SOLDIERS' : 'SOLDIERS PER PERSON'} note="SOLDIERS 2021 / CENSUS 2011" /></g></Tall>;
const Winner: Shot = ({t, u}) => <StateShot i={0} t={t} u={u} rank={1} a={at('हिमाचल', 67) - at('नंबर', 66) + 0.08} b={at('हिमाचल', 67) - at('नंबर', 66) + 0.35} from={WIDE} party text="1 IN 141" />;
const End: Shot = ({t, u}) => {const j = at('जय', 70) - at('आपके', 68) + 0.08; const c = at('कमेंट', 69) - at('आपके', 68) + 0.08; const jet = ease(u, 0.2, 3.9, -120, 560, Easing.linear); return (<Tall light={['#ffb347', '#ffe2a0']} ui={<g>{u < j - 0.05 ? <Pop u={u} at={0.1} x={180} y={82}><Tag x={180} y={60} size={22} c="#ffd34d">{u < c ? 'YOUR STATE?' : 'COMMENT!'}</Tag></Pop> : <Pop u={u} at={j - 0.05} x={180} y={82}><Tag x={180} y={52} size={32} c="#ffd34d">JAI HIND!</Tag></Pop>}</g>}><Sky c={['#1c4a9a', '#ffb06a']} t={t} />
  {['#ff9933', '#ffffff', '#2fae5a'].map((cc, i) => {const y = 150 + i * 17; return <g key={cc}><path d={`M-40,${y + 26} Q${jet / 2},${y + 12} ${jet - 16},${y}`} stroke={cc} strokeWidth={11} fill="none" opacity={0.85} strokeLinecap="round" /><path transform={`translate(${jet} ${y}) rotate(-5)`} d="M20,0 L2,-4 L-6,-12 H-11 L-8,-3 L-16,-2 V2 L-8,3 L-11,12 H-6 L2,4Z" fill="#dfe6f2" stroke={INK} strokeWidth={1.6} /></g>;})}
  <India t={t} x={306} y={350} z={0.5 + u * 0.008} cy={318} done={ITEMS.map((x) => x.id)} on={'hp'} up={0.5 + 0.5 * sin(t * 4)} /><path d="M-10,526 C90,500 260,500 372,512 V640 H-10Z" fill="#6a9a58" stroke={INK} strokeWidth={2} />{Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${28 + i * 50} 442) scale(0.52)`}><Soldier t={t + i * 0.2} near={u > j - 0.35 + i * 0.03 ? SALUTE : 'down'} f={{look: 0.3, mouth: 'smile'}} /></g>)}<path d="M-10,574 C80,548 250,552 372,572 V650 H-10Z" fill="#3f7a4a" stroke={INK} strokeWidth={2.4} /></Tall>);};

type Sfx = [number, string, number, number?];
const state = (i: number): {start: number; C: Shot; sfx: Sfx[]} => {const it = ITEMS[i]; const s0 = it.t[0] - 0.08; const a = it.t[1] - s0; const b = it.t[2] - s0; const from = i === 0 ? WIDE : i === 6 ? WIDE : view(ITEMS[i - 1]);
  return {start: s0, C: ({t, u}) => <StateShot i={i} t={t} u={u} a={a} b={b} from={from} />, sfx: [[0, 'whoosh-soft.wav', 0.5], [a, 'impact-wood-medium-000', 0.6, 0.75], ...Array.from({length: 7}).map((_, k) => [b + k * 0.1, 'click-8bit', 0.24, 1 + k * 0.06] as Sfx), [b + 0.75, 'coin-collect', 0.32]]};};
const S = (start: number, C: Shot, sfx: Sfx[] = []) => ({start: start - 0.08, C, sfx});
export const ROWS = [
  {start: 0, C: Hook, sfx: [[0.05, 'low-sting.wav', 0.3], [2.6, 'pep-sound-3', 0.4]] as Sfx[]},
  S(at('नंबर', 4), Remember, [[0.3, 'impact-wood-medium-000', 0.7, 0.7]]),
  S(at('आख़िर'), BoardHook, [[0, 'whoosh-fast.wav', 0.35], [1.1, 'low-sting.wav', 0.5]]),
  ...[0, 1, 2, 3, 4, 5].map(state),
  S(at('अब'), TopFour, [[0.3, 'impact-wood-medium-000', 0.9, 0.6], ...Array.from({length: 7}).map((_, k) => [0.5 + k * 0.13, 'impact-wood-light-002', 0.45, 0.8] as Sfx)]),
  S(at('आपका'), YouAsk, [[0.25, 'pep-sound-3', 0.4]]),
  ...[6, 7, 8, 9].map(state),
  S(at('लेकिन'), Wait, [[0, 'glitch-004', 0.5]]),
  S(at('नंबर', 54.5), Rewind, [[0, 'phase-jump-2', 0.35], [0.3, 'whoosh-fast.wav', 0.35]]),
  S(at('यूपी'), CrowdUP, [[0.05, 'whoosh-soft.wav', 0.4], [1.0, 'coin-collect', 0.35]]),
  S(at('और', 59.5), AskHP, [[0.15, 'pep-sound-3', 0.45]]),
  S(at('हर', 60.5), CrowdHP, [[0.05, 'whoosh-soft.wav', 0.4], [1.0, 'coin-collect', 0.35]]),
  S(at('आबादी'), BoardFlip, [[0.45, 'whoosh-soft.wav', 0.6], [1.75, 'impact-wood-medium-000', 0.6]]),
  S(at('नंबर', 66), Winner, [[0, 'whoosh-fast.wav', 0.35], [at('हिमाचल', 67) - at('नंबर', 66) + 0.08, 'confirmation-001', 0.5]]),
  S(at('आपके', 68), End, [[0.1, 'whoosh-soft.wav', 0.5], [at('जय', 70) - at('आपके', 68), 'impact-wood-medium-000', 0.6, 0.7]]),
];
export const ARMY_SECONDS = 72.6;
export const ArmyShort: React.FC<{voice?: string}> = ({voice}) => {
  const {fps} = useVideoConfig(); const t = useCurrentFrame() / fps; let i = ROWS.length - 1; while (i > 0 && t < ROWS[i].start - 1e-6) i--;
  const {C, start} = ROWS[i]; const d = (ROWS[i + 1]?.start ?? ARMY_SECONDS) - start;
  return (<AbsoluteFill style={{background: '#0a0620'}}><C key={i} t={t} u={t - start} d={d} />
    {ROWS.flatMap((c, n) => c.sfx.map(([a, f, v, r = 1], k) => <Audio key={`${n}-${k}`} src={staticFile(`sfx/${f.includes('.') ? f : `${f}.mp3`}`)} from={Math.round((c.start + a) * fps)} volume={v * 0.44} playbackRate={r} />))}
    {voice && <Audio src={staticFile(voice)} volume={0.84} />}</AbsoluteFill>);
};

/** Vertical cover: words and face stay in the middle, clear of cropping and buttons. */
export const ArmyCover: React.FC = () => (<AbsoluteFill><Tall light={['#ffb347', '#ffe2a0']}><Sky c={['#2a1458', '#e8703a']} t={1} />
  {Array.from({length: 14}).map((_, i) => <path key={i} d="M180,330 L-60,-360 L50,-360Z" transform={`rotate(${i * 25.7 + 8} 180 330)`} fill="#ffd34d" opacity={0.16} />)}
  <India t={1} x={306} y={345} z={0.575} cy={426} />
  <Glow id="cvg" x={180} y={420} r={250} c="#ffb45e" o={0.9} />
  <g transform="translate(172 400) scale(3.5)"><Soldier t={0} near={SALUTE} f={{look: 0.2, wide: 0.4, brow: 0.6, reflect: true}} /></g>
  <g {...PF} textAnchor="middle" stroke={INK} paintOrder="stroke" strokeLinejoin="round"><text x={180} y={116} fontSize={38} fill="#fff" strokeWidth={13}>SABSE</text><text x={180} y={162} fontSize={38} fill="#fff" strokeWidth={13}>ZYADA</text><text x={180} y={216} fontSize={46} fill="#ffd34d" strokeWidth={14}>JAWAN?</text></g>
</Tall></AbsoluteFill>);
