// Hindi Short: which state has the most soldiers. Map: @svg-maps/india (CC BY 4.0, Victor Cazanave).
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {ease, rnd} from '../frank/FrankSample';
import {HEADS, INK, OUTFITS, Person, type Arm, type Face} from '../frank/people';
import {Tall} from './kit';
import india from './india.json';

type StateShape = {id: string; name: string; d: string; b: number[]};
export const STATES = india as StateShape[];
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
export const India: React.FC<{t: number; x: number; y: number; z: number; on?: string; up?: number; done?: string[]}> = ({t, x, y, z, on, up = 1, done = []}) => {
  const land = STATES.map((s) => s.d).join(' ');
  const h = 12 * up / Math.sqrt(z);
  return (<g transform={`translate(180 276) scale(${z} ${z * 0.94}) translate(${-x} ${-y})`}>
    <path d={land} fill="#3fc8ff" opacity={0.16} stroke="#5fd8ff" strokeWidth={16 / z + 4} strokeLinejoin="round" />
    {[7, 5.5, 4, 2.5, 1].map((k) => <path key={k} d={land} transform={`translate(0 ${k * 1.5})`} fill={k > 5 ? '#0d0a26' : '#221a4c'} stroke={k > 5 ? '#0d0a26' : '#221a4c'} strokeWidth={0.8} />)}
    {STATES.map((s, i) => {const d = done.includes(s.id); return <path key={s.id} d={s.d} fill={d ? '#8a5a34' : ['#3f4f96', '#46459a', '#385a94', '#4e4a9e'][i % 4]} stroke={d ? '#ffcf7a' : '#8fa4f0'} strokeWidth={1.5 / Math.sqrt(z)} strokeLinejoin="round" />;})}
    {on && up > 0.01 && (<g>
      <path d={ST[on].d} transform="translate(0 4)" fill="#05030f" opacity={0.55} stroke="#05030f" strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 7}).map((_, k) => <path key={k} d={ST[on].d} transform={`translate(0 ${-h * (k / 7)})`} fill={k ? '#a8541c' : '#6e3014'} stroke={k ? '#a8541c' : '#6e3014'} strokeWidth={0.5} />)}
      <path d={ST[on].d} transform={`translate(0 ${-h})`} fill="url(#gold)" stroke="#fff0b8" strokeWidth={2.2 / Math.sqrt(z)} strokeLinejoin="round" opacity={0.96 + 0.04 * sin(t * 4)} />
    </g>)}
  </g>);
};

/** Gold item box centred on x. */
const Tag: React.FC<{x: number; y: number; size: number; c?: string; children: string}> = ({x, y, size, c = '#fff3d6', children}) => {
  const w = children.length * size + 26; const h = size + 24;
  return (<g transform={`translate(${x - w / 2} ${y})`}><rect y={4} width={w} height={h} rx={5} fill="#05030f" opacity={0.6} /><rect width={w} height={h} rx={5} fill="#f5c542" stroke={INK} strokeWidth={2} /><rect x={4} y={4} width={w - 8} height={h - 8} rx={3} fill="#1d1232" /><text x={13} y={h / 2 + size / 2} fontSize={size} fill={c} {...PF}>{children}</text></g>);
};

const Snow: React.FC<{t: number}> = ({t}) => <g>{Array.from({length: 60}).map((_, i) => {const s = 0.6 + rnd(i) * 1.6; return <circle key={i} cx={(rnd(i + 90) * 400 + sin(t + i) * 9 + t * 8 * s) % 400 - 20} cy={(rnd(i + 40) * 660 + t * 34 * s) % 660 - 10} r={s} fill="#fff" opacity={0.75} />;})}</g>;
const Peaks: React.FC = () => (<g>
  <path d="M-10,470 L40,392 L74,430 L128,366 L176,428 L222,384 L268,436 L318,372 L372,440 V640 H-10Z" fill="#3b3f86" stroke={INK} strokeWidth={2} />
  <path d="M40,392 L22,420 L36,414 L46,426 L56,412Z M128,366 L100,400 L118,394 L130,410 L142,396 L154,400Z M222,384 L202,406 L218,402 L228,412 L240,404Z M318,372 L292,408 L310,400 L320,416 L334,402 L346,408Z" fill="#eaf4ff" />
  <path d="M-10,520 L60,466 L110,494 L190,452 L262,498 L330,460 L372,488 V640 H-10Z" fill="#27285f" stroke={INK} strokeWidth={2} />
</g>);
const Plains: React.FC = () => (<g><path d="M-10,452 C80,432 220,436 372,450 V640 H-10Z" fill="#6b5a2e" stroke={INK} strokeWidth={2} />{Array.from({length: 9}).map((_, i) => <path key={i} d={`M${-60 + i * 62},640 L${120 + i * 16},446`} stroke="#c99b3e" strokeWidth={7 - 0.3 * i} opacity={0.5} />)}</g>);

export type Item = {n: number; id: string; name: string; num: string; count: number; z: number; land: React.FC; sky: [string, string]; snow?: boolean};
export const ITEMS: Item[] = [
  {n: 10, id: 'hp', name: 'HIMACHAL PRADESH', num: '48,840', count: 5, z: 2.35, land: Peaks, sky: ['#141b52', '#4b62b8'], snow: true},
  {n: 1, id: 'up', name: 'UTTAR PRADESH', num: '1,62,724', count: 16, z: 1.3, land: Plains, sky: ['#2a1750', '#d0623f']},
];

/** One state: it rises out of the map while its soldiers march in. One figure = 10,000 soldiers. */
export const StateShot: React.FC<{it: Item; t: number; u: number}> = ({it, t, u}) => {
  const s = ST[it.id]; const k = ease(u, 0, 0.9, 0, 1); const [bx, by, bw, bh] = s.b;
  const z = 0.62 + (it.z - 0.62) * k + u * 0.02; const Land = it.land;
  const march = ease(u, 0.4, 1.8, 220, 0, Easing.out(Easing.cubic)); const st = march > 1 ? 0.8 : 0;
  const rows = it.count > 8 ? 2 : 1; const per = Math.ceil(it.count / rows);
  const sc = rows > 1 ? 0.36 : 0.46; const gap = rows > 1 ? 25 : 39;
  return (<Tall light={['#ffb347', '#ffe2a0']}>
    <defs><linearGradient id="gold" x1="0" x2="0.4" y1="0" y2="1"><stop offset="0" stopColor="#ffe48a" /><stop offset="0.55" stopColor="#ffb13b" /><stop offset="1" stopColor="#f07a2a" /></linearGradient>
      <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={it.sky[0]} /><stop offset="0.75" stopColor={it.sky[1]} /></linearGradient></defs>
    <rect width={360} height={640} fill="url(#sea)" />
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={(rnd(i) * 400 + t * 3) % 400 - 20} cy={rnd(i + 60) * 460} r={0.8 + rnd(i + 7)} fill="#dcecff" opacity={0.2 + 0.15 * sin(t * 2 + i)} />)}
    <India t={t} x={306 + (bx + bw / 2 - 306) * k} y={330 + (by + bh / 2 - 330) * k} z={z} on={it.id} up={ease(u, 0.6, 1.1, 0, 1, Easing.out(Easing.back(1.8)))} />
    <circle cx={180} cy={250} r={190} fill="url(#warm)" opacity={0.4 * k} />
    <Land />
    <path d="M-10,526 C90,500 260,500 372,512 V640 H-10Z" fill={it.snow ? '#9fb2dd' : '#4f4226'} stroke={INK} strokeWidth={2} />
    {Array.from({length: it.count}).map((_, i) => {const r = Math.floor(i / per); const c = i % per; return (
      <g key={i} transform={`translate(${352 - (per - 1 - c) * gap - (rows > 1 ? (1 - r) * 12 : 0) - 14 + march} ${rows > 1 ? 442 + r * 30 : 446}) scale(${sc})`}><Soldier t={t + i * 0.2} near={march > 1 ? 'down' : SALUTE} walk={t * 9} stride={st} f={{look: 0.4}} /></g>);})}
    <path d="M-10,574 C80,548 250,552 372,572 V650 H-10Z" fill={it.snow ? '#cfdcf5' : '#3a2f22'} stroke={INK} strokeWidth={2.4} />
    <g transform="translate(62 440) scale(1.62)"><Soldier t={t} near={SALUTE} f={{look: 0.7, brow: 0.2}} /></g>
    {it.snow && <Snow t={t} />}
  </Tall>);
};
export const Labels: React.FC<{it: Item}> = ({it}) => (<svg width="100%" height="100%" viewBox="0 0 360 640" style={{position: 'absolute', inset: 0}}>
  <text x={180} y={92} fontSize={46} textAnchor="middle" fill="#ffd34d" stroke={INK} strokeWidth={9} paintOrder="stroke" {...PF}>{`#${it.n}`}</text>
  <Tag x={180} y={106} size={it.name.length > 13 ? 16 : it.name.length > 9 ? 18 : 24}>{it.name}</Tag>
  <Tag x={236} y={370} size={it.num.length > 6 ? 21 : 26} c="#ffd34d">{it.num}</Tag>
  {[[180, 162, 9, '31 DEC 2021, WITHOUT OFFICERS'], [238, 546, 9, '1 FIGURE = 10,000']].map(([x, y, z, c]) => <text key={c} x={x} y={y} fontSize={z} textAnchor="middle" fill="#fff3d6" stroke={INK} strokeWidth={4} paintOrder="stroke" {...PF}>{c}</text>)}
</svg>);
export const ArmySample: React.FC<{i: number}> = ({i}) => (<AbsoluteFill><StateShot it={ITEMS[i]} t={3} u={3} /><Labels it={ITEMS[i]} /></AbsoluteFill>);
