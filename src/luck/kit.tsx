import React from 'react';
import aligned from './aligned.json';
import {Look, makeWords, P, R, stepOf, Txt} from '../video/engine';

/** Word timings for the luck voiceover. */
export const {at, endOf, duration: DURATION} = makeWords(aligned);

export const DEV: Look = {top: '#4FB3A9', shade: '#357F78', hair: P.outline};
export const BUSMAN: Look = {top: '#8A6D3B', shade: '#6A5230', hair: '#5B4636'};
export const GIRL: Look = {top: '#B05FA0', shade: '#844678', hair: '#E3B07A', hairStyle: 'long'};
export const SCIENTIST: Look = {top: P.white, shade: '#CFC6B4', hair: '#9A9AAE'};

const LEAF = '#3FA36B';
const LEAF_D = '#2B7A50';

/** Pixel four-leaf clover, 7×9. */
export const Clover: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x + 2} y={y} w={3} h={3} c={LEAF} />
    <R x={x} y={y + 2} w={3} h={3} c={LEAF} />
    <R x={x + 4} y={y + 2} w={3} h={3} c={LEAF} />
    <R x={x + 2} y={y + 4} w={3} h={3} c={LEAF} />
    <R x={x + 3} y={y + 3} w={1} h={1} c={LEAF_D} />
    <R x={x + 4} y={y + 6} w={1} h={3} c={LEAF_D} />
  </g>
);

/** Luck meter: gold box with a clover icon. Top-left of screen by default. */
export const Meter: React.FC<{text: string; x?: number; y?: number; warn?: boolean; cracked?: boolean}> = ({text, x = 6, y = 6, warn, cracked}) => {
  const w = text.length * 7 + 20;
  const rim = warn ? P.red : P.gold;
  return (
    <g>
      <R x={x} y={y} w={w} h={18} c={warn ? P.redDark : P.goldDark} />
      <R x={x + 1} y={y + 1} w={w - 2} h={16} c={rim} />
      <R x={x + 2} y={y + 2} w={w - 4} h={14} c={P.outline} />
      <Clover x={x + 5} y={y + 4} />
      <Txt x={x + 15} y={y + 13} s={7} c={warn ? P.redText : P.white}>
        {text}
      </Txt>
      {cracked ? (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <R key={i} x={x + 8 + i * Math.max(4, Math.floor(w / 6))} y={y + (i % 2 ? 2 : 10)} w={4} h={2} c={P.outline} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Gold "luck stream": pixels travelling from (x1,y1) to (x2,y2) while from ≤ t < to. */
export const Stream: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; from: number; to: number; n?: number; c?: string}> = ({
  x1,
  y1,
  x2,
  y2,
  t,
  from,
  to,
  n = 6,
  c = P.gold,
}) => {
  if (t < from || t >= to) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const p = ((t - from) * 0.9 + i / n) % 1;
        const arc = Math.sin(p * Math.PI) * -10;
        return <R key={i} x={x1 + (x2 - x1) * p} y={y1 + (y2 - y1) * p + arc} w={2} h={2} c={i % 2 ? c : P.white} />;
      })}
    </g>
  );
};

/** Stepped spinning coin. `face` shows when not spinning. */
export const CoinSpin: React.FC<{cx: number; cy: number; t: number; spinning: boolean; face?: string; r?: number}> = ({cx, cy, t, spinning, face = '', r = 10}) => {
  const widths = [r, Math.round(r * 0.6), 2, Math.round(r * 0.6)];
  const w = spinning ? widths[stepOf(t) % 4] : r;
  return (
    <g>
      <R x={cx - w - 1} y={cy - r - 1} w={w * 2 + 2} h={r * 2 + 2} c={P.goldDark} />
      <R x={cx - w} y={cy - r} w={w * 2} h={r * 2} c={P.gold} />
      {w > 3 ? <R x={cx - w + 2} y={cy - r + 2} w={2} h={r} c={P.white} /> : null}
      {!spinning && face ? (
        <Txt x={cx} y={cy + Math.round(r / 2)} s={Math.max(6, Math.round(r * 0.9))} a="middle" c={P.goldDark}>
          {face}
        </Txt>
      ) : null}
    </g>
  );
};

/** Wall clock / time plate. */
export const ClockBox: React.FC<{cx: number; y: number; text: string; s?: number}> = ({cx, y, text, s = 10}) => {
  const w = text.length * s + 12;
  return (
    <g>
      <R x={cx - w / 2} y={y} w={w} h={s + 12} c={P.outline} />
      <R x={cx - w / 2 + 1} y={y + 1} w={w - 2} h={s + 10} c="#1E1636" />
      <Txt x={cx} y={y + s + 6} s={s} a="middle" c={P.red}>
        {text}
      </Txt>
    </g>
  );
};

/** Rain streaks. */
export const Rain: React.FC<{t: number; w?: number; h?: number}> = ({t, w = 320, h = 180}) => (
  <g>
    {Array.from({length: 40}).map((_, i) => {
      const x = (i * 37 + stepOf(t) * 3) % w;
      const y = (i * 53 + stepOf(t) * 9) % h;
      return <R key={i} x={x} y={y} w={1} h={5} c={P.sky} o={0.7} />;
    })}
  </g>
);

/** The city bus, 90×44, origin top-left. */
export const Bus: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y} w={90} h={40} c={P.outline} />
    <R x={x + 1} y={y + 1} w={88} h={38} c={P.gold} />
    <R x={x + 1} y={y + 28} w={88} h={4} c={P.goldDark} />
    {[0, 1, 2, 3, 4].map((i) => (
      <R key={i} x={x + 6 + i * 16} y={y + 6} w={12} h={12} c={P.sky} />
    ))}
    <R x={x + 82} y={y + 6} w={6} h={20} c={P.sky} />
    <R x={x + 14} y={y + 36} w={10} h={8} c={P.outline} />
    <R x={x + 66} y={y + 36} w={10} h={8} c={P.outline} />
  </g>
);

export const BusInterior: React.FC<{t: number; moving?: boolean}> = ({t, moving}) => {
  const off = moving ? (stepOf(t) * 6) % 80 : 0;
  return (
    <g>
      <R x={-20} y={-20} w={360} h={220} c="#C9BFA8" />
      {/* windows with scrolling city */}
      <R x={0} y={30} w={320} h={60} c={P.outline} />
      {Array.from({length: 7}).map((_, i) => (
        <R key={i} x={i * 80 - off} y={42} w={40} h={48} c={['#B86E47', '#8C6E9E', '#6E8C7A', '#A0685A'][i % 4]} />
      ))}
      <R x={0} y={32} w={320} h={10} c={P.sky} />
      {[0, 1, 2, 3, 4].map((i) => (
        <R key={i} x={i * 66 + 60} y={30} w={4} h={60} c="#9A8E78" />
      ))}
      <R x={0} y={90} w={320} h={4} c="#9A8E78" />
      {/* seats */}
      {[20, 90, 160, 230].map((x) => (
        <g key={x}>
          <R x={x} y={118} w={40} h={12} c={P.blue} />
          <R x={x + 32} y={100} w={8} h={30} c={P.blueDark} />
        </g>
      ))}
      <R x={-20} y={130} w={360} h={70} c="#6A6A7A" />
      <R x={150} y={0} w={3} h={130} c={P.metal} />
    </g>
  );
};

export const BreakRoom: React.FC<{t: number; working?: boolean}> = ({t, working}) => (
  <g>
    <R x={-20} y={-20} w={360} h={150} c="#E9DCC6" />
    <R x={-20} y={110} w={360} h={20} c="#CFC0A8" />
    <R x={140} y={96} w={140} h={8} c={P.wainscot} />
    <R x={144} y={104} w={132} h={30} c="#9B6B4A" />
    {/* coffee machine */}
    <R x={196} y={50} w={46} h={48} c={P.outline} />
    <R x={198} y={52} w={42} h={44} c={P.metal} />
    <R x={204} y={58} w={30} h={10} c={working ? '#6FD68A' : P.metalDark} />
    <R x={214} y={74} w={10} h={10} c={P.metalDark} />
    <R x={212} y={88} w={14} h={8} c={P.white} />
    {working ? <R x={218} y={84} w={2} h={Math.min(6, stepOf(t) % 8)} c="#6B3B2A" /> : null}
    {working
      ? [0, 1, 2].map((i) => {
          const s = (stepOf(t) + i * 3) % 9;
          return <R key={i} x={218 + ((s + i) % 3) - 1} y={84 - s * 3} w={2} h={2} c={P.white} o={1 - s / 10} />;
        })
      : null}
    <R x={-20} y={130} w={360} h={70} c="#B8AE98" />
  </g>
);

export const Park: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={130} c={P.sky} />
    <R x={(30 + stepOf(t) / 3) % 360 - 20} y={20} w={30} h={6} c={P.white} />
    <R x={(190 + stepOf(t) / 4) % 360 - 20} y={36} w={22} h={5} c={P.white} />
    {[30, 250].map((x) => (
      <g key={x}>
        <R x={x + 10} y={70} w={8} h={40} c={P.wainscot} />
        <R x={x} y={40} w={30} h={34} c={LEAF_D} />
        <R x={x + 4} y={36} w={22} h={10} c={LEAF} />
      </g>
    ))}
    <R x={-20} y={110} w={360} h={90} c="#5FB86E" />
    {Array.from({length: 60}).map((_, i) => (
      <R key={i} x={(i * 23) % 320} y={114 + ((i * 37) % 64)} w={1} h={3} c={LEAF_D} />
    ))}
    <R x={-20} y={150} w={360} h={10} c="#C9B48A" />
  </g>
);

export const BedroomSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#2E2A4A" />
    <R x={200} y={30} w={80} h={60} c={P.outline} />
    <R x={202} y={32} w={76} h={56} c={P.night} />
    {Array.from({length: 8}).map((_, i) => (
      <R key={i} x={206 + i * 9} y={60 + (i % 3) * 6} w={6} h={28} c="#3A3458" />
    ))}
    <R x={250} y={38} w={6} h={6} c={P.white} o={stepOf(t) % 10 < 8 ? 1 : 0.7} />
    <R x={-20} y={140} w={360} h={60} c="#3E3458" />
  </g>
);

export const Bed: React.FC<{x: number; y: number; who: Look; eyes?: 'open' | 'wide' | 'closed'}> = ({x, y, who, eyes = 'open'}) => (
  <g>
    <R x={x} y={y} w={90} h={30} c={P.outline} />
    <R x={x + 2} y={y + 2} w={86} h={10} c={P.white} />
    {/* head on pillow */}
    <R x={x + 6} y={y - 8} w={12} h={12} c={P.outline} />
    <R x={x + 7} y={y - 7} w={10} h={10} c={P.skin} />
    <R x={x + 7} y={y - 7} w={10} h={3} c={who.hair} />
    {eyes !== 'closed' ? <R x={x + 13} y={y - 3} w={2} h={eyes === 'wide' ? 3 : 2} c={P.outline} /> : <R x={x + 12} y={y - 2} w={3} h={1} c={P.outline} />}
    <R x={x + 2} y={y + 6} w={86} h={22} c={who.top} />
    <R x={x + 2} y={y + 6} w={86} h={3} c={who.shade} />
    <R x={x + 4} y={y + 30} w={4} h={10} c={P.outline} />
    <R x={x + 82} y={y + 30} w={4} h={10} c={P.outline} />
  </g>
);

export const HospitalSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#CFE6D8" />
    <R x={-20} y={120} w={360} h={80} c="#A8C4B4" />
    <R x={40} y={20} w={6} h={110} c={P.metal} />
    <R x={30} y={20} w={60} h={4} c={P.metal} />
    <R x={34} y={24} w={30} h={96} c="#E9DCC6" />
    <R x={230} y={40} w={40} h={30} c={P.outline} />
    <R x={232} y={42} w={36} h={26} c="#1E3A2E" />
    {Array.from({length: 8}).map((_, i) => (
      <R key={i} x={234 + i * 4} y={56 - ((i + stepOf(t)) % 4 === 0 ? 8 : 0)} w={4} h={1} c="#6FD68A" />
    ))}
  </g>
);

export const KitchenSet: React.FC<{dark?: boolean; lit?: number}> = ({dark, lit = 0}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c={dark ? '#2A2238' : '#3A3050'} />
    {/* window with city */}
    <R x={30} y={20} w={110} h={70} c={P.outline} />
    <R x={32} y={22} w={106} h={66} c={P.night} />
    {Array.from({length: 7}).map((_, i) => {
      const on = lit > i / 7;
      return (
        <g key={i}>
          <R x={36 + i * 15} y={44 + (i % 3) * 8} w={12} h={46} c="#3A3458" />
          {[0, 1, 2].map((k) => (
            <R key={k} x={38 + i * 15} y={50 + (i % 3) * 8 + k * 10} w={3} h={4} c={on ? P.gold : '#2A2238'} />
          ))}
        </g>
      );
    })}
    <R x={84} y={22} w={2} h={66} c={P.outline} />
    {/* table */}
    <R x={150} y={120} w={110} h={6} c={P.wainscot} />
    <R x={156} y={126} w={4} h={30} c={P.wainscot} />
    <R x={250} y={126} w={4} h={30} c={P.wainscot} />
    {/* fridge */}
    <R x={280} y={60} w={34} h={96} c={P.outline} />
    <R x={282} y={62} w={30} h={92} c="#C9C9D6" />
    <R x={-20} y={156} w={360} h={44} c="#4A3E5E" />
  </g>
);

export const BankSet: React.FC = () => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#D9CDB4" />
    {[40, 120, 200, 280].map((x) => (
      <R key={x} x={x} y={10} w={10} h={110} c="#C9BFA8" />
    ))}
    <R x={150} y={96} w={170} h={34} c={P.wainscot} />
    <R x={150} y={92} w={170} h={6} c={P.counterTop} />
    {[160, 190, 220, 250, 280, 310].map((x) => (
      <R key={x} x={x} y={56} w={2} h={36} c={P.goldDark} />
    ))}
    <R x={150} y={54} w={170} h={3} c={P.goldDark} />
    <R x={-20} y={130} w={360} h={70} c="#B8AE98" />
  </g>
);

export const Paper: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
  <g>
    <R x={x} y={y} w={w} h={h} c={P.outline} />
    <R x={x + 1} y={y + 1} w={w - 2} h={h - 2} c={P.white} />
    {children}
  </g>
);
