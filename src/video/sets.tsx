import React from 'react';
import {P, R, stepOf, Txt} from './engine';

/** Rising steam pixels. */
export const Steam: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const step = stepOf(t);
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const s = (step + i * 3) % 9;
        return <R key={i} x={x + ((s + i) % 3) - 1} y={y - s * 3} w={2} h={2} c={P.white} o={1 - s / 10} />;
      })}
    </g>
  );
};

const Floor: React.FC<{y: number; a?: string; b?: string}> = ({y, a = P.tileA, b = P.tileB}) => (
  <g>
    {Array.from({length: 34 * Math.ceil((200 - y) / 10)}).map((_, i) => {
      const cx = i % 34;
      const cy = Math.floor(i / 34);
      return <R key={i} x={cx * 10 - 10} y={y + cy * 10} w={10} h={10} c={(cx + cy) % 2 === 0 ? a : b} />;
    })}
  </g>
);

const Lamp: React.FC<{x: number; len?: number; on?: boolean}> = ({x, len = 26, on = true}) => (
  <g>
    <R x={x} y={-20} w={1} h={len + 20} c={P.outline} />
    <R x={x - 5} y={len} w={11} h={5} c={on ? P.gold : P.metalDark} />
    <R x={x - 5} y={len + 4} w={11} h={1} c={P.goldDark} />
  </g>
);

const Stripes: React.FC<{h: number; a: string; b: string}> = ({h, a, b}) => (
  <g>
    <R x={-20} y={-20} w={360} h={h + 20} c={a} />
    {Array.from({length: 22}).map((_, i) => (
      <R key={i} x={i * 16 - 16} y={-20} w={8} h={h + 20} c={b} />
    ))}
  </g>
);

export const CafeSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <Stripes h={100} a={P.wall} b={P.stripe} />
    <R x={-20} y={100} w={360} h={30} c={P.wainscot} />
    <R x={-20} y={100} w={360} h={2} c={P.trim} />
    <R x={18} y={18} w={54} h={54} c={P.outline} />
    <R x={20} y={20} w={50} h={50} c={P.sky} />
    <R x={44} y={20} w={2} h={50} c={P.outline} />
    <R x={20} y={44} w={50} h={2} c={P.outline} />
    <R x={24} y={24} w={6} h={2} c={P.white} />
    <R x={168} y={16} w={84} h={44} c={P.outline} />
    <R x={170} y={18} w={80} h={40} c={P.board} />
    <Txt x={210} y={30} a="middle" c={P.chalk}>
      MENU
    </Txt>
    {[36, 42, 48].map((y, i) => (
      <g key={y}>
        <R x={176} y={y} w={36 - i * 6} h={2} c={P.chalk} />
        <R x={232} y={y} w={12} h={2} c={P.gold} />
      </g>
    ))}
    <Lamp x={110} />
    <Lamp x={150} />
    <Floor y={130} />
    <R x={214} y={78} w={28} h={21} c={P.outline} />
    <R x={215} y={79} w={26} h={19} c={P.metal} />
    <R x={219} y={83} w={18} h={5} c={P.metalDark} />
    <R x={226} y={88} w={4} h={6} c={P.metalDark} />
    <Steam x={226} y={74} t={t} />
  </g>
);
/** Draw after the barista so the counter hides her legs. */
export const CafeCounter: React.FC = () => (
  <g>
    <R x={203} y={97} w={117} h={5} c={P.counterTop} />
    <R x={205} y={102} w={115} h={38} c={P.counter} />
    {[225, 255, 285].map((x) => (
      <R key={x} x={x} y={106} w={1} h={30} c={P.outline} />
    ))}
    <R x={262} y={91} w={6} h={6} c={P.white} />
  </g>
);

const Building: React.FC<{x: number; w: number; h: number; c: string; t: number; lit?: boolean}> = ({x, w, h, c, t, lit}) => (
  <g>
    <R x={x} y={130 - h} w={w} h={h} c={P.outline} />
    <R x={x + 1} y={131 - h} w={w - 2} h={h - 1} c={c} />
    {Array.from({length: Math.floor((w - 6) / 10) * Math.floor((h - 10) / 14)}).map((_, i) => {
      const cols = Math.floor((w - 6) / 10);
      const cx = i % cols;
      const cy = Math.floor(i / cols);
      const on = lit ? (i * 7 + Math.floor(stepOf(t) / 40)) % 5 !== 0 : true;
      return <R key={i} x={x + 5 + cx * 10} y={136 - h + cy * 14} w={5} h={7} c={on ? (lit ? P.gold : P.sky) : P.outline} />;
    })}
  </g>
);

export const StreetSet: React.FC<{t: number; night?: boolean}> = ({t, night}) => (
  <g>
    <R x={-20} y={-20} w={360} h={160} c={night ? P.night : P.sky} />
    {!night ? (
      <>
        <R x={(40 + stepOf(t) / 3) % 360 - 20} y={20} w={30} h={6} c={P.white} />
        <R x={(200 + stepOf(t) / 4) % 360 - 20} y={34} w={22} h={5} c={P.white} />
      </>
    ) : (
      <R x={270} y={18} w={10} h={10} c={P.white} />
    )}
    <Building x={-10} w={70} h={90} c="#B86E47" t={t} lit={night} />
    <Building x={70} w={60} h={110} c="#8C6E9E" t={t} lit={night} />
    <Building x={140} w={80} h={80} c="#6E8C7A" t={t} lit={night} />
    <Building x={230} w={100} h={100} c="#A0685A" t={t} lit={night} />
    <R x={-20} y={130} w={360} h={8} c="#9A9AAE" />
    <R x={-20} y={138} w={360} h={2} c={P.outline} />
    <R x={-20} y={140} w={360} h={60} c="#4A4A5A" />
    {Array.from({length: 12}).map((_, i) => (
      <R key={i} x={i * 30 - 10} y={158} w={14} h={2} c={P.white} />
    ))}
  </g>
);

export const Bench: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y - 10} w={34} h={3} c={P.wainscot} />
    <R x={x} y={y - 16} w={34} h={3} c={P.wainscot} />
    <R x={x + 2} y={y - 7} w={2} h={7} c={P.outline} />
    <R x={x + 30} y={y - 7} w={2} h={7} c={P.outline} />
  </g>
);

export const MallSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={150} c="#E9DCC6" />
    {[10, 110, 210].map((x, i) => (
      <g key={x}>
        <R x={x} y={30} w={90} h={70} c={P.outline} />
        <R x={x + 2} y={40} w={86} h={60} c={P.sky} o={0.8} />
        <R x={x} y={30} w={90} h={10} c={[P.red, P.teal, P.purple][i]} />
        <R x={x + 10} y={70} w={10} h={30} c={[P.gold, P.pink, P.white][i]} />
        <R x={x + 30} y={60} w={10} h={40} c={[P.white, P.gold, P.pink][i]} />
        <R x={x + 4} y={42 + ((stepOf(t) + i * 5) % 20)} w={2} h={2} c={P.white} />
      </g>
    ))}
    <Floor y={120} a="#CFC0A8" b="#BFAE93" />
    {[60, 260].map((x) => (
      <g key={x}>
        <R x={x} y={104} w={12} h={16} c={P.counter} />
        <R x={x - 4} y={92} w={20} h={14} c={P.green} />
        <R x={x + 2} y={86} w={8} h={8} c={P.greenDark} />
      </g>
    ))}
  </g>
);

export const OfficeSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={150} c="#2E3550" />
    {Array.from({length: 6}).map((_, i) => (
      <g key={i}>
        <R x={i * 54 + 6} y={14} w={44} h={60} c={P.outline} />
        <R x={i * 54 + 8} y={16} w={40} h={56} c={P.night} />
        <R x={i * 54 + 14 + ((stepOf(t) / 6 + i * 9) % 30)} y={24 + i * 3} w={1} h={1} c={P.white} />
      </g>
    ))}
    <Floor y={130} a="#4A4E68" b="#3E4258" />
    <R x={30} y={104} w={60} h={4} c={P.wainscot} />
    <R x={34} y={108} w={3} h={22} c={P.outline} />
    <R x={84} y={108} w={3} h={22} c={P.outline} />
    <R x={48} y={86} w={26} h={18} c={P.outline} />
    <R x={50} y={88} w={22} h={14} c={stepOf(t) % 6 < 3 ? '#6FB7D8' : '#62A8C8'} />
  </g>
);

export const TowerSet: React.FC<{t: number; night?: boolean}> = ({t, night}) => (
  <g>
    <R x={-200} y={-400} w={720} h={700} c={night ? P.night : P.sky} />
    {night ? <R x={40} y={-130} w={10} h={10} c={P.white} /> : <R x={(30 + stepOf(t) / 3) % 360 - 20} y={-120} w={30} h={6} c={P.white} />}
    <R x={110} y={-300} w={100} h={440} c={P.outline} />
    <R x={112} y={-298} w={96} h={438} c="#5A6E8C" />
    {Array.from({length: 6 * 27}).map((_, i) => {
      const cx = i % 6;
      const cy = Math.floor(i / 6);
      const on = night ? (i * 13) % 7 > 1 : true;
      return <R key={i} x={118 + cx * 15} y={-290 + cy * 16} w={8} h={10} c={on ? (night ? P.gold : P.sky) : P.outline} />;
    })}
    <R x={-200} y={140} w={720} h={200} c="#4A4A5A" />
  </g>
);

/** Lobby with elevator doors; `open` 0..1. */
export const LobbySet: React.FC<{t: number; open?: number; dim?: boolean}> = ({open = 0, dim}) => {
  const gap = Math.round(14 * open);
  return (
    <g>
      <R x={-20} y={-20} w={360} h={150} c={dim ? '#5A4E5E' : '#C9BFA8'} />
      <R x={-20} y={110} w={360} h={20} c={dim ? '#3E3442' : '#9A8E78'} />
      {[150, 220].map((x, i) => (
        <g key={x}>
          <R x={x - 2} y={50} w={36} h={80} c={P.outline} />
          <R x={x} y={52} w={32} h={78} c="#3A3040" />
          {i === 0 ? (
            <>
              <R x={x} y={52} w={16 - gap} h={78} c={P.metal} />
              <R x={x + 16 + gap} y={52} w={16 - gap} h={78} c={P.metal} />
              <R x={x + 15 - gap} y={52} w={1} h={78} c={P.metalDark} />
            </>
          ) : (
            <>
              <R x={x} y={52} w={16} h={78} c={P.metal} />
              <R x={x + 16} y={52} w={16} h={78} c={P.metal} />
              <R x={x + 15} y={52} w={1} h={78} c={P.metalDark} />
            </>
          )}
          <R x={x + 12} y={40} w={8} h={6} c={P.outline} />
          <R x={x + 14} y={42} w={4} h={2} c={i === 0 && open > 0 ? P.gold : P.metalDark} />
        </g>
      ))}
      <R x={40} y={40} w={60} h={30} c={P.outline} />
      <R x={42} y={42} w={56} h={26} c={dim ? '#2E2A40' : '#6E8C7A'} />
      <Floor y={130} a="#B8AE98" b="#A39780" />
    </g>
  );
};

export const CarLotSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={150} c={P.sky} />
    <R x={(60 + stepOf(t) / 3) % 360 - 20} y={18} w={30} h={6} c={P.white} />
    {Array.from({length: 12}).map((_, i) => (
      <R key={i} x={i * 30} y={40 + ((stepOf(t) + i * 3) % 6 < 3 ? 0 : 1)} w={10} h={8} c={[P.red, P.gold, P.blue][i % 3]} />
    ))}
    <R x={-20} y={36} w={360} h={1} c={P.outline} />
    <R x={-20} y={100} w={360} h={100} c="#7A7A8A" />
    {[[20, P.red], [120, P.blue], [230, P.gold]].map(([x, c]) => (
      <Car key={x as number} x={x as number} y={106} c={c as string} />
    ))}
    {Array.from({length: 11}).map((_, i) => (
      <R key={i} x={i * 32} y={150} w={2} h={30} c={P.white} />
    ))}
  </g>
);
export const Car: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g>
    <R x={x + 10} y={y} w={40} h={12} c={P.outline} />
    <R x={x + 12} y={y + 2} w={36} h={10} c={P.sky} />
    <R x={x} y={y + 10} w={70} h={16} c={P.outline} />
    <R x={x + 1} y={y + 11} w={68} h={14} c={c} />
    <R x={x + 10} y={y + 22} w={10} h={8} c={P.outline} />
    <R x={x + 50} y={y + 22} w={10} h={8} c={P.outline} />
    <R x={x + 62} y={y + 14} w={6} h={3} c={P.gold} />
  </g>
);

export const RestaurantSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <Stripes h={130} a="#5A2E3E" b="#4E2836" />
    <Lamp x={160} len={30} />
    <R x={100} y={110} w={120} h={6} c={P.white} />
    <R x={104} y={116} w={112} h={24} c="#E9DCC6" />
    <R x={156} y={100} w={8} h={10} c={P.white} />
    <R x={158} y={94 - (stepOf(t) % 3)} w={4} h={6} c={stepOf(t) % 4 < 2 ? P.gold : P.orange} />
    <Floor y={140} a="#3E2430" b="#4A2E3A" />
  </g>
);

export const StoopSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c={P.night} />
    <R x={250} y={20} w={10} h={10} c={P.white} />
    {Array.from({length: 14}).map((_, i) => (
      <R key={i} x={(i * 47) % 320} y={(i * 29) % 70} w={1} h={1} c={P.white} o={(stepOf(t) + i) % 6 < 3 ? 1 : 0.4} />
    ))}
    <R x={20} y={70} w={280} h={70} c="#5A3E3E" />
    <R x={130} y={80} w={40} h={60} c={P.outline} />
    <R x={133} y={83} w={34} h={57} c="#7E4A34" />
    <R x={60} y={86} w={30} h={24} c={P.gold} o={0.7} />
    <R x={210} y={86} w={30} h={24} c={P.outline} />
    <R x={100} y={140} w={100} h={8} c="#7A7A8A" />
    <R x={90} y={148} w={120} h={8} c="#6A6A7A" />
    <R x={-20} y={156} w={360} h={30} c="#3A3A48" />
  </g>
);

/** Your front door at night, `open` 0..1. */
export const DoorSet: React.FC<{t: number; open?: number}> = ({t, open = 0}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#4A3A5A" />
    <R x={0} y={0} w={320} h={2} c="#5A4A6A" />
    <R x={130} y={50} w={60} h={90} c={P.outline} />
    <R x={133} y={53} w={54} h={87} c={P.night} />
    <R x={133 + Math.round(40 * open)} y={53} w={54 - Math.round(40 * open)} h={87} c="#7E4A34" />
    {open < 0.5 ? <R x={176} y={94} w={4} h={4} c={P.gold} /> : null}
    <R x={196} y={60} w={10} h={14} c={P.gold} o={stepOf(t) % 10 < 8 ? 1 : 0.7} />
    <Floor y={140} a="#5A4030" b="#4E3628" />
  </g>
);

export const BathroomSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#BFE0E0" />
    {Array.from({length: 22 * 10}).map((_, i) => (
      <R key={i} x={(i % 22) * 16 - 10} y={Math.floor(i / 22) * 16} w={1} h={16} c="#A6CACA" />
    ))}
    <R x={120} y={20} w={80} h={70} c={P.metalDark} />
    <R x={123} y={23} w={74} h={64} c="#DFF4F7" />
    <R x={130 + (stepOf(t) % 20)} y={30} w={10} h={2} c={P.white} />
    <R x={110} y={104} w={100} h={8} c={P.white} />
    <R x={116} y={112} w={88} h={30} c="#E9E9E9" />
    <Floor y={142} a="#9FB8C8" b="#8CA6B8" />
  </g>
);

export const BoardroomSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#3A4660" />
    {Array.from({length: 5}).map((_, i) => (
      <g key={i}>
        <R x={i * 66 + 8} y={12} w={56} h={64} c={P.outline} />
        <R x={i * 66 + 10} y={14} w={52} h={60} c={P.sky} />
        <R x={i * 66 + 14} y={50 + (i % 2) * 6} w={10} h={24} c="#8CA6B8" />
        <R x={i * 66 + 30} y={40} w={12} h={34} c="#7C96A8" />
      </g>
    ))}
    <R x={-20} y={124} w={360} h={80} c="#2A3044" />
    <R x={30} y={118} w={260} h={8} c={P.wainscot} />
    <R x={36} y={126} w={248} h={4} c="#5E3628" />
    <R x={156} y={112} w={8} h={6} c={P.white} />
    <Steam x={159} y={108} t={t} />
  </g>
);

export const GasSet: React.FC<{t: number}> = ({t}) => (
  <g>
    <R x={-20} y={-20} w={360} h={150} c="#F2C38C" />
    <R x={(stepOf(t) / 3) % 360 - 20} y={22} w={30} h={6} c={P.white} />
    <R x={30} y={20} w={260} h={14} c={P.red} />
    <R x={40} y={34} w={6} h={96} c={P.metal} />
    <R x={274} y={34} w={6} h={96} c={P.metal} />
    <R x={120} y={80} w={24} h={50} c={P.outline} />
    <R x={122} y={82} w={20} h={48} c={P.red} />
    <R x={126} y={88} w={12} h={8} c={P.white} />
    <R x={142} y={96} w={6} h={2} c={P.outline} />
    <R x={-20} y={130} w={360} h={70} c="#6A6A7A" />
    <R x={210} y={60} w={50} h={20} c={P.outline} />
    <R x={212} y={62} w={46} h={16} c={P.white} />
    <Txt x={235} y={74} s={6} a="middle" c={P.outline}>
      VT
    </Txt>
  </g>
);
