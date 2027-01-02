// Vector character rigs. Everything is pixelated afterwards by scripts/pixelate.py, so close-ups stay sharp.
import React, {createContext, useContext} from 'react';

export const INK = '#170d26';
export type Pt = [number, number];
/** Rim-light colour of the current shot. */
export const LightCtx = createContext('#5ff0ff');

/** A limb: thick rounded polyline with outline, base, shade and a rim of screen light. */
export const Limb: React.FC<{pts: Pt[]; w: number; c: string; sh: string; rim?: string; ro?: number}> = ({pts, w, c, sh, rim, ro = 0.5}) => {
  const light = useContext(LightCtx);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  const L = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <g>
      <path d={d} {...L} stroke={INK} strokeWidth={w + 2.6} />
      <path d={d} {...L} stroke={sh} strokeWidth={w} />
      <path d={d} {...L} stroke={c} strokeWidth={w * 0.62} transform={`translate(${w * 0.1} ${-w * 0.13})`} />
      <path d={d} {...L} stroke={rim ?? light} strokeWidth={w * 0.12} opacity={ro} transform={`translate(${w * 0.2} ${-w * 0.34})`} />
    </g>
  );
};

export type Face = {blink?: number; wide?: number; mouth?: 'flat' | 'smile' | 'open' | 'small' | 'sad' | 'laugh'; look?: number; lit?: number; brow?: number; reflect?: boolean; blank?: boolean};

const FACE = 'M-15,-14 C-17,2 -14,13 -6,18.5 C0,22.5 8,22 13,17 C17,13 18.4,6 18.2,0 C18,-6 18,-10 17,-16 Z';

const Eye: React.FC<{x: number; rx: number; f: Face; iris: string; n: number; lid?: string; far?: boolean}> = ({x, rx, f, iris, n, lid = '#a86a60', far}) => {
  // sad eyes: the outer corner of the lid droops
  const sad = f.mouth === 'sad' && (f.brow ?? 0) > 0.3 ? 1.7 : 0;
  const [dl, dr] = far ? [-sad * 0.4, sad] : [sad, -sad * 0.4];
  const {blink = 0, wide = 0, look = 0, reflect} = f;
  const ry = (4.7 + wide * 1.1) * (1 - blink);
  const id = `eye${n}`;
  if (ry < 0.7) return <path d={`M${x - rx},3.4 Q${x},5.6 ${x + rx},3.4`} fill="none" stroke={INK} strokeWidth={1.3} strokeLinecap="round" />;
  const ir = 2.9 - wide * 0.45;
  return (
    <g>
      <clipPath id={id}><ellipse cx={x} cy={2} rx={rx} ry={ry} /></clipPath>
      <ellipse cx={x} cy={2} rx={rx} ry={ry} fill="#f4f0ff" />
      <g clipPath={`url(#${id})`}>
        <rect x={x - rx} y={-5} width={rx * 2} height={4.2 - wide * 1.2} fill="#a99cc9" opacity={0.75} />
        <ellipse cx={x + 0.7 + look} cy={2.3 + sad * 0.3} rx={ir * 0.92} ry={ir * 1.15} fill={iris} />
        <ellipse cx={x + 0.7 + look} cy={3.6} rx={ir * 0.6} ry={ir * 0.55} fill="#d99a55" opacity={0.75} />
        <ellipse cx={x + 0.8 + look} cy={2.2} rx={ir * 0.48} ry={ir * 0.66} fill="#120a1c" />
        {reflect ? <rect x={x + 0.4 + look} y={-0.6} width={2} height={1.5} fill="#7ff5ff" /> : <circle cx={x + 1.6 + look} cy={0.8} r={0.8} fill="#fff" />}
        <circle cx={x - 0.6 + look} cy={4} r={0.4} fill="#c9f8ff" opacity={0.8} />
        {sad > 0 && <path d={far ? `M${x + rx + 1},-6 H${x - rx * 0.7} L${x + rx + 1},2.6Z` : `M${x - rx - 1},-6 H${x + rx * 0.7} L${x - rx - 1},2.6Z`} fill={lid} />}
      </g>
      <path d={`M${x - rx - 0.3},${1.4 - ry * 0.35 + dl} Q${x},${2 - ry * 1.32 + sad * 0.75} ${x + rx + 0.3},${1.4 - ry * 0.35 + dr}`} fill="none" stroke={INK} strokeWidth={1.35} strokeLinecap="round" />
    </g>
  );
};

const Mouth: React.FC<{m: Face['mouth']}> = ({m = 'flat'}) => {
  if (m === 'open') return (<g><path d="M5,13.2 Q9,11.6 12.6,13 Q12.6,17.6 8.8,17.7 Q5.2,17.4 5,13.2Z" fill="#4a1428" stroke={INK} strokeWidth={0.8} /><path d="M6.4,16.3 Q9,14.8 11.6,16.2 Q9,18.2 6.4,16.3Z" fill="#d9596a" /></g>);
  if (m === 'laugh') return (<g><path d="M3,11.4 Q9,12.6 14,10.8 Q13.6,18 8.4,18 Q3.8,17.6 3,11.4Z" fill="#4a1428" stroke={INK} strokeWidth={0.8} /><path d="M4,12.2 Q9,13.4 13.4,11.8 L13,13.6 Q9,14.8 4.4,13.8Z" fill="#fff" /></g>);
  if (m === 'small') return <ellipse cx={9.4} cy={14.2} rx={1.7} ry={1.5} fill="#4a1428" stroke={INK} strokeWidth={0.6} />;
  return <path d={m === 'smile' ? 'M4.6,12.8 Q9,16.4 13,12.2' : m === 'sad' ? 'M5.4,15 Q9,12.4 12.6,14.6' : 'M6,14 Q9,14.6 12,13.8'} fill="none" stroke="#6b2838" strokeWidth={1.1} strokeLinecap="round" />;
};

const HAIR_YOU = 'M-15,9 C-21,6 -24,-3 -22.5,-10 L-27,-12 L-21,-17 L-24,-24 L-15,-24.5 L-14,-32 L-6,-28.5 L0,-35 L4,-29 L12,-33 L13,-26.5 L21,-26 L18.5,-20 L23,-14 L18.6,-12.5 L19,-6 L14.5,-12 L12.5,-4.5 L8,-13 L3.5,-3.5 L-0.5,-12.5 L-5,-1.5 L-9,-8 L-10.5,0 L-13,-2 Z';
const HAIR_SAM = 'M-15,8 C-20,2 -21,-12 -17,-20 C-13,-28 0,-31 9,-28.5 C16,-27 20,-22 19.5,-15 L18.5,-8 C17.5,-13 14,-15.5 10,-15.5 C3,-15 -4,-14.5 -8,-15.5 C-10,-11 -10,-5 -11,0 L-13.5,-1 Z';

const Lights: React.FC<{d: string; lit: number}> = ({d, lit}) => (
  <g>
    <path d={d} fill="url(#fShade)" />
    <path d={d} fill="url(#fKey)" opacity={lit} />
  </g>
);

type HeadLook = {skin: string; skinSh: string; hair: string; hairHi: string; front: string; back: string; iris: string; brow: string; strands?: string; glasses?: boolean; scars?: boolean; bald?: boolean; blush?: number};
const BACK_YOU = 'M-17,-20 C-26,-8 -24,10 -14,15 L-6,8 L-4,-18 Z';
const BACK_SAM = 'M-15,-19 C-21,-8 -20,6 -14,11 L-6,6 L-4,-18 Z';
const STR_YOU = 'M-12,-29 L-7,-26 L-9,-15 L-12,-20Z M0,-32 L3,-26 L1,-14 L-3,-22Z M11,-30 L10.5,-24 L8,-16 L6,-23Z M19,-24 L16,-20 L17,-14 L13,-18Z M-22,-22 L-16,-20 L-17,-10 L-20,-15Z M-15,-9 L-13,-4 L-13.5,4 L-16,-1Z M4,-13 L5,-8 L3.4,-5Z M13,-12 L14,-9 L12.6,-6Z';
const STR_SAM = 'M-9,-25 C-2,-29 8,-27 14,-23 C6,-24 -3,-23 -10,-19Z M-15,-17 C-17,-10 -16,-4 -14.5,0 C-14,-6 -13,-12 -12,-16Z';
const HAIR_MARY = 'M-15,6 C-21,-2 -22,-16 -13,-24 C-5,-31 9,-30 15,-24 C20,-19 20,-10 18.6,-3 C17,-10 14,-15 8,-19 C2,-14 -6,-12 -9,-6 C-10.5,-2 -10,3 -12,7 Z';
const BACK_MARY = 'M-13,-20 C-18,-30 -31,-27 -30,-16 C-29,-8 -23,-6 -19,-8 C-21,2 -19,12 -13,16 L-6,8 L-4,-18 Z';
const STR_MARY = 'M-12,-22 C-5,-28 4,-27 8,-20 C1,-22 -7,-19 -13,-12Z M10,-25 C16,-21 18,-14 17.6,-8 C15,-14 12,-18 9,-20Z M-27,-20 C-24,-25 -19,-24 -17,-20 C-21,-21 -24,-18 -25,-13Z';
const HAIR_VICTOR = 'M-15,10 C-20,2 -23,-8 -20,-18 L-23,-22 L-15,-25 C-10,-33 4,-34 12,-29 L20,-31 L18,-24 L23,-20 L19,-15 C19,-10 19,-8 18.4,-5 C16,-12 12,-16 6,-17 L8,-11 C2,-13 -3,-16 -6,-17 C-9,-11 -9.6,-4 -10,3 L-12.5,9 Z';
const BACK_VICTOR = 'M-15,-19 C-24,-8 -24,10 -17,19 L-6,12 L-4,-18 Z';
const STR_VICTOR = 'M-13,-24 C-6,-31 6,-31 11,-27 C4,-28 -6,-25 -13,-16Z M13,-28 L17,-23 L18,-16 C15,-20 12,-23 9,-25Z M-18,-14 C-19,-6 -17,2 -14,6 C-14,0 -14,-8 -13,-13Z';
const HAIR_CREATURE = 'M-14,22 C-22,10 -24,-10 -18,-22 C-11,-33 8,-33 15,-26 C18,-23 19,-21 18.8,-19 C20.5,-14 19.6,-8 18.6,-2 L15.4,-13 L13,-7 L10.4,-16 L6,-8 L4,-17 L-1,-6 L-3,-15 L-8,-3 C-10,4 -8.6,14 -9,24 L-11.4,18 L-14,31 L-15.4,20 L-18,27 Z';
const BACK_CREATURE = 'M-15,-21 C-29,-6 -28,24 -22,44 L-14,38 L-10,46 L-4,30 L-4,-18 Z';
const STR_CREATURE = 'M-12,-24 C-4,-30 6,-29 11,-25 C3,-26 -6,-22 -12,-12Z M-18,-14 C-21,0 -19,14 -14,24 C-15,10 -15,-4 -13,-12Z';
const HAIR_BOB = 'M-16,14 C-23,2 -22,-16 -13,-24 C-5,-31 9,-30 15,-24 C20,-19 19.6,-12 18.6,-7 C10,-9 2,-12 -5,-18 C-8,-8 -8,4 -9,15 Z';
const HAIR_GREY = 'M-15,6 C-20,0 -21,-12 -17,-20 C-13,-28 0,-31 9,-29 C17,-28 20,-22 19,-16 C12,-20 2,-20 -8,-18 C-10,-11 -10,-5 -11,0 L-13.5,3 Z';
export const HEADS: Record<string, HeadLook> = {
  you: {skin: '#f0ae86', skinSh: '#c0705f', hair: '#7a4128', hairHi: '#b46a38', front: HAIR_YOU, back: BACK_YOU, iris: '#6b3a22', brow: '#4b2519', strands: STR_YOU},
  sam: {skin: '#c98560', skinSh: '#8f5147', hair: '#2b2440', hairHi: '#4b4270', front: HAIR_SAM, back: BACK_SAM, iris: '#3c2a28', brow: '#1d1730', strands: STR_SAM, glasses: true},
  mary: {skin: '#f8cdb0', skinSh: '#cf8a86', hair: '#8c3b28', hairHi: '#d2713f', front: HAIR_MARY, back: BACK_MARY, iris: '#2f7a5c', brow: '#6b2c20', strands: STR_MARY, blush: 1},
  victor: {skin: '#ecc0a4', skinSh: '#a9707a', hair: '#2e2338', hairHi: '#5d4a78', front: HAIR_VICTOR, back: BACK_VICTOR, iris: '#3d6fae', brow: '#231a2c', strands: STR_VICTOR},
  byron: {skin: '#f0c2a0', skinSh: '#b4746a', hair: '#4a2c22', hairHi: '#8a5638', front: HAIR_VICTOR, back: BACK_SAM, iris: '#4a6a7a', brow: '#33201a', strands: STR_VICTOR},
  shelley: {skin: '#f3c9a8', skinSh: '#bd8070', hair: '#a8743a', hairHi: '#e0aa5a', front: HAIR_YOU, back: BACK_YOU, iris: '#3d6fae', brow: '#6e4a24', strands: STR_YOU},
  creature: {skin: '#b4bd94', skinSh: '#69786a', hair: '#1c1828', hairHi: '#3f3a58', front: HAIR_CREATURE, back: BACK_CREATURE, iris: '#e6b840', brow: '#2a2632', strands: STR_CREATURE, scars: true, blush: 0},
  boss: {skin: '#e8b090', skinSh: '#a86c62', hair: '#8f92a8', hairHi: '#cfd2e4', front: HAIR_GREY, back: BACK_SAM, iris: '#44546a', brow: '#6a6d82', strands: STR_SAM},
  board1: {skin: '#a86a4a', skinSh: '#6e3f38', hair: '#241a2a', hairHi: '#4c3a58', front: HAIR_BOB, back: BACK_YOU, iris: '#3a2620', brow: '#1d1420', strands: STR_SAM},
  board2: {skin: '#f0b896', skinSh: '#b07064', hair: '#f0b896', hairHi: '#ffe0c8', front: '', back: '', iris: '#4a5a4a', brow: '#7a4a38', bald: true},
};

export const Head: React.FC<{who: string; f: Face; sway?: number}> = ({who, f, sway = 0}) => {
  const {lit = 1, brow = 0, wide = 0} = f;
  const {skin, skinSh, hair, hairHi, front, back, iris, brow: browC, strands, glasses, scars, bald, blush = 0.7} = HEADS[who];
  const n = Object.keys(HEADS).indexOf(who) * 2;
  const by = -5.6 - wide * 1.6 - brow;
  return (
    <g>
      <path d="M-9,12 L-9,27 L7,27 L6,16 Z" fill={skinSh} stroke={INK} strokeWidth={1.3} />
      <path d={back} fill={hair} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
      {bald && <path d="M-15,8 C-21,-4 -19,-24 -6,-28 C8,-32 18,-24 17.6,-12 L4,6Z" fill={skin} stroke={INK} strokeWidth={1.5} />}
      <path d={FACE} fill={skin} stroke={INK} strokeWidth={1.5} />
      {['mom', 'momH', 'mia', 'chief', 'crush', 'm1', 'm2', 'm3', 'm4', 'm5'].includes(who) && <ellipse cx={7} cy={-16} rx={11} ry={6} fill={skinSh} />}
      {bald && <path d="M-14.4,-10 L-12,-18 L14,-20 L16.2,-13 Z" fill={skin} />}
      <clipPath id={`face-${who}`}><path d={FACE} /></clipPath>
      <g clipPath={`url(#face-${who})`}>
        <path d="M-18,-18 L-7,-18 C-10,0 -9,13 3,19.5 C9,22 14,19 16,16 L12,26 L-18,24Z" fill={skinSh} opacity={0.72} />
        <path d="M-16,-14 L20,-14 L20,-8.5 C12,-10 6,-4 -2,-5 C-8,-6 -10,2 -16,4Z" fill={skinSh} opacity={0.55} />
        <ellipse cx={-1.5} cy={10} rx={3.6} ry={2} fill="#e8745f" opacity={0.7 * blush} />
        <ellipse cx={15.5} cy={9.4} rx={2.4} ry={1.7} fill="#e8745f" opacity={0.6 * blush} />
        <path d={FACE} fill="url(#fKey)" opacity={lit * 0.6} />
      </g>
      <path d="M-13,-1 C-18.5,-2.5 -19,7.5 -13.5,8.6 C-11,8.8 -10,3 -13,-1Z" fill={skin} stroke={INK} strokeWidth={1.2} />
      <path d="M-14.2,1.4 C-16.4,2 -16,5.6 -13.8,6" fill="none" stroke={skinSh} strokeWidth={1.1} />
      {!f.blank && <>
      <Eye x={3.2} rx={4} f={f} iris={iris} n={n} lid={skinSh} />
      <Eye x={13.4} rx={2.9} f={f} iris={iris} n={n + 1} lid={skinSh} far />
      <path d="M10.2,5.4 C12.2,7.4 12.2,9.4 9.3,9.8" fill="none" stroke={skinSh} strokeWidth={1.2} strokeLinecap="round" />
      <path d="M10.7,5 L11.3,7.6" stroke="#ffe6cf" strokeWidth={0.7} opacity={0.8} />
      <Mouth m={f.mouth} />
      <path d={`M-1.5,${by + 0.8} Q2.5,${by - 1.8} 7,${by - 0.3 - brow * 1.6}`} fill="none" stroke={browC} strokeWidth={1.9} strokeLinecap="round" />
      <path d={`M11,${by - 0.3 - brow * 1.6} Q14,${by - 1.8} 16.6,${by + 0.8}`} fill="none" stroke={browC} strokeWidth={1.8} strokeLinecap="round" />
      </>}
      <g transform={`translate(${sway * 0.5} 0) skewX(${sway})`}>
        <path d={front} fill={hair} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        {strands && <path d={strands} fill={hairHi} />}
        <Lights d={front} lit={lit * 0.75} />
      </g>
      {scars && (
        <g fill="none" stroke="#4c4a56" strokeWidth={1}>
          <path d="M-4,8 L1,16 M-4.6,11.4 L-1,9.6 M-2.4,14.6 L1.4,12.8" /><path d="M-9,20 H5 M-6,18 V22.4 M-1,18 V22.4 M3,18 V22.4" />
        </g>
      )}
      {glasses && !f.blank && (
        <g fill="none" stroke={INK} strokeWidth={1.5}>
          <rect x={-2.2} y={-3.4} width={10.6} height={10.4} rx={3} fill="#7ff5ff" fillOpacity={0.1 + 0.2 * lit} />
          <rect x={10} y={-3.4} width={7.8} height={10.4} rx={2.6} fill="#7ff5ff" fillOpacity={0.1 + 0.2 * lit} />
          <path d="M8.4,1 L10,1 M-2.2,1 L-12,0" />
          <path d="M0.4,2.4 L4,-2" stroke="#d8fbff" strokeWidth={0.9} opacity={0.9 * lit} />
          <path d="M12,2 L14.6,-1.6" stroke="#d8fbff" strokeWidth={0.8} opacity={0.9 * lit} />
        </g>
      )}
    </g>
  );
};

/** You, seated, facing right. Origin = head centre. Hands follow the typing prop. */
export const YouSeated: React.FC<{f: Face; type?: number; breathe?: number; tilt?: number; lit?: number; sway?: number}> = ({f, type = 0, breathe = 0, tilt = 0, lit = 1, sway}) => {
  const torso = 'M-13,25 C-22,30 -27,52 -25,84 L14,86 C17,66 17,44 11,30 C8,24 -4,22 -13,25Z';
  const hy = 53 + type;
  return (
    <g>
      <Limb pts={[[-8, 84], [30, 86], [32, 122]]} w={17} c="#3f3a5e" sh="#272340" ro={0.3 * lit} />
      <path d="M24,122 L42,122 Q52,124 52,131 L22,131Z" fill="#e9e4f5" stroke={INK} strokeWidth={1.6} />
      <path d="M24,122 L40,122 L43,126 L23,126Z" fill="#2f9e63" />
      <g transform={`translate(0 ${breathe})`}>
        <Limb pts={[[8, 36], [22, 58], [46, 53 - type]]} w={11} c="#237a50" sh="#185840" ro={0.2 * lit} />
        <path d={torso} fill="#2f9e63" stroke={INK} strokeWidth={1.8} />
        <path d="M-13,25 C-22,30 -27,52 -25,84 L-6,85 C-14,66 -12,42 -4,28Z" fill="#1b5f4c" />
        <path d="M-20,70 C-10,74 2,75 15,71 L14,86 L-25,84Z" fill="#1b5f4c" opacity={0.75} />
        <path d={torso} fill="url(#fKey)" opacity={0.7 * lit} />
        <path d="M-17,24 C-22,32 -10,38 4,36 C13,35 14,28 9,24 C2,29 -8,29 -17,24Z" fill="#38b373" stroke={INK} strokeWidth={1.6} />
        <path d="M4,36 L5,48 M9,34 L11,45" stroke="#efeaff" strokeWidth={1.5} strokeLinecap="round" />
        <Limb pts={[[-7, 40], [4, 64], [30, hy]]} w={13} c="#36ad6e" sh="#1f6e52" ro={0.55 * lit} />
        <path d={`M30,${hy - 5.5} Q41,${hy - 6} 45,${hy - 1} Q46,${hy + 3} 40,${hy + 4} L31,${hy + 4.5}Z`} fill="#f0ae86" stroke={INK} strokeWidth={1.4} />
        <path d={`M37,${hy - 4} L43,${hy - 0.5}`} stroke="#fff0dc" strokeWidth={1.1} opacity={0.6} />
      </g>
      <g transform={`translate(0 ${breathe * 0.7}) rotate(${tilt} -3 20)`}><Head who="you" f={f} sway={sway} /></g>
    </g>
  );
};

/** Sam, standing, leaning in with a cold coffee. Origin = head centre. */
export const SamStanding: React.FC<{f: Face; breathe?: number; mug?: number; lit?: number; walk?: number; stride?: number}> = ({f, breathe = 0, mug = 0, lit = 1, walk = 0, stride = 0}) => {
  // walk = phase (radians), stride 0..1 fades the cycle out as he stops
  const leg = (hx: number, rest: number, ph: number): Pt[] => {
    const sw = Math.sin(ph) * stride;
    const up = Math.max(0, Math.cos(ph)) * stride;
    return [[hx, 92], [(hx + rest) / 2 + sw * 13 + up * 7, 134 - up * 4], [rest + sw * 27, 171 - up * 11]];
  };
  const far = leg(-7, -8, walk + Math.PI);
  const near = leg(3, 5, walk);
  const torso = 'M-13,25 C-23,29 -25,48 -22,92 L14,92 C18,68 18,44 11,30 C8,24 -4,22 -13,25Z';
  return (
    <g>
      <Limb pts={far} w={16} c="#4a4568" sh="#2b2745" ro={0.25 * lit} /><path d={`M${far[2][0] - 8},${far[2][1] - 2} h12 q9,1 9,7 h-21Z`} fill="#e9e4f5" stroke={INK} strokeWidth={1.5} />
      <Limb pts={near} w={16} c="#57527a" sh="#332f50" ro={0.3 * lit} /><path d={`M${near[2][0] - 8},${near[2][1] - 2} h12 q9,1 9,7 h-21Z`} fill="#e9e4f5" stroke={INK} strokeWidth={1.5} />
      <g transform={`translate(0 ${breathe})`}>
        <path d={torso} fill="#4c78c9" stroke={INK} strokeWidth={1.8} />
        <path d="M-13,25 C-23,29 -25,48 -22,92 L-5,92 C-13,66 -12,42 -4,28Z" fill="#2c4688" />
        <path d={torso} fill="url(#fKey)" opacity={0.65 * lit} />
        <path d="M-10,23 L2,34 L10,24 L13,31 L4,42 L-13,31Z" fill="#7ba4ea" stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
        <path d="M-6,31 L3,60 L9,33" fill="none" stroke="#e2574c" strokeWidth={2} />
        <rect x={-3} y={58} width={12} height={15} rx={1.5} fill="#f3efff" stroke={INK} strokeWidth={1.3} />
        <rect x={-0.6} y={61} width={4} height={5} fill="#c98560" /><path d="M5,62 H7.4 M5,65 H7.4 M-0.6,69.6 H7" stroke="#8b83b0" strokeWidth={1.2} />
        <g transform={`rotate(${mug} 30 54)`}>
          <path d="M24,38 H43 V57 Q43,61 39,61 H28 Q24,61 24,57Z" fill="#f2e6d6" stroke={INK} strokeWidth={1.6} />
          <path d="M24,38 H30 V61 H28 Q24,61 24,57Z" fill="#b9a4b8" /><path d="M43,43 Q51,43 50,50 Q49,56 43,55" fill="none" stroke={INK} strokeWidth={4.4} /><path d="M43,43 Q51,43 50,50 Q49,56 43,55" fill="none" stroke="#f2e6d6" strokeWidth={1.9} />
          <ellipse cx={33.5} cy={38.4} rx={9.4} ry={2.4} fill="#4a2a24" stroke={INK} strokeWidth={1.2} /><path d="M28,38 Q33,36.8 39,38" stroke="#8a5a45" strokeWidth={0.9} fill="none" />
          <rect x={31} y={46} width={8} height={7} fill="#e2574c" />
        </g>
        <Limb pts={[[-8, 41], [2, 66], [24, 55]]} w={13} c="#5b8ade" sh="#345196" ro={0.5 * lit} />
        <path d="M22,48 Q30,46 33,50 L33,59 Q27,62 21,60Z" fill="#c98560" stroke={INK} strokeWidth={1.4} /><path d="M27,51 H33 M27,55 H33" stroke="#8f5147" strokeWidth={0.9} />
      </g>
      <g transform={`translate(0 ${breathe * 0.7})`}><Head who="sam" f={f} /></g>
    </g>
  );
};

// ───────── General standing / walking / seated person ─────────
type Outfit = {top: string; sh: string; hi: string; pants: string; pantsSh: string; kind: 'suit' | 'coat' | 'dress' | 'hoodie' | 'rags' | 'shirt'; accent?: string; shoe?: string};
export const OUTFITS: Record<string, Outfit> = {
  you: {top: '#2f9e63', sh: '#1b5f4c', hi: '#36ad6e', pants: '#3f3a5e', pantsSh: '#272340', kind: 'hoodie', shoe: '#e9e4f5'},
  sam: {top: '#4c78c9', sh: '#2c4688', hi: '#5b8ade', pants: '#57527a', pantsSh: '#332f50', kind: 'shirt', accent: '#e2574c', shoe: '#e9e4f5'},
  mary: {top: '#2f6b58', sh: '#1a3f42', hi: '#3f8a6c', pants: '#1a3f42', pantsSh: '#12282e', kind: 'dress', accent: '#f0dfc0'},
  victor: {top: '#6e2f4a', sh: '#3d1b38', hi: '#8c4058', pants: '#4a4258', pantsSh: '#2a2438', kind: 'coat', accent: '#f2e6d6', shoe: '#2a1c24'},
  byron: {top: '#33304e', sh: '#1c1a30', hi: '#4a466c', pants: '#c9b79a', pantsSh: '#8f7d68', kind: 'coat', accent: '#f7efe0', shoe: '#2a1c24'},
  shelley: {top: '#7a5a38', sh: '#4a3428', hi: '#96724a', pants: '#5a5668', pantsSh: '#383446', kind: 'coat', accent: '#f7efe0', shoe: '#2a1c24'},
  creature: {top: '#544a5c', sh: '#312a3a', hi: '#6a5e70', pants: '#46404e', pantsSh: '#2a2632', kind: 'rags', shoe: '#2a2028'},
  boss: {top: '#3a3d5c', sh: '#20223a', hi: '#4c5074', pants: '#30324c', pantsSh: '#1c1e32', kind: 'suit', accent: '#d9493e', shoe: '#171422'},
  board1: {top: '#5c3a66', sh: '#36213f', hi: '#744c80', pants: '#36213f', pantsSh: '#22152a', kind: 'suit', accent: '#f0c04a', shoe: '#171422'},
  board2: {top: '#3d5560', sh: '#22333c', hi: '#4f6c78', pants: '#2c3e48', pantsSh: '#1a262e', kind: 'suit', accent: '#5b8ade', shoe: '#171422'},
};
export type Arm = 'down' | 'hold' | 'point' | 'up' | 'write' | 'box' | 'run' | 'reach' | 'desk' | 'shrug' | [Pt, Pt];
const ARMS: Record<Exclude<Extract<Arm, string>, 'run'>, [Pt, Pt]> = {
  down: [[-11, 66], [-5, 91]], hold: [[2, 66], [24, 55]], point: [[14, 48], [40, 38]], up: [[12, 30], [22, 6]], write: [[4, 66], [30, 64]], box: [[0, 66], [28, 66]], reach: [[16, 54], [42, 54]], desk: [[4, 62], [30, 72]], shrug: [[8, 60], [24, 42]],
};

/** Origin = head centre; feet are 178 below. `sit` draws bent legs instead (seat height ≈ 92). */
export const Person: React.FC<{who: string; f?: Face; near?: Arm; far?: Arm; walk?: number; stride?: number; lean?: number; breathe?: number; lit?: number; sit?: boolean; tilt?: number; children?: React.ReactNode; dy?: number}> = ({who, f = {}, near = 'down', far = 'down', walk = 0, stride = 0, lean = 0, breathe = 0, lit = 1, sit, tilt = 0, children, dy = 0}) => {
  const o = OUTFITS[who];
  const run = near === 'run';
  const leg = (hx: number, rest: number, ph: number): Pt[] => {
    const sw = Math.sin(ph) * stride;
    const up = Math.max(0, Math.cos(ph)) * stride;
    return [[hx, 90], [(hx + rest) / 2 + sw * 13 + up * (run ? 16 : 7), 134 - up * 4], [rest + sw * 27 - (run ? up * 12 : 0), 166 - up * (run ? 24 : 11)]];
  };
  const armPts = (a: Arm, side: number): Pt[] => {
    const sh: Pt = side ? [9, 39] : [-7, 41];
    const sw = stride ? Math.sin(walk + (side ? 0 : Math.PI)) * stride : 0;
    if (a === 'run') return [sh, [sh[0] - 6 + sw * 16, 62], [sh[0] + 14 + sw * 20, 58 - sw * 10]];
    const [e, h] = typeof a === 'string' ? ARMS[a] : a;
    const dx = side ? 11 : 0;
    const w = a === 'down' ? sw * 12 : 0;
    return [sh, [e[0] + dx + w * 0.4, e[1]], [h[0] + dx + w, h[1] - Math.abs(w) * 0.2]];
  };
  const ArmC: React.FC<{a: Arm; side: number}> = ({a, side}) => {
    const pts = armPts(a, side);
    const h = pts[2];
    return (<g><Limb pts={pts} w={side ? 11 : 13} c={side ? o.top : o.hi} sh={o.sh} ro={(side ? 0.2 : 0.5) * lit} /><circle cx={h[0] + 3} cy={h[1] + 1} r={5.6} fill={HEADS[who].skin} stroke={INK} strokeWidth={1.4} /><path d={`M${h[0]},${h[1] + 4} q4,2.6 7,-1`} fill="none" stroke={HEADS[who].skinSh} strokeWidth={1.6} /></g>);
  };
  const dress = o.kind === 'dress';
  const coat = o.kind === 'coat';
  const long = coat || o.kind === 'rags';
  const sway = stride ? Math.sin(walk) * 7 * stride : 0;
  const torso = dress ? 'M-12,25 C-20,29 -19,44 -15,54 L13,54 C16,44 16,34 11,29 C7,24 -4,22 -12,25Z' : 'M-13,25 C-23,29 -25,48 -22,92 L14,92 C18,68 18,44 11,30 C8,24 -4,22 -13,25Z';
  const skirt = `M-15,52 L13,52 C18,90 ${27 + sway},140 ${28 + sway},172 Q0,179 ${-32 + sway},172 C${-30 + sway},130 -22,90 -15,52Z`;
  const shoe = (p: Pt) => <path d={`M${p[0] - 9},${p[1] + 3} h13 q9,1 9,8 h-22Z`} fill={o.shoe} stroke={INK} strokeWidth={1.5} />;
  const lf = sit ? ([[-6, 90], [28, 92], [30, 132]] as Pt[]) : leg(-7, -8, walk + Math.PI);
  const ln = sit ? ([[-6, 92], [34, 94], [36, 134]] as Pt[]) : leg(3, 5, walk);
  return (
    <g transform={`translate(0 ${dy}) rotate(${lean} 0 172)`}>
      {!dress && (<g><Limb pts={lf} w={16} c={o.pants} sh={o.pantsSh} ro={0.2 * lit} />{shoe(lf[2])}<Limb pts={ln} w={16} c={o.pants} sh={o.pantsSh} ro={0.3 * lit} />{shoe(ln[2])}</g>)}
      <g transform={`translate(0 ${breathe})`}>
        <ArmC a={far} side={1} />
        {dress && !sit && (<g><path d={skirt} fill={o.top} stroke={INK} strokeWidth={1.8} /><path d={`M-15,52 L-6,52 C-8,100 ${-14 + sway},140 ${-14 + sway},175 L${-32 + sway},172 C${-30 + sway},130 -22,90 -15,52Z`} fill={o.sh} /><path d={`M4,56 C6,100 ${10 + sway},140 ${11 + sway},174 M-3,56 C-3,100 ${-3 + sway},140 ${-2 + sway},175`} stroke={o.sh} strokeWidth={2} fill="none" /><path d={skirt} fill="url(#fKey)" opacity={0.6 * lit} /></g>)}
        {dress && sit && (<g><path d="M-16,52 L13,52 C20,72 46,80 48,96 L54,146 Q30,154 14,148 L10,108 L-20,104Z" fill={o.top} stroke={INK} strokeWidth={1.8} /><path d="M-16,52 L-4,52 C-4,80 4,96 14,110 L16,148 L10,108 L-20,104Z" fill={o.sh} /><path d="M-16,52 L13,52 C20,72 46,80 48,96 L54,146 Q30,154 14,148 L10,108 L-20,104Z" fill="url(#fKey)" opacity={0.6 * lit} /></g>)}
        {long && !sit && (<path d={`M-22,78 L14,78 C18,100 ${20 + sway * 0.6},120 ${18 + sway},${o.kind === 'rags' ? 118 : 130} L${8 + sway},${o.kind === 'rags' ? 110 : 128} L4,96 L${-6 + sway * 0.6 - stride * 6},${o.kind === 'rags' ? 122 : 134} L${-28 + sway * 0.6 - stride * 16},${128 - stride * 8} C-27,110 -25,96 -22,78Z`} fill={o.sh} stroke={INK} strokeWidth={1.7} strokeLinejoin="round" />)}
        <path d={torso} fill={o.top} stroke={INK} strokeWidth={1.8} />
        <path d={dress ? 'M-12,25 C-20,29 -19,44 -15,54 L-6,54 C-9,44 -8,34 -4,28Z' : 'M-13,25 C-23,29 -25,48 -22,92 L-5,92 C-13,66 -12,42 -4,28Z'} fill={o.sh} />
        <path d={torso} fill="url(#fKey)" opacity={0.65 * lit} />
        {(o.kind === 'suit' || coat) && (<g><path d="M-8,24 L4,54 L12,28 Q4,22 -8,24Z" fill={coat ? o.accent : '#f0ecff'} stroke={INK} strokeWidth={1.2} />{o.kind === 'suit' ? <path d="M2,32 L6,32 L7,50 L4,55 L1.4,48Z" fill={o.accent} stroke={INK} strokeWidth={0.9} /> : <path d="M-2,28 Q4,36 10,28 L8,38 Q4,34 0,39Z" fill="#fff" stroke={INK} strokeWidth={1} />}<path d="M-11,24 L-1,40 L4,58 L-8,44Z M13,28 L12,40 L4,58 L9,38Z" fill={o.hi} stroke={INK} strokeWidth={1.1} /><circle cx={5} cy={66} r={1.4} fill={INK} /><circle cx={5} cy={76} r={1.4} fill={INK} /></g>)}
        {dress && (<g><path d="M-10,24 C-4,34 8,34 12,28 L10,24 Z" fill={HEADS[who].skin} stroke={INK} strokeWidth={1.1} /><path d="M-16,50 L14,50 L13,56 L-16,56Z" fill={o.accent} stroke={INK} strokeWidth={1.2} /></g>)}
        {o.kind === 'hoodie' && (<g><path d="M-17,24 C-22,32 -10,38 4,36 C13,35 14,28 9,24 C2,29 -8,29 -17,24Z" fill="#38b373" stroke={INK} strokeWidth={1.6} /><path d="M4,36 L5,48 M9,34 L11,45" stroke="#efeaff" strokeWidth={1.5} strokeLinecap="round" /><path d="M-6,70 L12,70 L14,84 L-10,84Z" fill={o.sh} stroke={INK} strokeWidth={1.1} /></g>)}
        {o.kind === 'shirt' && (<g><path d="M-10,23 L2,34 L10,24 L13,31 L4,42 L-13,31Z" fill="#7ba4ea" stroke={INK} strokeWidth={1.3} /><path d="M-6,31 L3,60 L9,33" fill="none" stroke={o.accent} strokeWidth={2} /><rect x={-3} y={58} width={12} height={15} rx={1.5} fill="#f3efff" stroke={INK} strokeWidth={1.3} /></g>)}
        {o.kind === 'rags' && (<g><path d="M-14,58 L-4,54 L0,64 L-10,70Z" fill="#7a6a58" stroke={INK} strokeWidth={1.1} /><path d="M2,40 L12,36 M4,46 L14,43" stroke="#8a7a8e" strokeWidth={1.4} /></g>)}
        {children}
        <ArmC a={near} side={0} />
      </g>
      <g transform={`translate(0 ${breathe * 0.7}) rotate(${tilt} -3 20)`}><Head who={who} f={{lit, ...f}} /></g>
    </g>
  );
};
