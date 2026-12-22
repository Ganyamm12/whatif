import React from 'react';
import {Look, makeWords, P, R, Sprite, stepOf, Txt} from '../video/engine';
import aligned from './aligned.json';

export const {at, endOf, duration: DURATION} = makeWords(aligned as unknown as {words: unknown; duration: number});

export const C = {
  cyan: '#4FE3E3',
  cyanDark: '#2E9AA8',
  ice: '#BEE8F5',
  ok: '#4FC36B',
  board: '#F4EBD9',
  ink: '#3D5A9E',
  room: '#4A3E5A',
  roomNight: '#2A2238',
  dawn: '#F5C9A0',
  sea: '#2E5A8A',
  land: '#5E8C3A',
};

export const MIA: Look = {top: P.orange, shade: P.orangeDark, hair: '#6B3B2A'};
export const SUIT: Look = {top: P.suit, shade: '#1C1C26', hair: '#3B2A20', tie: P.red};
export const NURSE: Look = {top: P.teal, shade: P.tealDark, hair: '#6B3B2A', pants: P.teal, hairStyle: 'long'};
export const PERELMAN: Look = {top: '#6E6874', shade: '#4E4A54', hair: '#3B2A20'};

type SP = Omit<React.ComponentProps<typeof Sprite>, 'look'>;

/** Mia: orange top, two pigtails. */
export const Mia: React.FC<SP> = (p) => (
  <g>
    <Sprite {...p} look={MIA} />
    <g transform={`translate(${Math.round(p.x)} ${Math.round(p.y) + (p.squash ?? 0)}) scale(${p.flip ? -1 : 1} 1)`}>
      <R x={-9} y={-28} w={4} h={6} c={P.outline} />
      <R x={-8} y={-27} w={2} h={4} c="#6B3B2A" />
      <R x={5} y={-31} w={3} h={2} c="#6B3B2A" />
    </g>
  </g>
);

/** Perelman: plain sprite + beard. */
export const Perelman: React.FC<SP> = (p) => (
  <g>
    <Sprite {...p} look={PERELMAN} />
    <g transform={`translate(${Math.round(p.x)} ${Math.round(p.y)}) scale(${p.flip ? -1 : 1} 1)`}>
      <R x={-1} y={-24} w={6} h={5} c="#3B2A20" />
    </g>
  </g>
);

/** The AI: glowing cyan chip with a pixel face. cx,cy centre; 30×30 at k=1. */
export const AIChip: React.FC<{cx: number; cy: number; k?: number; t: number; mood?: 'happy' | 'blank' | 'zap'}> = ({cx, cy, k = 1, t, mood = 'happy'}) => {
  const st = stepOf(t);
  const glow = st % 6 < 3;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      {glow || mood === 'zap' ? <R x={-20} y={-20} w={40} h={40} c={C.cyan} o={mood === 'zap' ? 0.35 : 0.18} /> : null}
      {[-10, -4, 2, 8].map((p) => (
        <g key={p}>
          <R x={p} y={-19} w={2} h={4} c="#BDBDBD" />
          <R x={p} y={15} w={2} h={4} c="#BDBDBD" />
          <R x={-19} y={p} w={4} h={2} c="#BDBDBD" />
          <R x={15} y={p} w={4} h={2} c="#BDBDBD" />
        </g>
      ))}
      <R x={-15} y={-15} w={30} h={30} c={P.outline} />
      <R x={-14} y={-14} w={28} h={28} c={C.cyanDark} />
      <R x={-12} y={-12} w={24} h={24} c={C.cyan} />
      {st % 20 === 0 ? (
        <>
          <R x={-7} y={-3} w={4} h={1} c={P.outline} />
          <R x={3} y={-3} w={4} h={1} c={P.outline} />
        </>
      ) : (
        <>
          <R x={-7} y={-5} w={4} h={4} c={P.outline} />
          <R x={3} y={-5} w={4} h={4} c={P.outline} />
        </>
      )}
      {mood === 'happy' ? <R x={-4} y={4} w={8} h={2} c={P.outline} /> : mood === 'zap' ? <R x={-3} y={3} w={6} h={4} c={P.outline} /> : <R x={-3} y={5} w={6} h={1} c={P.outline} />}
    </g>
  );
};

/** Whiteboard with scribbles and the boxed #4,012. */
export const Whiteboard: React.FC<{x: number; y: number; w?: number; h?: number; gold?: boolean; solved?: boolean}> = ({x, y, w = 150, h = 80, gold, solved}) => (
  <g>
    <R x={x - 2} y={y - 2} w={w + 4} h={h + 4} c="#8A8494" />
    <R x={x} y={y} w={w} h={h} c={C.board} />
    {Array.from({length: 18}).map((_, i) => (
      <R key={i} x={x + 6 + ((i * 37) % (w - 30))} y={y + 6 + ((i * 23) % (h - 16))} w={8 + ((i * 7) % 18)} h={2} c={i % 4 === 0 ? P.red : C.ink} o={0.8} />
    ))}
    {[0, 1, 2].map((i) => (
      <Txt key={i} x={x + 12 + i * 40} y={y + 30 + (i % 2) * 22} s={6} c={C.ink}>
        {['X^2', 'P<Q', 'N+1'][i]}
      </Txt>
    ))}
    <R x={x + w - 54} y={y + h - 22} w={48} h={16} c={gold ? P.gold : P.red} />
    <R x={x + w - 52} y={y + h - 20} w={44} h={12} c={C.board} />
    <Txt x={x + w - 30} y={y + h - 11} s={6} a="middle" c={P.redDark}>
      #4,012
    </Txt>
    {solved ? (
      <g>
        <R x={x + w - 60} y={y + h - 34} w={60} h={12} c={C.ok} />
        <Txt x={x + w - 30} y={y + h - 25} s={6} a="middle">
          SOLVED
        </Txt>
      </g>
    ) : null}
  </g>
);

/** Small room with a window; whiteboard on the wall. */
export const Room: React.FC<{t: number; night?: boolean; lamp?: boolean; board?: boolean; gold?: boolean; solved?: boolean}> = ({t, night, lamp, board = true, gold, solved}) => (
  <g>
    <R x={-20} y={-20} w={360} h={170} c={night ? C.roomNight : C.room} />
    <R x={18} y={30} w={56} h={50} c={P.outline} />
    <R x={20} y={32} w={52} h={46} c={night ? P.night : C.dawn} />
    {!night ? <R x={30} y={62} w={14} h={14} c={P.gold} /> : <R x={50} y={40} w={3} h={3} c={P.white} />}
    <R x={45} y={32} w={2} h={46} c={P.outline} />
    {board ? <Whiteboard x={120} y={26} gold={gold} solved={solved} /> : null}
    <R x={-20} y={150} w={360} h={40} c="#3B2B3F" />
    {Array.from({length: 11}).map((_, i) => (
      <R key={i} x={i * 32} y={150 + (i % 2) * 10} w={16} h={10} c="#54405A" />
    ))}
    {lamp ? (
      <g>
        <R x={276} y={110} w={4} h={40} c={P.outline} />
        <R x={266} y={102} w={24} h={10} c={P.gold} />
        <R x={240} y={112} w={76} h={40} c={P.gold} o={0.12} />
      </g>
    ) : null}
    {night ? <R x={-20} y={-20} w={360} h={220} c={P.outline} o={0.2} /> : null}
    <R x={(stepOf(t) % 2) * 0} y={0} w={0} h={0} c={P.outline} />
  </g>
);

/** Treasure chest. */
export const Chest: React.FC<{x: number; y: number; open?: boolean; check?: boolean}> = ({x, y, open, check}) => (
  <g>
    <R x={x} y={y + 8} w={28} h={18} c={P.outline} />
    <R x={x + 1} y={y + 9} w={26} h={16} c="#9B4A32" />
    <R x={x + 1} y={y + 15} w={26} h={2} c={P.gold} />
    {open ? (
      <g>
        <R x={x} y={y - 6} w={28} h={8} c={P.outline} />
        <R x={x + 1} y={y - 5} w={26} h={6} c="#7E4A34" />
        <R x={x + 4} y={y + 4} w={20} h={6} c={P.gold} />
        <R x={x + 8} y={y + 2} w={4} h={2} c="#F5E07A" />
      </g>
    ) : (
      <g>
        <R x={x} y={y + 2} w={28} h={8} c={P.outline} />
        <R x={x + 1} y={y + 3} w={26} h={6} c="#7E4A34" />
        <R x={x + 12} y={y + 8} w={4} h={6} c={P.gold} />
      </g>
    )}
    {check ? (
      <g>
        <R x={x + 9} y={y - 18} w={10} h={10} c={C.ok} />
        <R x={x + 11} y={y - 13} w={2} h={2} c={P.white} />
        <R x={x + 13} y={y - 12} w={2} h={2} c={P.white} />
        <R x={x + 15} y={y - 16} w={2} h={4} c={P.white} />
      </g>
    ) : null}
  </g>
);

/** Big padlock. cx,cy centre of body; 40×44 at k=1. */
export const Padlock: React.FC<{cx: number; cy: number; k?: number; broken?: boolean; t: number; blueprint?: boolean}> = ({cx, cy, k = 1, broken, t, blueprint}) => {
  const body = blueprint ? 'none' : broken ? P.red : C.ok;
  const st = stepOf(t);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <R x={-14} y={-30} w={28} h={4} c={blueprint ? C.cyan : P.outline} />
      <R x={-14} y={-30} w={4} h={18} c={blueprint ? C.cyan : P.outline} />
      <R x={10} y={broken ? -34 : -30} w={4} h={18} c={blueprint ? C.cyan : P.outline} />
      <R x={-12} y={-28} w={2} h={14} c={blueprint ? C.cyan : '#BDBDBD'} />
      <R x={-20} y={-12} w={40} h={30} c={blueprint ? C.cyan : P.outline} />
      {blueprint ? <R x={-18} y={-10} w={36} h={26} c="#1E3A5A" /> : <R x={-18} y={-10} w={36} h={26} c={body} />}
      <R x={-3} y={-2} w={6} h={6} c={P.outline} />
      <R x={-1} y={4} w={2} h={6} c={P.outline} />
      {broken ? (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <R key={i} x={-14 + i * 6} y={-8 + (i % 2) * 6} w={2} h={6} c={P.outline} />
          ))}
          {st % 2 ? <R x={-20} y={-12} w={40} h={30} c={P.white} o={0.15} /> : null}
        </g>
      ) : null}
    </g>
  );
};

/** Glowing shortcut key. */
export const Key: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>
    {stepOf(t) % 4 < 2 ? <R x={x - 4} y={y - 4} w={36} h={18} c={P.gold} o={0.25} /> : null}
    <R x={x} y={y} w={10} h={10} c={P.gold} />
    <R x={x + 3} y={y + 3} w={4} h={4} c={P.outline} />
    <R x={x + 10} y={y + 4} w={18} h={3} c={P.gold} />
    <R x={x + 22} y={y + 7} w={2} h={4} c={P.gold} />
    <R x={x + 26} y={y + 7} w={2} h={3} c={P.gold} />
  </g>
);

/** Card reader with screen text. */
export const CardReader: React.FC<{cx: number; cy: number; text: string; ok?: boolean; dark?: boolean}> = ({cx, cy, text, ok, dark}) => (
  <g>
    <R x={cx - 30} y={cy - 40} w={60} h={80} c={P.outline} />
    <R x={cx - 27} y={cy - 37} w={54} h={74} c="#54405A" />
    <R x={cx - 22} y={cy - 32} w={44} h={22} c={dark ? '#141018' : ok ? C.ok : P.red} />
    {!dark ? (
      <Txt x={cx} y={cy - 18} s={5} a="middle">
        {text}
      </Txt>
    ) : null}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <R key={i} x={cx - 20 + (i % 3) * 15} y={cy - 2 + Math.floor(i / 3) * 12} w={10} h={8} c="#8A8494" />
    ))}
  </g>
);

/** Pizza split into 4 slices; `hl` slices highlighted. */
export const Pizza: React.FC<{cx: number; cy: number; r?: number; split?: boolean; hl?: number}> = ({cx, cy, r = 30, split, hl = 0}) => (
  <g>
    {Array.from({length: r * 2}).map((_, j) => {
      const dy = j - r;
      const half = Math.floor(Math.sqrt(r * r - dy * dy));
      return <R key={j} x={cx - half} y={cy + dy} w={half * 2} h={1} c={Math.abs(half) > r - 3 ? '#C9752E' : P.gold} />;
    })}
    {[
      [-14, -12],
      [10, -16],
      [-8, 10],
      [14, 8],
      [0, -2],
    ].map(([dx, dy], i) => (
      <R key={i} x={cx + dx} y={cy + dy} w={5} h={5} c={P.red} />
    ))}
    {split ? (
      <g>
        <R x={cx - r} y={cy} w={r * 2} h={2} c={P.outline} />
        <R x={cx} y={cy - r} w={2} h={r * 2} c={P.outline} />
      </g>
    ) : null}
    {hl >= 1 ? <R x={cx + 2} y={cy - r + 2} w={r - 4} h={r - 4} c={P.white} o={0.35} /> : null}
    {hl >= 2 ? <R x={cx + 2} y={cy + 2} w={r - 4} h={r - 4} c={P.white} o={0.35} /> : null}
  </g>
);

/** Pixel world map; `lit` bank dots turn green. */
export const WorldMap: React.FC<{t: number; lit?: number}> = ({t, lit = 0}) => {
  const dots = [
    [62, 70],
    [80, 86],
    [100, 64],
    [160, 60],
    [176, 74],
    [150, 98],
    [232, 70],
    [256, 84],
    [270, 120],
  ];
  return (
    <g>
      <R x={-20} y={-20} w={360} h={220} c={C.sea} />
      {[
        [40, 50, 80, 50],
        [70, 100, 30, 50],
        [140, 46, 60, 40],
        [140, 90, 40, 50],
        [210, 50, 80, 50],
        [250, 112, 40, 24],
      ].map(([x, y, w, h], i) => (
        <R key={i} x={x} y={y} w={w} h={h} c={C.land} />
      ))}
      {dots.map(([x, y], i) => (
        <g key={i}>
          <R x={x - 3} y={y - 3} w={7} h={7} c={P.outline} />
          <R x={x - 2} y={y - 2} w={5} h={5} c={i < lit ? C.ok : stepOf(t) % 4 < 2 ? P.red : '#7A2C26'} />
        </g>
      ))}
    </g>
  );
};

/** Bank building. */
export const Bank: React.FC<{x: number; y: number; frozen?: boolean; ok?: boolean}> = ({x, y, frozen, ok}) => (
  <g>
    <R x={x - 2} y={y - 6} w={44} h={6} c={P.outline} />
    <R x={x + 2} y={y - 14} w={36} h={8} c={P.outline} />
    <R x={x} y={y} w={40} h={36} c={P.outline} />
    <R x={x + 1} y={y + 1} w={38} h={34} c="#E8E1CF" />
    {[0, 1, 2, 3].map((i) => (
      <R key={i} x={x + 5 + i * 9} y={y + 4} w={4} h={28} c="#BDBDBD" />
    ))}
    <Txt x={x + 20} y={y - 7} s={5} a="middle" c={P.gold}>
      BANK
    </Txt>
    {frozen ? <R x={x - 2} y={y - 14} w={44} h={52} c={C.ice} o={0.55} /> : null}
    {ok ? <R x={x + 14} y={y - 26} w={12} h={10} c={C.ok} /> : null}
  </g>
);

/** Stack of paper pages; height in px. */
export const PageStack: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <g>
    {Array.from({length: Math.floor(h / 3)}).map((_, i) => (
      <R key={i} x={x + (i % 2)} y={y - i * 3} w={40} h={3} c={i % 2 ? P.white : '#D9CDB4'} />
    ))}
  </g>
);

/** Flying proof page. */
export const Page: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y} w={12} h={15} c={P.outline} />
    <R x={x + 1} y={y + 1} w={10} h={13} c={P.white} />
    <R x={x + 3} y={y + 4} w={6} h={1} c={C.ink} />
    <R x={x + 3} y={y + 7} w={5} h={1} c={C.ink} />
    <R x={x + 3} y={y + 10} w={6} h={1} c={C.ink} />
  </g>
);

/** Green check stamp box. */
export const Check: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <R x={0} y={0} w={12} h={12} c={C.ok} />
    <R x={2} y={6} w={2} h={2} c={P.white} />
    <R x={4} y={8} w={2} h={2} c={P.white} />
    <R x={6} y={6} w={2} h={2} c={P.white} />
    <R x={8} y={2} w={2} h={4} c={P.white} />
  </g>
);

/** Red X stamp. */
export const Cross: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {Array.from({length: 6}).map((_, i) => (
      <g key={i}>
        <R x={i * 2} y={i * 2} w={3} h={3} c={P.red} />
        <R x={10 - i * 2} y={i * 2} w={3} h={3} c={P.red} />
      </g>
    ))}
  </g>
);

/** Thought bubble frame. */
export const Thought: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => (
  <g>
    <R x={x} y={y} w={w} h={h} c={P.outline} />
    <R x={x + 2} y={y + 2} w={w - 4} h={h - 4} c={P.white} />
    <R x={x + 10} y={y + h + 2} w={6} h={6} c={P.white} />
    <R x={x + 4} y={y + h + 10} w={4} h={4} c={P.white} />
    {children}
  </g>
);
