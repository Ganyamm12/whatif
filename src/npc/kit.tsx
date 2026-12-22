import React from 'react';
import {ItemBox, Look, LOOKS, makeWords, P, R, Sprite, stepOf, Txt} from '../video/engine';
import aligned from './aligned.json';

export const {at, endOf, duration: DURATION} = makeWords(aligned as unknown as {words: unknown; duration: number});

// New scene colours (flat, outlined where they are shapes).
export const C = {
  sand: '#F2D68A',
  sea: '#3FA3C8',
  seaDark: '#2E86AD',
  pinkB: '#E8A0B8',
  mint: '#8FD3C8',
  peach: '#F5C9A0',
  lav: '#B8A0E0',
  road: '#4A4458',
  walk: '#C9BFA8',
  leaf: '#3FA36B',
  leafDark: '#2B7A50',
  trunk: '#9B6A3A',
  sunsetTop: '#E8826E',
  sunsetLow: '#F5C542',
  nightSky: '#1E1636',
  neonPink: '#FF5FA2',
  neonCyan: '#4FE3E3',
  marker: '#4FE36B',
};

export const DOT: Look = {top: P.pink, shade: P.pinkDark, hair: '#6B3B2A', hairStyle: 'long', long: true};
export const RED_PLAYER: Look = {top: P.red, shade: P.redDark, hair: P.outline};
export const LEO: Look = {top: '#F5C542', shade: '#C98E1E', hair: '#6B3B2A'};
export const PLAYER2: Look = {top: P.blue, shade: P.blueDark, hair: '#C9752E'};
export const NPC_A: Look = {top: C.mint, shade: '#5FA89E', hair: '#3B2A20'};
export const NPC_B: Look = {top: C.lav, shade: '#8A74B8', hair: '#C9A27A', hairStyle: 'long'};
export const DEV: Look = {top: '#6E6874', shade: '#4E4A54', hair: '#3B2A20'};

type SP = Omit<React.ComponentProps<typeof Sprite>, 'look'>;

/** You: green hoodie + white paper vendor hat. */
export const You: React.FC<SP & {o?: number}> = ({o = 1, ...p}) => (
  <g opacity={o}>
    <Sprite {...p} look={LOOKS.you} />
    <g transform={`translate(${Math.round(p.x)} ${Math.round(p.y) + (p.squash ?? 0)}) scale(${p.flip ? -1 : 1} 1)`}>
      <R x={-6} y={-35} w={12} h={4} c={P.outline} />
      <R x={-5} y={-34} w={10} h={3} c={P.white} />
      <R x={-5} y={-32} w={10} h={1} c={P.red} />
    </g>
  </g>
);

export const Dot: React.FC<SP & {o?: number}> = ({o = 1, ...p}) => (
  <g opacity={o}>
    <Sprite {...p} look={DOT} />
  </g>
);

/** Green diamond marker floating over a player's head (+ optional name tag). */
export const Marker: React.FC<{x: number; y: number; t: number; tag?: string}> = ({x, y, t, tag}) => {
  const b = stepOf(t) % 8 < 4 ? 0 : 1;
  return (
    <g>
      <R x={x - 1} y={y - 46 + b} w={2} h={1} c={C.marker} />
      <R x={x - 2} y={y - 45 + b} w={4} h={1} c={C.marker} />
      <R x={x - 3} y={y - 44 + b} w={6} h={2} c={C.marker} />
      <R x={x - 2} y={y - 42 + b} w={4} h={1} c={C.marker} />
      <R x={x - 1} y={y - 41 + b} w={2} h={1} c={C.marker} />
      {tag ? (
        <g>
          <R x={x - tag.length * 3 - 3} y={y - 57 + b} w={tag.length * 6 + 6} h={9} c={P.outline} />
          <Txt x={x} y={y - 50 + b} s={6} a="middle" c={C.marker}>
            {tag}
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Player: React.FC<SP & {look: Look; t: number; tag?: string}> = ({look, t, tag, ...p}) => (
  <g>
    <Sprite {...p} look={look} />
    <Marker x={p.x} y={p.y} t={t} tag={tag} />
  </g>
);

/** Palm tree; x = trunk centre, y = ground. */
export const Palm: React.FC<{x: number; y: number; shake?: boolean; t?: number}> = ({x, y, shake, t = 0}) => {
  const dx = shake && stepOf(t) % 2 ? 2 : 0;
  return (
    <g>
      {Array.from({length: 8}).map((_, i) => (
        <R key={i} x={x - 2 + Math.floor(i / 3) + (i > 5 ? dx : 0)} y={y - 8 - i * 6} w={4} h={7} c={i % 2 ? C.trunk : '#7E4A34'} />
      ))}
      <g transform={`translate(${x + 1 + dx} ${y - 56})`}>
        <R x={-16} y={-2} w={32} h={4} c={C.leafDark} />
        <R x={-14} y={-5} w={12} h={4} c={C.leaf} />
        <R x={2} y={-5} w={12} h={4} c={C.leaf} />
        <R x={-20} y={2} w={8} h={3} c={C.leaf} />
        <R x={12} y={2} w={8} h={3} c={C.leaf} />
        <R x={-6} y={-8} w={12} h={4} c={C.leaf} />
        <R x={-2} y={0} w={4} h={4} c="#7E4A34" />
      </g>
    </g>
  );
};

/** Hot dog cart; x = centre, y = ground. */
export const Cart: React.FC<{x: number; y: number; broken?: boolean}> = ({x, y, broken}) => (
  <g>
    <R x={x - 1} y={y - 52} w={2} h={26} c={P.outline} />
    {[0, 1, 2, 3, 4].map((i) => (
      <R key={i} x={x - 20 + i * 8} y={y - 56 + (i === 0 || i === 4 ? 2 : 0)} w={8} h={6} c={i % 2 ? P.white : P.red} />
    ))}
    <R x={x - 18} y={y - 27} w={36} h={15} c={P.outline} />
    <R x={x - 17} y={y - 26} w={34} h={13} c={broken ? '#BDBDBD' : P.white} />
    <R x={x - 17} y={y - 26} w={34} h={3} c={P.red} />
    <R x={x - 12} y={y - 20} w={10} h={3} c="#C9752E" />
    <R x={x - 11} y={y - 21} w={8} h={1} c={P.red} />
    <Txt x={x + 9} y={y - 15} s={5} a="middle" c={P.redDark}>
      HOT
    </Txt>
    <R x={x - 14} y={y - 12} w={6} h={6} c={P.outline} />
    <R x={x + 8} y={y - 12} w={6} h={6} c={P.outline} />
    <R x={x - 12} y={y - 10} w={2} h={2} c="#8A8494" />
    <R x={x + 10} y={y - 10} w={2} h={2} c="#8A8494" />
    {broken ? <R x={x - 6} y={y - 26} w={2} h={13} c={P.outline} /> : null}
  </g>
);

/** Little sports car; x = left, y = ground. */
export const SportsCar: React.FC<{x: number; y: number; c?: string; upside?: boolean}> = ({x, y, c = P.red, upside}) => (
  <g transform={upside ? `translate(0 ${2 * y - 14}) scale(1 -1)` : undefined}>
    <R x={x} y={y - 12} w={40} h={8} c={P.outline} />
    <R x={x + 1} y={y - 11} w={38} h={6} c={c} />
    <R x={x + 10} y={y - 18} w={20} h={7} c={P.outline} />
    <R x={x + 12} y={y - 17} w={16} h={5} c={P.sky} />
    <R x={x + 4} y={y - 5} w={8} h={5} c={P.outline} />
    <R x={x + 28} y={y - 5} w={8} h={5} c={P.outline} />
    <R x={x + 36} y={y - 10} w={3} h={2} c={P.gold} />
  </g>
);

type Mode = 'day' | 'sunset' | 'night';
const BUILD: [number, number, string][] = [
  [-10, 70, C.pinkB],
  [56, 50, C.mint],
  [112, 80, C.peach],
  [186, 58, C.lav],
  [250, 84, C.pinkB],
];

/** Billboard on two poles over the street. */
export const Billboard: React.FC<{t: number; kind: 'ad' | 'static' | 'update' | 'midnight'}> = ({t, kind}) => {
  const step = stepOf(t);
  return (
    <g>
      <R x={214} y={40} w={3} h={30} c={P.outline} />
      <R x={283} y={40} w={3} h={30} c={P.outline} />
      <R x={196} y={8} w={108} h={36} c={P.outline} />
      <R x={198} y={10} w={104} h={32} c={kind === 'ad' ? P.sky : '#141018'} />
      {kind === 'ad' ? (
        <g>
          <R x={226} y={20} w={14} h={7} c={P.outline} />
          <R x={244} y={20} w={14} h={7} c={P.outline} />
          <R x={240} y={22} w={4} h={2} c={P.outline} />
          <Txt x={250} y={37} s={6} a="middle" c={P.outline}>
            SHADES
          </Txt>
        </g>
      ) : kind === 'static' ? (
        Array.from({length: 24}).map((_, i) => (
          <R key={i} x={200 + ((i * 29 + step * 13) % 98)} y={12 + ((i * 17 + step * 7) % 28)} w={6} h={2} c={i % 2 ? '#BDBDBD' : '#54405A'} />
        ))
      ) : (
        <g>
          <Txt x={250} y={24} s={6} a="middle" c={C.neonCyan}>
            UPDATE 1.01
          </Txt>
          {kind === 'midnight' ? (
            <Txt x={250} y={36} s={6} a="middle" c={step % 4 < 3 ? C.neonPink : '#7A2C50'}>
              MIDNIGHT
            </Txt>
          ) : null}
        </g>
      )}
    </g>
  );
};

/** The beach street. Ground line (sidewalk) at y=150, road below. */
export const BeachStreet: React.FC<{t: number; mode?: Mode; billboard?: 'ad' | 'static' | 'update' | 'midnight'; palms?: boolean}> = ({t, mode = 'day', billboard, palms = true}) => {
  const step = stepOf(t);
  const sky = mode === 'day' ? P.sky : mode === 'sunset' ? C.sunsetTop : C.nightSky;
  return (
    <g>
      <R x={-20} y={-20} w={360} h={110} c={sky} />
      {mode === 'sunset' ? <R x={-20} y={50} w={360} h={40} c={C.sunsetLow} /> : null}
      {mode === 'day' ? <R x={(20 + step / 3) % 360 - 20} y={14} w={26} h={6} c={P.white} /> : null}
      {mode === 'night' ? [30, 90, 150, 210, 270].map((x, i) => <R key={x} x={x} y={10 + (i % 3) * 8} w={1} h={1} c={P.white} o={(step + i) % 5 ? 1 : 0.3} />) : null}
      <R x={-20} y={84} w={360} h={14} c={mode === 'night' ? '#1E3A5A' : C.sea} />
      <R x={(step * 2) % 40 - 20} y={88} w={360} h={1} c={mode === 'night' ? '#2E86AD' : P.white} o={0.6} />
      {BUILD.map(([x, w, c], i) => (
        <g key={i}>
          <R x={x} y={58 + (i % 2) * 10} w={w} h={92 - (i % 2) * 10} c={P.outline} />
          <R x={x + 1} y={59 + (i % 2) * 10} w={w - 2} h={91 - (i % 2) * 10} c={mode === 'night' ? '#3A3050' : c} />
          {Array.from({length: Math.floor((w - 8) / 12)}).map((_, k) =>
            [0, 1, 2].map((r) => (
              <R
                key={`${k}-${r}`}
                x={x + 6 + k * 12}
                y={70 + (i % 2) * 10 + r * 18}
                w={6}
                h={8}
                c={mode === 'night' ? ((k + r + i) % 3 ? '#F2D68A' : '#2A2238') : '#2E86AD'}
              />
            )),
          )}
          {mode === 'night' && i % 2 === 0 ? <R x={x + 4} y={62} w={w - 8} h={2} c={i === 2 ? C.neonCyan : C.neonPink} /> : null}
        </g>
      ))}
      {billboard ? <Billboard t={t} kind={billboard} /> : null}
      <R x={-20} y={136} w={360} h={14} c={mode === 'night' ? '#6E6874' : C.walk} />
      <R x={-20} y={150} w={360} h={40} c={C.road} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <R key={i} x={i * 44} y={166} w={20} h={2} c={P.white} o={0.8} />
      ))}
      {palms ? (
        <>
          <Palm x={40} y={140} />
          <Palm x={300} y={140} />
        </>
      ) : null}
      {mode === 'night' ? <R x={-20} y={-20} w={360} h={220} c={P.outline} o={0.15} /> : null}
    </g>
  );
};

/** Sunset rooftop where you and Dot sit. */
export const Rooftop: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={120} c={C.sunsetTop} />
    <R x={-20} y={60} w={360} h={50} c={C.sunsetLow} />
    <R x={136} y={56} w={48} h={24} c="#F5E07A" />
    <R x={130} y={62} w={60} h={12} c="#F5E07A" />
    <R x={-20} y={84} w={360} h={20} c={C.seaDark} />
    {[0, 1, 2].map((i) => (
      <R key={i} x={((stepOf(t) * 2 + i * 90) % 360) - 20} y={90 + i * 4} w={30} h={1} c="#F5E07A" />
    ))}
    {[10, 60, 230, 280].map((x, i) => (
      <R key={x} x={x} y={70 - (i % 2) * 14} w={36} h={40 + (i % 2) * 14} c="#7A4A6A" />
    ))}
    <R x={-20} y={130} w={360} h={60} c="#6E4A5A" />
    <R x={-20} y={126} w={360} h={6} c="#8A5A6A" />
  </g>
);

/** Top-right game clock box. */
export const ClockHUD: React.FC<{text: string}> = ({text}) => <ItemBox cx={44} y={6} text={text} icon="none" />;

/** Reset wipe: white bars close in 4 steps from `from`, then open in 4 steps. */
export const ResetWipe: React.FC<{t: number; from: number}> = ({t, from}) => {
  const p = Math.floor((t - from) / 0.1);
  if (p < 0 || p >= 8) return null;
  const h = (p < 4 ? p + 1 : 8 - p) * 23;
  return (
    <g>
      <R x={0} y={0} w={320} h={h} c={P.white} />
      <R x={0} y={180 - h} w={320} h={h} c={P.white} />
    </g>
  );
};

/** Pixel glitch bars. */
export const GlitchBars: React.FC<{t: number; o?: number}> = ({t, o = 0.55}) => (
  <g>
    {Array.from({length: 8}).map((_, i) => (
      <R key={i} x={((stepOf(t) * 37 + i * 53) % 120) - 60} y={i * 22 + ((stepOf(t) * 7) % 10)} w={440} h={5} c={i % 2 ? C.neonCyan : C.neonPink} o={o} />
    ))}
  </g>
);

/** Translucent camera cone from (x,y) widening to the right (or left with dir=-1). */
export const CameraCone: React.FC<{x: number; y: number; len: number; dir?: 1 | -1}> = ({x, y, len, dir = 1}) => (
  <g>
    {Array.from({length: Math.floor(len / 4)}).map((_, i) => (
      <R key={i} x={dir === 1 ? x + i * 4 : x - i * 4 - 4} y={y - i} w={4} h={i * 2 + 2} c={P.gold} o={0.28} />
    ))}
  </g>
);

/** Gold shield outline around a sprite. */
export const Shield: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const c = stepOf(t) % 4 < 2 ? P.gold : '#F5E07A';
  return (
    <g>
      <R x={x - 12} y={y - 42} w={24} h={2} c={c} />
      <R x={x - 12} y={y + 1} w={24} h={2} c={c} />
      <R x={x - 14} y={y - 40} w={2} h={41} c={c} />
      <R x={x + 12} y={y - 40} w={2} h={41} c={c} />
    </g>
  );
};

/** Eye close-up (C shots of the 'you' face): lids close in steps when `lid` 0..4. */
export const BigEye: React.FC<{lid?: number; wide?: boolean}> = ({lid = 0, wide}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c={P.skin} />
    <R x={-20} y={-20} w={360} h={50} c="#4A2C2A" />
    <R x={110} y={60} w={wide ? 70 : 50} h={wide ? 70 : 50} c={P.outline} />
    {wide ? <R x={114} y={64} w={20} h={20} c={P.white} /> : null}
    <R x={100} y={50} w={90} h={lid * 22} c={P.skin} />
    <R x={60} y={130} w={20} h={10} c={P.cheek} />
  </g>
);
