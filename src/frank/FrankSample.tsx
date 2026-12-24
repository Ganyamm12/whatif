// "What if AI became Frankenstein?" - art + motion sample of the opening (no voiceover yet; times in T are placeholders).
import {Audio} from '@remotion/media';
import React, {useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '../video/engine'; // loads the PressStart font
import {W} from './time';
import {LightCtx, Face, Head, INK, SamStanding, YouSeated} from './people';

const a = W.at;
const sam = a('Your coworker Sam');
export const T = {clock: a('two thirteen'), screen: a('You type one word'), type: a('Hello'), reply: a('The answer appears'), face: a('The lights flicker') - 0.35, sam, enter: sam + 0.1, speak: a("That's not in its"), end: a('Your company calls')};
const FL = a('The lights flicker');
export const FRANK_FRAMES = Math.round(T.end * 30);

export const rnd = (n: number) => {const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x);};
export const ease = (t: number, a: number, b: number, from: number, to: number, e = Easing.inOut(Easing.cubic)) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
/** Eyelid 0..1, closing for ~0.2 s at each listed time. */
export const lids = (t: number, at: number[]) => Math.max(0, ...at.map((a) => 1 - Math.abs(t - a) / 0.1));
/** Room power: dips when the lights flicker. */
const power = (t: number) => {
  const dips: [number, number, number][] = [[T.reply + 1.9, T.reply + 2.02, 0.4], [FL, FL + 0.15, 0.15], [FL + 0.25, FL + 0.45, 0.4], [FL + 0.7, FL + 0.8, 0.5], [sam + 1.6, sam + 1.7, 0.45]];
  for (const [a, b, v] of dips) if (t >= a && t < b) return v;
  return 1;
};
const useTime = () => useCurrentFrame() / useVideoConfig().fps;

export const Defs: React.FC<{key1?: string; key2?: string; sky?: string[]}> = ({key1 = '#4fe8ff', key2 = '#a5fbff', sky = ['#1b2a6b', '#6a4aa5', '#e07a9a']}) => (
  <defs>
    <linearGradient id="fKey" x1="0" x2="1" y1="0" y2="0.15"><stop offset="0.35" stopColor={key1} stopOpacity="0" /><stop offset="0.75" stopColor={key1} stopOpacity="0.28" /><stop offset="1" stopColor={key2} stopOpacity="0.85" /></linearGradient>
    <linearGradient id="fShade" x1="0" x2="0.8" y1="0.4" y2="0.2"><stop offset="0" stopColor="#1b0f3a" stopOpacity="0.75" /><stop offset="0.6" stopColor="#1b0f3a" stopOpacity="0" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor={key1} stopOpacity="0.75" /><stop offset="0.35" stopColor={key1} stopOpacity="0.3" /><stop offset="1" stopColor={key1} stopOpacity="0" /></radialGradient>
    <radialGradient id="warm"><stop offset="0" stopColor="#ffb45e" stopOpacity="0.8" /><stop offset="0.4" stopColor="#ff7a4a" stopOpacity="0.28" /><stop offset="1" stopColor="#ff5a4a" stopOpacity="0" /></radialGradient>
    <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a3178" /><stop offset="0.5" stopColor="#241c50" /><stop offset="1" stopColor="#140e30" /></linearGradient>
    <linearGradient id="ceil" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#120c2a" /><stop offset="1" stopColor="#2c2460" /></linearGradient>
    <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="0.65" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} /></linearGradient>
    <linearGradient id="deskTop" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#6e3f4e" /><stop offset="0.6" stopColor="#a8644f" /><stop offset="1" stopColor="#6e3f4e" /></linearGradient>
    <radialGradient id="scr" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#0f5470" /><stop offset="0.55" stopColor="#0a2c4c" /><stop offset="1" stopColor="#070f2a" /></radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#080414" stopOpacity="0" /><stop offset="1" stopColor="#080414" stopOpacity="0.8" /></radialGradient>
    <filter id="blur2"><feGaussianBlur stdDeviation="2.2" /></filter>
    <filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

// ───────── 3-D room: real projection, so a moving camera gives parallax ─────────
export type Cam = {x: number; y: number; z: number};
export const F = 360;
export const proj = (c: Cam, X: number, Y: number, Z: number): [number, number] => {
  const d = Math.max(0.35, Z - c.z);
  return [330 + (F * (X - c.x)) / d, 168 - (F * (Y - c.y)) / d];
};
export const quad = (c: Cam, ps: [number, number, number][]) => ps.map((p) => proj(c, ...p).map((v) => v.toFixed(2)).join(',')).join(' ');
export const LED = ['#54f5ff', '#54f5ff', '#5dffa5', '#ff5fa8', '#ffc457', '#6d8bff'];

export const RackSide: React.FC<{c: Cam; X: number; z0: number; n: number; seed: number; t: number; p: number}> = ({c, X, z0, n, seed, t, p}) => {
  const out: React.ReactNode[] = [];
  const H = 2.5;
  const W = 0.82;
  for (let i = n - 1; i >= 0; i--) {
    const a = z0 + i * W;
    const b = a + W;
    if (b - c.z < 0.5) continue;
    const fade = Math.min(1, (a - c.z) / 11);
    out.push(<polygon key={`b${i}`} points={quad(c, [[X, 0, a], [X, H, a], [X, H, b], [X, 0, b]])} fill={fade > 0.55 ? '#3b3478' : fade > 0.3 ? '#2a2459' : '#1e1942'} stroke={INK} strokeWidth={1.3} />);
    for (let s = 0; s < 13; s++) {
      const y0 = 0.14 + s * 0.178;
      const y1 = y0 + 0.135;
      const id = seed + i * 40 + s;
      out.push(<polygon key={`s${i}-${s}`} points={quad(c, [[X, y0, a + 0.07], [X, y1, a + 0.07], [X, y1, b - 0.07], [X, y0, b - 0.07]])} fill={rnd(id) > 0.72 ? '#4a4390' : rnd(id) > 0.4 ? '#37306e' : '#130f2d'} />);
      out.push(<polygon key={`h${i}-${s}`} points={quad(c, [[X, y1 - 0.024, a + 0.07], [X, y1, a + 0.07], [X, y1, b - 0.07], [X, y1 - 0.024, b - 0.07]])} fill="#7a72c9" opacity={0.55} />);
      for (let l = 0; l < 5; l++) {
        const k = id * 7 + l;
        if (rnd(k) < 0.42) continue;
        const on = Math.sin(t * (2 + rnd(k + 3) * 7) + rnd(k + 5) * 9) > -0.35;
        const z = a + 0.14 + l * 0.085;
        out.push(<polygon key={`l${i}-${s}-${l}`} points={quad(c, [[X, y0 + 0.035, z], [X, y0 + 0.085, z], [X, y0 + 0.085, z + 0.045], [X, y0 + 0.035, z + 0.045]])} fill={LED[Math.floor(rnd(k + 9) * LED.length)]} opacity={(on ? 1 : 0.18) * (0.35 + 0.65 * p)} />);
      }
    }
  }
  return <g>{out}</g>;
};

export const Room3D: React.FC<{c: Cam; t: number; p: number}> = ({c, t, p}) => {
  const B = 13;
  const [wx0, wy0] = proj(c, -1.75, 2.55, B);
  const [wx1, wy1] = proj(c, 2.1, 0.55, B);
  const ww = wx1 - wx0;
  const wh = wy1 - wy0;
  const hy = proj(c, 0, 0, B)[1];
  const cy = proj(c, 0, 3, B)[1];
  return (
    <g>
      <rect x={-50} y={-50} width={740} height={cy + 51} fill="url(#ceil)" />
      <rect x={-50} y={hy - 1} width={740} height={420} fill="url(#floor)" />
      <rect x={-50} y={cy} width={740} height={hy - cy} fill="#352c6c" />
      {/* window: moon, clouds, city */}
      <clipPath id="win"><rect x={wx0} y={wy0} width={ww} height={wh} /></clipPath>
      <rect x={wx0} y={wy0} width={ww} height={wh} fill="url(#sky)" />
      <g clipPath="url(#win)"><g transform={`translate(${wx0} ${wy0}) scale(${ww / 100} ${wh / 52})`}>
        <circle cx={68} cy={14} r={11} fill="#ffdcae" opacity={0.3} /><circle cx={68} cy={14} r={7} fill="#fff3d6" /><circle cx={66} cy={12} r={1.6} fill="#e9cfae" />
        <path d={`M${10 + t * 0.7},20 h18 v-3 h10 v3 h12 v3 h-40Z M${60 + t * 0.4},26 h24 v3 h-30 v-3Z`} fill="#9a75c4" opacity={0.8} />
        {[0, 9, 17, 27, 36, 47, 56, 66, 77, 87].map((x, i) => <rect key={i} x={x} y={52 - 10 - rnd(i) * 20} width={11} height={40} fill={i % 2 ? '#241c56' : '#312768'} />)}
        {Array.from({length: 34}).map((_, i) => <rect key={i} x={2 + rnd(i + 50) * 94} y={37 + rnd(i + 90) * 14} width={1.5} height={1.5} fill="#ffd27a" opacity={Math.sin(t * 0.7 + i * 5) > -0.8 ? 1 : 0.2} />)}
      </g></g>
      <g fill="none" stroke={INK}><rect x={wx0} y={wy0} width={ww} height={wh} strokeWidth={2.4} /><path d={`M${wx0 + ww / 3},${wy0} v${wh} M${wx0 + (ww * 2) / 3},${wy0} v${wh}`} strokeWidth={1.8} /></g>
      {/* floor tiles */}
      <g stroke="#6a5fc0" strokeWidth={0.8} opacity={0.42}>
        {Array.from({length: 13}).map((_, i) => {const a = proj(c, -6 + i, 0, c.z + 0.9); const b = proj(c, -6 + i, 0, B); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;})}
        {Array.from({length: 13}).map((_, i) => {const y = proj(c, 0, 0, i + 0.9)[1]; return i + 0.9 - c.z > 0.6 ? <line key={i} x1={-50} x2={690} y1={y} y2={y} /> : null;})}
      </g>
      {/* moonlight + LED reflections on the floor */}
      <polygon points={quad(c, [[-1.4, 0, 12.8], [1.9, 0, 12.8], [1.1, 0, 5.2], [-1.6, 0, 5.2]])} fill="#e59ac8" opacity={0.16} />
      <polygon points={quad(c, [[-2.3, 0, 1.6], [-2.3, 0, 12], [-1.35, 0, 12], [-1.35, 0, 1.6]])} fill="#46dff5" opacity={0.15 * p} />
      {/* ceiling strips */}
      {[3, 5.2, 7.6, 10.2].map((z, i) => (
        <g key={i} opacity={i === 1 ? p * 0.9 : 0.25 + p * 0.75}>
          <polygon points={quad(c, [[-0.95, 3, z], [0.95, 3, z], [0.95, 3, z + 0.35], [-0.95, 3, z + 0.35]])} fill="#c4b8ff" stroke={INK} strokeWidth={1.2} />
          <polygon points={quad(c, [[-0.8, 3, z + 0.08], [0.8, 3, z + 0.08], [0.8, 3, z + 0.27], [-0.8, 3, z + 0.27]])} fill="#f8f4ff" />
        </g>
      ))}
      {/* overhead cable trays */}
      {[-1.75, 1.9].map((x, i) => <polygon key={i} points={quad(c, [[x, 2.82, 1.3], [x + 0.28, 2.82, 1.3], [x + 0.28, 2.82, 12.8], [x, 2.82, 12.8]])} fill="#171133" stroke="#5a50a8" strokeWidth={0.8} />)}
      <RackSide c={c} X={2.75} z0={5.4} n={8} seed={900} t={t} p={p} />
      <RackSide c={c} X={-2.3} z0={1.7} n={13} seed={100} t={t} p={p} />
    </g>
  );
};

export const Dust: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 34, o = 0.6}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const x = (rnd(i) * 680 + t * (4 + rnd(i + 8) * 9)) % 680 - 20;
    const y = (rnd(i + 20) * 380 - t * (3 + rnd(i + 4) * 6) + 3800) % 380 - 10;
    return <rect key={i} x={x} y={y} width={1.4} height={1.4} fill={i % 4 ? '#9befff' : '#ffc9e4'} opacity={o * (0.45 + 0.55 * Math.sin(t * 1.4 + i * 2))} />;
  })}</g>
);

/** Pixel-font text, snapped to the 640×360 output grid. */
export const Px: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle'; children: React.ReactNode}> = ({x, y, s = 8, c = '#fff', a = 'start', children}) => (
  <text x={Math.round(x)} y={Math.round(y)} fontFamily="PressStart" fontSize={s} fill={c} textAnchor={a}>{children}</text>
);

export const Mug: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#e2574c'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M12,-13 Q20,-13 19,-7 Q18,-2 12,-3" fill="none" stroke={INK} strokeWidth={4.4} /><path d="M12,-13 Q20,-13 19,-7 Q18,-2 12,-3" fill="none" stroke={c} strokeWidth={2} />
    <path d="M-6,-17 H13 V-2 Q13,1 9,1 H-2 Q-6,1 -6,-2Z" fill={c} stroke={INK} strokeWidth={1.5} /><path d="M8,-15 H11.5 V-2 Q11,-0.5 8,-0.5Z" fill="#ff9b85" /><ellipse cx={3.5} cy={-17} rx={9.4} ry={2.3} fill="#3b2027" stroke={INK} strokeWidth={1.2} />
  </g>
);

/** Desk, side-on monitor, lamp and clutter. Origin = desk top, left edge. */
export const Desk: React.FC<{t: number; p: number}> = ({t, p}) => {const gold = useContext(LightCtx) === '#ffb347'; return (
  <g>
    <path d="M14,8 V76 M196,8 V76" stroke={INK} strokeWidth={10} /><path d="M14,8 V75 M196,8 V75" stroke="#5a3350" strokeWidth={7} /><path d="M16,8 V75 M198,8 V75" stroke="#8d5560" strokeWidth={2} />
    <rect x={140} y={9} width={50} height={56} fill="#5a3350" stroke={INK} strokeWidth={1.8} />{[12, 30, 47].map((y) => <g key={y}><rect x={144} y={y} width={42} height={16} fill="#744459" /><rect x={144} y={y} width={42} height={2} fill="#a8706e" /><rect x={159} y={y + 7} width={12} height={2.4} fill="#e3b07a" /></g>)}
    <path d="M-4,0 H214 V9 H-4Z" fill="url(#deskTop)" stroke={INK} strokeWidth={1.8} /><path d="M-2,1.8 H212" stroke="#ffca9e" strokeWidth={1.5} opacity={0.65} />
    <ellipse cx={74} cy={3} rx={64} ry={3.4} fill="#59f0ff" opacity={0.6 * p} />
    {/* tower monitor seen from the side/front */}
    <path d="M104,0 L108,-14 L118,-14 L124,0Z" fill="#2a2352" stroke={INK} strokeWidth={1.6} />
    <path d="M88,-86 L128,-96 L132,-93 L132,-8 L128,-6 L88,-14Z" fill="#322a62" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    <path d="M91,-82 L122,-90 V-13 L91,-18Z" fill={gold ? '#ffe9a8' : '#8cf8ff'} opacity={0.55 + 0.45 * p} /><path d="M94,-78 L119,-84.5 V-18 L94,-22Z" fill={gold ? '#ffa93a' : '#25b9d8'} opacity={0.55 + 0.45 * p} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M97,${-70 + i * 9} L${107 + rnd(i) * 9},${-72.6 + i * 9.4}`} stroke="#d9fdff" strokeWidth={1.8} opacity={0.9} />)}
    <path d="M30,-1 L70,-1 L74,-5 L36,-5Z" fill="#c9c0f0" stroke={INK} strokeWidth={1.3} /><path d="M38,-3.2 H70" stroke="#6b60a8" strokeWidth={1.2} strokeDasharray="2 1.2" />
    <Mug x={80} y={-1} s={0.8} />
    <path d="M144,-2 h26 v-5 h-26Z" fill="#d9596a" stroke={INK} strokeWidth={1.3} /><path d="M147,-7 h22 v-5 h-22Z" fill="#4c78c9" stroke={INK} strokeWidth={1.3} /><path d="M143,-12 h25 v-4 h-25Z" fill="#f2c14e" stroke={INK} strokeWidth={1.3} />
    {/* desk lamp */}
    <path d="M186,0 L186,-5 M186,-4 L200,-40 L178,-64" fill="none" stroke={INK} strokeWidth={4.8} strokeLinejoin="round" /><path d="M186,-4 L200,-40 L178,-64" fill="none" stroke="#e3a04a" strokeWidth={2.2} strokeLinejoin="round" />
    <ellipse cx={186} cy={-2} rx={11} ry={3.4} fill="#e3a04a" stroke={INK} strokeWidth={1.4} /><path d="M184,-72 L160,-58 L170,-47 L190,-62Z" fill="#e3a04a" stroke={INK} strokeWidth={1.7} strokeLinejoin="round" /><path d="M160,-58 L170,-47 L166,-45 L157,-55Z" fill="#fff3c4" />
    <path d="M157,-55 L128,0 H176 L168,-46Z" fill="#ffc873" opacity={0.2 + 0.03 * Math.sin(t * 9)} />
    <circle cx={163} cy={-46} r={40} fill="url(#warm)" opacity={0.6} />
  </g>
);};

export const Chair: React.FC = () => (
  <g>
    <path d="M-34,34 C-44,40 -44,80 -32,92 L-22,92 C-30,74 -29,48 -24,36Z" fill="#4a4186" stroke={INK} strokeWidth={1.8} /><path d="M-37,42 C-41,55 -40,72 -33,86" stroke="#8b80d6" strokeWidth={1.7} fill="none" />
    <path d="M-32,90 H26 Q32,92 28,99 H-28 Q-35,97 -32,90Z" fill="#3a3270" stroke={INK} strokeWidth={1.8} /><path d="M-4,99 V120 M-30,130 L-4,119 L22,130" stroke={INK} strokeWidth={6.5} fill="none" /><path d="M-4,99 V120 M-30,130 L-4,119 L22,130" stroke="#6f65b4" strokeWidth={3} fill="none" />
    {[-30, -4, 22].map((x) => <circle key={x} cx={x} cy={132} r={3.4} fill="#2a2352" stroke={INK} strokeWidth={1.3} />)}
  </g>
);

const Frame: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
  <svg width={1920} height={1080} viewBox="0 0 640 360" style={{position: 'absolute', inset: 0}}>
    <Defs />{children}
    <rect width={640} height={360} fill="#0a0522" opacity={(1 - p) * 0.62} /><rect width={640} height={360} fill="url(#vig)" />
  </svg>
);

const Clock: React.FC<{t: number}> = ({t}) => {
  const y = Math.round(ease(t, T.clock, T.clock + 0.45, -34, 18, Easing.out(Easing.back(1.6))));
  return <g><rect x={22} y={y} width={98} height={26} fill="#c98e1e" /><rect x={23} y={y + 1} width={96} height={24} fill="#f5c542" /><rect x={25} y={y + 3} width={92} height={20} fill="#1d1232" /><Px x={35} y={y + 18} s={8} c="#fff3d6">{`02${Math.floor(t * 2) % 2 ? ' ' : ':'}13`}</Px><Px x={83} y={y + 18} s={8} c="#f5c542">AM</Px></g>;
};

/** Seated figure + desk placed in the room at depth Z. */
export const Station: React.FC<{c: Cam; t: number; p: number; f: Face; type: number; tilt?: number; sam?: React.ReactNode}> = ({c, t, p, f, type, tilt, sam}) => {
  const Z = 3.3;
  const s = F / (Z - c.z) / 104;
  const [x, y] = proj(c, -0.25, 0, Z);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={60} cy={2} rx={175} ry={9} fill="#0b0620" opacity={0.6} />
      <circle cx={125} cy={-160} r={150} fill="url(#glow)" opacity={0.75 * p + 0.1} />
      {sam}
      <g transform="translate(0 -135)"><Chair /><YouSeated f={f} type={type} tilt={tilt} breathe={Math.sin(t * 2.1) * 0.9} lit={0.35 + 0.65 * p} sway={Math.sin(t * 1.2) * 0.6} /></g>
      <g transform="translate(6 -77)"><Desk t={t} p={p} /></g>
    </g>
  );
};
export const Wide: React.FC = () => {
  const t = useTime();
  const c = {x: ease(t, 0, T.screen + 0.5, -0.35, 0.12, Easing.inOut(Easing.sin)), y: 1.42, z: ease(t, 0, T.screen + 0.5, -0.9, 0.65, Easing.inOut(Easing.sin))};
  const typing = t > T.screen - 1.2 ? Math.sin(t * 26) * 1.4 : 0;
  return (
    <Frame p={power(t)}>
      <Room3D c={c} t={t} p={1} />
      <Station c={c} t={t} p={1} f={{blink: lids(t, [1.6, 4.4, 4.7]), mouth: 'flat', look: 0.5}} type={typing} tilt={ease(t, 3, 4, 0, 4)} />
      <Dust t={t} /><Clock t={t} />
    </Frame>
  );
};

export const typed = (t: number, at: number, s: string, cps: number) => s.slice(0, Math.max(0, Math.floor((t - at) * cps)));

export const Bokeh: React.FC<{t: number; dx?: number; p: number; n?: number}> = ({t, dx = 0, p, n = 70}) => (
  <g>
    <rect width={640} height={360} fill="#1a1440" />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 80 - 30 + dx} y={-10} width={62} height={380} fill={i % 2 ? '#28205a' : '#211a4d'} stroke="#120b2b" strokeWidth={5} filter="url(#blur2)" />)}
    {Array.from({length: n}).map((_, i) => <circle key={i} cx={rnd(i) * 660 - 10 + dx * (0.8 + rnd(i) * 0.5)} cy={rnd(i + 31) * 360} r={2.4 + rnd(i + 7) * 5.5} fill={LED[Math.floor(rnd(i + 60) * LED.length)]} opacity={(0.2 + 0.4 * rnd(i + 3)) * (Math.sin(t * (1.4 + rnd(i) * 4) + i) > -0.4 ? 1 : 0.4) * (0.3 + 0.7 * p)} />)}
  </g>
);

export const Screen: React.FC = () => {
  const t = useTime();
  const p = power(t);
  const z = ease(t, T.screen, T.face, 1, 1.32, Easing.inOut(Easing.sin));
  const cursor = Math.floor(t * 2.5) % 2 === 0;
  const you = typed(t, T.type, 'Hello.', 7);
  const l1 = typed(t, T.reply, 'Why did you', 11);
  const l2 = typed(t, T.reply + 1.15, 'make me?', 9);
  const jit = t > T.reply + 1.9 && t < T.reply + 2.05 ? 3 : 0;
  const hb = Math.sin(t * 2.1) * 1.2;
  const key = t > T.type && t < T.type + 0.9;
  return (
    <Frame p={0.45 + 0.55 * p}>
      <Bokeh t={t} p={p} dx={-(z - 1) * 24} />
      <g transform={`translate(330 150) scale(${z}) translate(-330 -150)`}>
        <ellipse cx={330} cy={160} rx={330} ry={210} fill="url(#glow)" opacity={0.75} />
        <path d="M-60,296 H700 V420 H-60Z" fill="#4e2c48" /><path d="M-60,296 H700 V304 H-60Z" fill="#b06b58" /><path d="M-60,304 H700" stroke={INK} strokeWidth={2} />
        <ellipse cx={330} cy={315} rx={230} ry={20} fill="#51e6ff" opacity={0.28} />
        <path d="M296,268 H364 L374,298 H286Z" fill="#2c2556" stroke={INK} strokeWidth={2.5} /><path d="M300,270 H312 L306,297 H291Z" fill="#6c62b4" />
        <rect x={122} y={36} width={416} height={236} rx={9} fill="#2c2556" stroke={INK} strokeWidth={3} /><path d="M130,41 H530" stroke="#7d73cc" strokeWidth={2.2} /><path d="M126,46 V264" stroke="#5a50a4" strokeWidth={2} />
        <rect x={134} y={48} width={392} height={208} fill="url(#scr)" stroke="#0a0620" strokeWidth={2} />
        <circle cx={330} cy={264} r={2.4} fill="#5dffa5" />
        <clipPath id="sc"><rect x={135} y={49} width={390} height={206} /></clipPath>
        <g clipPath="url(#sc)">
          {Array.from({length: 26}).map((_, i) => <rect key={i} x={134} y={48 + i * 8 + ((t * 6) % 8)} width={392} height={1.4} fill="#39c9e6" opacity={0.09} />)}
          <rect x={134} y={48} width={392} height={17} fill="#0d4a66" /><circle cx={145} cy={56.5} r={2.6} fill="#ff6b7d" /><circle cx={154} cy={56.5} r={2.6} fill="#ffc457" /><circle cx={163} cy={56.5} r={2.6} fill="#5dffa5" />
          <path d="M134,48 L300,48 L190,256 L134,256Z" fill="#9ff6ff" opacity={0.045} />
        </g>
        <g transform={`translate(${jit} 0)`}>
          <text x={156} y={102} fontFamily="PressStart" fontSize={16} fill="#8d84d8">&gt;</text><text x={182} y={102} fontFamily="PressStart" fontSize={16} fill="#f4f0ff">{you}</text>
          {t < T.reply && cursor && <rect x={182 + you.length * 16} y={86} width={11} height={16} fill="#f4f0ff" />}
          <g filter="url(#blur6)" opacity={0.75}><text x={182} y={156} fontFamily="PressStart" fontSize={24} fill="#3be6ff">{l1}</text><text x={182} y={194} fontFamily="PressStart" fontSize={24} fill="#3be6ff">{l2}</text></g>
          <text x={182} y={156} fontFamily="PressStart" fontSize={24} fill="#7ff8ff">{l1}</text><text x={182} y={194} fontFamily="PressStart" fontSize={24} fill="#7ff8ff">{l2}</text>
          {t >= T.reply && cursor && <rect x={182 + (l2 ? l2.length : l1.length) * 24} y={l2 ? 170 : 132} width={15} height={24} fill="#7ff8ff" />}
        </g>
        <path d="M232,318 L428,318 L444,342 L216,342Z" fill="#c3b9ee" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" /><path d="M216,342 H444 V347 H216Z" fill="#7a70b8" stroke={INK} strokeWidth={1.6} />
        {[0, 1, 2].map((r) => Array.from({length: 13}).map((_, k) => {const on = key && Math.floor(t * 9) % 13 === (k * 5 + r * 3) % 13; const x = 236 - r * 4.4 + k * (14.4 + r * 0.66); return <rect key={`${r}-${k}`} x={x} y={320.5 + r * 7 + (on ? 1.4 : 0)} width={12.2} height={5.2} fill={on ? '#8cf8ff' : '#5d5398'} />;}))}
        <Mug x={498} y={316} s={1.9} /><g transform="translate(116 300) rotate(-7)"><rect width={52} height={32} fill="#ffd966" stroke={INK} strokeWidth={1.7} /><path d="M7,9 H42 M7,16 H36 M7,23 H40" stroke="#b27a2e" strokeWidth={1.7} /></g>
        <path d="M528,60 h40 v36 h-40Z" fill="#ff8fb8" stroke={INK} strokeWidth={1.7} transform="rotate(4 540 70)" /><path d="M537,73 h22 M537,81 h17" stroke="#a83d68" strokeWidth={1.7} transform="rotate(4 540 70)" />
      </g>
      {/* over your shoulder, moves faster than the monitor = parallax */}
      <g transform={`translate(${86 - (z - 1) * 90} ${292 + hb + (z - 1) * 70}) scale(${2.7 * (1 + (z - 1) * 0.5)})`}>
        <path d="M-60,60 C-56,34 -30,26 -8,25 C16,25 40,34 48,60Z" fill="#1b5f4c" stroke={INK} strokeWidth={1.6} /><path d="M8,25 C28,27 41,36 47,56" fill="none" stroke="#7ff5ff" strokeWidth={1.7} opacity={0.8} />
        <path d="M-22,28 C-18,20 10,20 15,28 C10,38 -16,38 -22,28Z" fill="#2f9e63" stroke={INK} strokeWidth={1.5} />
        <path d="M-20,22 C-28,10 -28,-14 -20,-22 L-23,-28 L-13,-28 L-10,-35 L-3,-30 L4,-36 L7,-29 L16,-30 L16,-22 L22,-15 L18,-8 L20,4 L15,10 L14,20 L8,16 L4,25 L-2,18 L-8,26 L-12,18Z" fill="#4b2734" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        <path d="M7,-29 L16,-30 L16,-22 L22,-15 L18,-8 L20,4 L15,10 L14,19" fill="none" stroke="#8cf8ff" strokeWidth={1.8} strokeLinejoin="round" /><path d="M4,-30 L3,-12 L-1,-22Z M12,-20 L9,2 L6,-10Z M-10,-27 L-9,-8 L-14,-18Z M10,5 L7,15 L4,4Z" fill="#8a4a3a" />
      </g>
    </Frame>
  );
};

export const Close: React.FC = () => {
  const t = useTime();
  const p = power(t);
  const u = t - T.face;
  const wide = ease(u, 0.45, 0.7, 0, 1, Easing.out(Easing.back(2)));
  const s = ease(u, 0, 3, 5.5, 6.3, Easing.inOut(Easing.sin));
  return (
    <Frame p={0.4 + 0.6 * p}>
      <Bokeh t={t} p={p} dx={-u * 7} n={90} />
      <circle cx={680} cy={170} r={330} fill="url(#glow)" opacity={0.75 * p} />
      <g transform={`translate(${318 - u * 3} ${186 + Math.sin(t * 2.1) * 2}) scale(${s})`}>
        <path d="M-52,60 C-46,36 -30,29 -14,25 L10,25 C24,29 38,36 44,60Z" fill="#2f9e63" stroke={INK} strokeWidth={1.4} /><path d="M-52,60 C-46,36 -30,29 -14,25 L-6,25 L-10,60Z" fill="#1b5f4c" /><path d="M10,25 C24,29 38,36 43,56" fill="none" stroke="#9dfaff" strokeWidth={1.4} opacity={0.8} />
        <Head who="you" sway={Math.sin(t * 1.3) * 0.7} f={{blink: lids(u, [0.3]), wide, brow: wide * 0.8, mouth: u > 0.6 ? 'small' : 'flat', look: 0.5 + Math.sin(t * 2.4) * 0.25, lit: 0.25 + 0.75 * p, reflect: true}} />
        <path d="M-20,25 C-24,34 -8,39 3,37 C14,36 16,29 11,24 C3,31 -9,31 -20,25Z" fill="#38b373" stroke={INK} strokeWidth={1.3} /><path d="M3,37 V50 M9,35 V48" stroke="#efeaff" strokeWidth={1.4} />
      </g>
      <Dust t={t} n={26} o={0.85} />
    </Frame>
  );
};

export const SamShot: React.FC = () => {
  const t = useTime();
  const p = power(t);
  const u = t - T.sam;
  const c = {x: ease(u, 0, 6, -0.42, -0.3, Easing.inOut(Easing.sin)), y: 1.38, z: ease(u, 0, 6, 0.95, 1.5, Easing.inOut(Easing.sin))};
  const enter = T.enter - T.sam;
  const sx = ease(u, enter, enter + 1.2, -255, -92, Easing.out(Easing.quad));
  const lean = ease(u, enter + 0.8, enter + 1.5, 0, 9);
  const talk = t > T.speak && t < T.speak + 1.7 && Math.floor(t * 9) % 2 === 0;
  const stepY = u < enter + 1.1 ? -Math.abs(Math.cos(sx / 17)) * 3 * ease(u, enter + 0.75, enter + 1.1, 1, 0) : 0;
  const turn = u > enter + 1.7;
  const sam = (
    <g transform={`translate(${sx} ${-176 + stepY}) rotate(${lean} 0 172)`}>
      <SamStanding breathe={Math.sin(t * 2.4 + 1) * 0.8} mug={Math.sin(t * 1.7) * 2.5} walk={sx / 17} stride={ease(u, enter + 0.75, enter + 1.15, 1, 0)} lit={0.3 + 0.7 * p} f={{blink: lids(u, [1.2, 3.9]), wide: turn ? 0.5 : 0, brow: turn ? 0.6 : 0, mouth: talk ? 'open' : turn ? 'small' : 'flat', lit: 0.3 + 0.7 * p, look: 0.5}} />
    </g>
  );
  return (
    <Frame p={0.35 + 0.65 * p}>
      <Room3D c={c} t={t} p={p} />
      <Station c={c} t={t} p={p} type={0} tilt={-2} sam={sam} f={{wide: 0.7, brow: 0.5, blink: lids(u, [2.6, 4.8]), mouth: 'small', look: u > 2 && u < 3.4 ? -1.2 : 0.4, lit: 0.3 + 0.7 * p}} />
      <Dust t={t} />
    </Frame>
  );
};

const Fx: React.FC<{at: number; s: string; v?: number; r?: number}> = ({at, s, v = 0.4, r = 1}) => <Audio src={staticFile(`sfx/${s}.mp3`)} from={Math.round(at * 30)} volume={v} playbackRate={r} />;
const SHOTS: [React.FC, number, number][] = [[Wide, 0, T.screen], [Screen, T.screen, T.face], [Close, T.face, T.sam], [SamShot, T.sam, T.end]];

export const FrankSample: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill style={{background: '#0a0620'}}>
      {SHOTS.map(([C, a, b], i) => (t >= a && t < b ? <C key={i} /> : null))}
      <Sequence layout="none">
        <Fx at={T.clock} s="high-up" v={0.25} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} at={T.type + 0.14 * (i + 1)} s="click-8bit" v={0.25} r={1 + i * 0.03} />)}
        <Fx at={T.reply} s="pep-sound-3" v={0.35} /><Fx at={13.3} s="glitch-004" v={0.3} /><Fx at={T.face + 0.8} s="high-up" v={0.2} /><Fx at={16.3} s="glitch-004" v={0.4} /><Fx at={18.6} s="glitch-004" v={0.2} />
      </Sequence>
    </AbsoluteFill>
  );
};
