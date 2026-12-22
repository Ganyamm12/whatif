import React from 'react';
import {makeWords, P, R, stepOf, Txt} from '../video/engine';
import aligned from './aligned.json';
import {NV_GREEN, NV_GREEN_DARK, NvLogo} from './people';

export const {at, endOf, duration: DURATION} = makeWords(aligned as unknown as {words: unknown; duration: number});

export const JACKET = '#1E1A20';
export const NOTE = '#F2D64B';
export const WALL = '#3B3550';
export const WALL2 = '#332E46';
export const WOOD = '#9B4A32';
export const WOOD_D = '#7E4A34';
export const FLOOR_A = '#3B2B3F';
export const FLOOR_B = '#54405A';

/** Pixel triangle arrow (up or down), 7×5. */
export const Arrow: React.FC<{x: number; y: number; up?: boolean; c?: string}> = ({x, y, up, c = P.green}) => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <R key={i} x={x + i} y={up ? y + 4 - i : y + i} w={7 - i * 2} h={1} c={c} />
    ))}
  </g>
);

/** Gold-rimmed stock box with an up/down arrow. */
export const StockBox: React.FC<{cx: number; y: number; text: string; up?: boolean; s?: number}> = ({cx, y, text, up, s = 8}) => {
  const w = text.length * s + 26;
  const x = Math.round(cx - w / 2);
  return (
    <g>
      <R x={x} y={y} w={w} h={s + 10} c={P.gold} />
      <R x={x + 2} y={y + 2} w={w - 4} h={s + 6} c={P.outline} />
      <Arrow x={x + 6} y={y + Math.round(s / 2) + 2} up={up} c={up ? P.green : P.red} />
      <Txt x={x + 18} y={y + s + 5} s={s} c={up ? '#8FE3A0' : '#F08A80'}>
        {text}
      </Txt>
    </g>
  );
};

/** A desk with a monitor; facing right. x = desk left. y = floor. */
export const Desk: React.FC<{x: number; y: number; screen?: string; note?: boolean; lamp?: boolean}> = ({x, y, screen = P.sky, note, lamp}) => (
  <g>
    <R x={x} y={y - 20} w={40} h={4} c={WOOD} />
    <R x={x + 2} y={y - 16} w={3} h={16} c={WOOD_D} />
    <R x={x + 35} y={y - 16} w={3} h={16} c={WOOD_D} />
    <R x={x + 14} y={y - 36} w={22} h={15} c={P.outline} />
    <R x={x + 16} y={y - 34} w={18} h={11} c={screen} />
    <R x={x + 23} y={y - 21} w={4} h={2} c={P.outline} />
    {note ? <R x={x + 30} y={y - 37} w={6} h={6} c={NOTE} /> : null}
    {lamp ? (
      <g>
        <R x={x + 4} y={y - 30} w={2} h={10} c={P.outline} />
        <R x={x + 1} y={y - 33} w={8} h={4} c={P.gold} />
        <R x={x - 2} y={y - 29} w={14} h={9} c={P.gold} o={0.2} />
      </g>
    ) : null}
  </g>
);

/** Office floor: wall + windows + Nvidia logo + row of desks. */
export const OfficeFloor: React.FC<{t: number; night?: boolean; lights?: number; logo?: boolean}> = ({t, night, lights = 4, logo = true}) => (
  <g>
    <R x={-20} y={-20} w={360} h={170} c={night ? '#211C30' : WALL} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <R x={20 + i * 76} y={18} w={50} h={44} c={P.outline} />
        <R x={22 + i * 76} y={20} w={46} h={40} c={night ? P.night : P.sky} />
        <R x={22 + i * 76} y={50} w={46} h={10} c={night ? '#2A2640' : '#6FB3C8'} />
        {night && (i + stepOf(t)) % 9 === 0 ? <R x={40 + i * 76} y={28} w={1} h={1} c={P.white} /> : null}
        {i < lights ? <R x={30 + i * 76} y={0} w={30} h={3} c="#F4EBD9" o={night ? 0.3 : 0.9} /> : null}
      </g>
    ))}
    {logo ? <NvLogo x={118} y={70} /> : null}
    <R x={-20} y={150} w={360} h={40} c={FLOOR_A} />
    {Array.from({length: 22}).map((_, i) => (
      <R key={i} x={i * 16 - (i % 2) * 8} y={150 + (i % 2) * 8} w={8} h={8} c={FLOOR_B} />
    ))}
    {lights < 4 ? <R x={-20} y={-20} w={360} h={220} c={P.outline} o={(4 - lights) * 0.15} /> : null}
  </g>
);

/** Office chair; optional black leather jacket draped over the back. x = centre, y = floor. */
export const Chair: React.FC<{x: number; y: number; jacket?: boolean}> = ({x, y, jacket}) => (
  <g>
    <R x={x - 8} y={y - 34} w={16} h={18} c={P.outline} />
    <R x={x - 7} y={y - 33} w={14} h={16} c="#4A3A5A" />
    <R x={x - 9} y={y - 17} w={18} h={5} c={P.outline} />
    <R x={x - 8} y={y - 16} w={16} h={3} c="#5A4A6A" />
    <R x={x - 1} y={y - 12} w={2} h={8} c={P.outline} />
    <R x={x - 8} y={y - 4} w={16} h={2} c={P.outline} />
    <R x={x - 8} y={y - 2} w={2} h={2} c={P.outline} />
    <R x={x + 6} y={y - 2} w={2} h={2} c={P.outline} />
    {jacket ? (
      <g>
        <R x={x - 9} y={y - 35} w={18} h={22} c={P.outline} />
        <R x={x - 8} y={y - 34} w={16} h={20} c={JACKET} />
        <R x={x - 3} y={y - 34} w={6} h={5} c="#0E0C10" />
        <R x={x - 4} y={y - 34} w={1} h={8} c="#6E6874" />
        <R x={x + 3} y={y - 34} w={1} h={8} c="#6E6874" />
        <R x={x - 7} y={y - 30} w={1} h={3} c="#6E6874" />
        <R x={x + 5} y={y - 20} w={2} h={1} c="#6E6874" />
      </g>
    ) : null}
  </g>
);

/** CEO office: big window, logo, desk, chair. */
export const CeoOffice: React.FC<{t: number; dark?: number; jacket?: boolean; chair?: boolean; logo?: boolean}> = ({t, dark = 0, jacket, chair = true, logo = true}) => (
  <g>
    <R x={-20} y={-20} w={360} h={170} c={WALL2} />
    <R x={60} y={16} w={200} h={70} c={P.outline} />
    <R x={62} y={18} w={196} h={66} c={P.sky} />
    {[0, 1, 2, 3, 4].map((i) => (
      <R key={i} x={70 + i * 38} y={44 + ((i * 13) % 20)} w={24} h={40 - ((i * 13) % 20)} c="#6FB3C8" />
    ))}
    <R x={(stepOf(t) / 4) % 220 + 50} y={26} w={20} h={4} c={P.white} />
    <R x={159} y={18} w={2} h={66} c={P.outline} />
    {logo ? <NvLogo x={22} y={24} word={false} /> : null}
    <R x={-20} y={150} w={360} h={40} c={FLOOR_A} />
    {chair ? <Chair x={250} y={150} jacket={jacket} /> : null}
    <R x={110} y={118} w={100} h={6} c={WOOD} />
    <R x={112} y={124} w={96} h={26} c={WOOD_D} />
    <R x={150} y={110} w={20} h={8} c={P.outline} />
    <R x={152} y={112} w={16} h={4} c={P.gold} />
    <Txt x={160} y={116} s={4} a="middle" c={P.outline}>
      CEO
    </Txt>
    {dark > 0 ? <R x={-20} y={-20} w={360} h={220} c={P.outline} o={Math.min(0.7, dark * 0.23)} /> : null}
  </g>
);

/** TV news frame drawn over a scene (the "real" timeline). */
export const TVFrame: React.FC<{t: number; label?: string; stamp?: boolean}> = ({t, label = 'NEWS', stamp}) => (
  <g>
    <R x={0} y={0} w={320} h={8} c="#141018" />
    <R x={0} y={0} w={8} h={180} c="#141018" />
    <R x={312} y={0} w={8} h={180} c="#141018" />
    <R x={0} y={160} w={320} h={20} c="#141018" />
    <R x={8} y={146} w={304} h={14} c={NV_GREEN_DARK} />
    <R x={8} y={146} w={60} h={14} c={P.red} />
    <Txt x={38} y={157} s={7} a="middle">
      LIVE
    </Txt>
    {stepOf(t) % 6 < 3 ? <R x={12} y={150} w={4} h={4} c={P.white} /> : null}
    <Txt x={76} y={157} s={7}>
      {label}
    </Txt>
    <R x={300} y={168} w={4} h={4} c={stepOf(t) % 4 < 2 ? P.green : P.greenDark} />
    {stamp ? (
      <g>
        <R x={214} y={20} w={84} h={28} c={P.red} />
        <R x={216} y={22} w={80} h={24} c="#141018" />
        <Txt x={256} y={39} s={12} a="middle" c={P.red}>
          REAL
        </Txt>
      </g>
    ) : null}
  </g>
);

/** Kestrel chip with pins and an optional progress bar. */
export const Chip: React.FC<{cx: number; cy: number; k?: number; progress?: number; glow?: boolean; c?: string}> = ({cx, cy, k = 1, progress, glow, c = NV_GREEN}) => (
  <g transform={`translate(${cx} ${cy}) scale(${k})`}>
    {glow ? <R x={-18} y={-18} w={36} h={36} c={P.gold} o={0.25} /> : null}
    {[-10, -5, 0, 5, 10].map((p) => (
      <g key={p}>
        <R x={p - 1} y={-16} w={2} h={4} c="#BDBDBD" />
        <R x={p - 1} y={12} w={2} h={4} c="#BDBDBD" />
        <R x={-16} y={p - 1} w={4} h={2} c="#BDBDBD" />
        <R x={12} y={p - 1} w={4} h={2} c="#BDBDBD" />
      </g>
    ))}
    <R x={-13} y={-13} w={26} h={26} c={P.outline} />
    <R x={-12} y={-12} w={24} h={24} c="#2E3A2A" />
    <R x={-8} y={-8} w={16} h={16} c={c} />
    <R x={-8} y={-8} w={16} h={2} c={P.white} o={0.4} />
    {progress !== undefined ? (
      <g>
        <R x={-22} y={22} w={44} h={7} c={P.outline} />
        <R x={-21} y={23} w={Math.round(42 * Math.max(0, Math.min(1, progress)))} h={5} c={progress >= 1 ? P.gold : NV_GREEN} />
      </g>
    ) : null}
  </g>
);

/** Smartphone; caller box on screen. cx/cy = centre, 20×34. */
export const Phone: React.FC<{cx: number; cy: number; caller?: string; lit?: boolean; shake?: boolean; t: number}> = ({cx, cy, caller, lit = true, shake, t}) => {
  const dx = shake && stepOf(t) % 2 ? 1 : 0;
  return (
    <g transform={`translate(${cx - 10 + dx} ${cy - 17})`}>
      <R x={0} y={0} w={20} h={34} c={P.outline} />
      <R x={2} y={3} w={16} h={27} c={lit ? (caller ? '#2A2238' : P.sky) : '#141018'} />
      {lit && caller ? (
        <g>
          <R x={4} y={8} w={12} h={12} c={P.red} />
          <Txt x={10} y={17} s={8} a="middle">
            C
          </Txt>
          <R x={4} y={23} w={5} h={4} c={P.green} />
          <R x={11} y={23} w={5} h={4} c={P.red} />
        </g>
      ) : null}
    </g>
  );
};

/** The roadside diner, outside at night. */
export const DinerOutside: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c={P.night} />
    {[[30, 20], [90, 12], [250, 26], [290, 10], [200, 18]].map(([x, y], i) => (
      <R key={i} x={x} y={y} w={1} h={1} c={P.white} o={(stepOf(t) + i) % 5 ? 1 : 0.3} />
    ))}
    <R x={-20} y={150} w={360} h={40} c="#3A3548" />
    <R x={0} y={160} w={320} h={2} c="#54405A" />
    <R x={70} y={80} w={180} h={70} c={P.outline} />
    <R x={72} y={82} w={176} h={68} c="#C77D52" />
    <R x={72} y={82} w={176} h={6} c={P.gold} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <R x={84 + i * 40} y={96} w={28} h={24} c={P.outline} />
        <R x={86 + i * 40} y={98} w={24} h={20} c="#F2D68A" />
      </g>
    ))}
    <R x={150} y={124} w={20} h={26} c={WOOD} />
    {/* sign on a pole */}
    <R x={34} y={60} w={4} h={90} c={P.outline} />
    <R x={6} y={38} w={64} h={24} c={P.outline} />
    <R x={8} y={40} w={60} h={20} c={stepOf(t) % 8 === 0 ? '#7A2C26' : P.red} />
    <Txt x={38} y={55} s={8} a="middle" c={stepOf(t) % 8 === 0 ? '#C9A27A' : P.gold}>
      DENNY'S
    </Txt>
  </g>
);

/** Inside the diner: a booth with a table. */
export const DinerBooth: React.FC = () => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#5A2E3E" />
    {Array.from({length: 12}).map((_, i) => (
      <R key={i} x={i * 30} y={0} w={14} h={100} c="#4E2836" />
    ))}
    <R x={40} y={20} w={240} h={50} c={P.outline} />
    <R x={42} y={22} w={236} h={46} c={P.night} />
    <R x={-20} y={150} w={360} h={40} c={FLOOR_A} />
    <R x={40} y={90} w={30} h={60} c={P.red} />
    <R x={250} y={90} w={30} h={60} c={P.red} />
    <R x={40} y={90} w={30} h={4} c={P.redDark} />
    <R x={250} y={90} w={30} h={4} c={P.redDark} />
    <R x={90} y={118} w={140} h={5} c={P.trim} />
    <R x={156} y={123} w={8} h={27} c={P.outline} />
  </g>
);

/** Menu box with two options and a pixel cursor. */
export const Menu: React.FC<{cy: number; a: string; b: string; choice: number; t: number}> = ({cy, a, b, choice, t}) => (
  <g>
    <R x={70} y={cy} w={180} h={40} c={P.gold} />
    <R x={72} y={cy + 2} w={176} h={36} c={P.outline} />
    {stepOf(t) % 4 < 3 ? (
      <g>
        <R x={86} y={cy + 11 + choice * 14} w={2} h={7} c={P.gold} />
        <R x={88} y={cy + 12 + choice * 14} w={2} h={5} c={P.gold} />
        <R x={90} y={cy + 13 + choice * 14} w={2} h={3} c={P.gold} />
      </g>
    ) : null}
    <Txt x={98} y={cy + 18} s={7}>
      {a}
    </Txt>
    <Txt x={98} y={cy + 32} s={7}>
      {b}
    </Txt>
  </g>
);

/** Wall calendar page. */
export const CalPage: React.FC<{cx: number; y: number; top: string; big: string; k?: number}> = ({cx, y, top, big, k = 1}) => (
  <g transform={`translate(${cx} ${y}) scale(${k})`}>
    <R x={-24} y={0} w={48} h={44} c={P.outline} />
    <R x={-23} y={1} w={46} h={42} c={P.white} />
    <R x={-23} y={1} w={46} h={11} c={P.red} />
    <Txt x={0} y={10} s={7} a="middle">
      {top}
    </Txt>
    <Txt x={0} y={big.length > 2 ? 32 : 34} s={big.length > 2 ? 10 : 16} a="middle" c={P.outline}>
      {big}
    </Txt>
  </g>
);

/** Yellow sticky note with text. */
export const Sticky: React.FC<{cx: number; cy: number; k?: number}> = ({cx, cy, k = 1}) => (
  <g transform={`translate(${cx} ${cy}) scale(${k})`}>
    <R x={-14} y={-14} w={28} h={28} c={'#C9A92E'} />
    <R x={-14} y={-14} w={27} h={27} c={NOTE} />
    <R x={-14} y={-14} w={27} h={4} c={'#E8C53A'} />
    <Txt x={0} y={2} s={7} a="middle" c={P.outline}>
      30
    </Txt>
    <Txt x={0} y={10} s={5} a="middle" c={P.outline}>
      DAYS
    </Txt>
  </g>
);

/** Faceless crowd figure (for silhouettes in crowds). */
export const Hand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y} w={3} h={8} c={P.skin} />
    <R x={x - 1} y={y - 3} w={5} h={4} c={P.skin} />
  </g>
);
