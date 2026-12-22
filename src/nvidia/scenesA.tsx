import React from 'react';
import {bob, count, Emote, hop, ItemBox, Look, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {BoardroomSet} from '../video/sets';
import {at, CalPage, CeoOffice, Chair, Chip, Desk, DinerBooth, DinerOutside, Hand, OfficeFloor, Phone, StockBox, TVFrame, WOOD} from './kit';
import {Huang, HUANG_TEEN, KRESS, MALACHOWSKY, MARCUS, NvLogo, PRIEM} from './people';

const YOUNG_HUANG: Look = {top: '#C9C3D1', shade: '#9A94A4', hair: P.outline};
const BOARD: Look[] = [LOOKS.exec, LOOKS.sales, LOOKS.shiny, LOOKS.hollis];

/** Glitch bars for the timeline switch. */
export const Glitch: React.FC<{t: number}> = ({t}) => (
  <g>
    {Array.from({length: 9}).map((_, i) => (
      <R key={i} x={((stepOf(t) * 37 + i * 53) % 120) - 60} y={i * 20 + ((stepOf(t) * 7) % 10)} w={440} h={6} c={i % 3 ? P.green : P.red} o={0.55} />
    ))}
  </g>
);

/** Board table: n members, optional empty seat (jacket), raised hands. */
const BoardTable: React.FC<{t: number; hands?: number; empty?: boolean; huangIn?: number}> = ({t, hands = 0, empty, huangIn}) => (
  <g>
    <BoardroomSet t={t} />
    {BOARD.map((look, i) => (
      <g key={i}>
        <Sprite x={60 + i * 50} y={128 + bob(t + i * 0.3)} look={look} eye="open" mouth="flat" arm={i < hands ? 'up' : 'down'} />
        {i < hands ? <Hand x={64 + i * 50} y={88} /> : null}
      </g>
    ))}
    {empty ? <Chair x={262} y={132} jacket /> : null}
    {huangIn !== undefined ? <Huang x={huangIn} y={140} flip eye="open" mouth="smile" /> : null}
    <R x={30} y={120} w={260} h={8} c={WOOD} />
    <R x={36} y={128} w={248} h={22} c="#7E4A34" />
  </g>
);

// ═════════════════════ 1 · Cold open ═════════════════════
const c1 = {
  ninth: at('ninth time'),
  engineer: at("You're an engineer"),
  badge: at('Your badge'),
  coffee: at('Your coffee'),
  marcus: at('Across the desk'),
  minute: at('in a minute'),
};

export const ColdOpenScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const loads = Math.round(count(t, c1.ninth - 1.2, c1.ninth + 0.4, 1, 9));
  return (
    <>
      <Stage vb={t >= c1.engineer && t < c1.badge ? [20, 70, 160, 90] : t >= c1.minute ? [220, 100, 80, 45] : t >= c1.marcus ? [160, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c1.ninth || (t >= c1.engineer && t < c1.badge) ? (
          <>
            <OfficeFloor t={t} />
            <Desk x={70} y={150} screen={step % 6 < 1 ? P.white : P.sky} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="sleepy" mouth="flat" arm="out" />
            <Desk x={220} y={150} screen={P.sky} />
            <Sprite x={270} y={150} flip look={MARCUS} eye="open" mouth="flat" />
          </>
        ) : t < c1.engineer ? (
          <>
            <UIBack t={t} />
            <R x={40} y={24} w={240} h={130} c={P.outline} />
            <R x={42} y={26} w={236} h={14} c="#54405A" />
            <R x={42} y={40} w={236} h={112} c={P.white} />
            {[0, 1, 2, 3].map((i) => (
              <R key={i} x={60} y={60 + i * 16} w={180 - i * 30} h={5} c={P.grey} />
            ))}
            {/* reload icon */}
            <R x={48} y={29} w={8} h={8} c={P.outline} />
            <R x={50} y={31} w={4} h={4} c={step % 2 ? P.white : '#54405A'} />
            <ItemBox cx={226} y={110} text={`x${loads}`} icon="none" />
          </>
        ) : t < c1.coffee ? (
          <>
            <UIBack t={t} />
            <R x={158} y={0} w={4} h={60} c={P.blue} />
            <R x={110} y={56} w={100} h={100} c={P.outline} />
            <R x={112} y={58} w={96} h={96} c={P.white} />
            <R x={150} y={62} w={20} h={4} c={P.outline} />
            <NvLogo x={124} y={74} word={false} />
            <R x={150} y={74} w={48} h={16} c="#D9CDB4" />
            <Sprite x={174} y={100} look={LOOKS.you} eye="open" mouth="smile" />
            <Txt x={160} y={140} s={7} a="middle" c={P.outline}>
              ENGINEER
            </Txt>
          </>
        ) : t < c1.marcus ? (
          <>
            <UIBack t={t} />
            <g transform={`translate(0 ${hop(t, c1.coffee + 0.8, 2)})`}>
              <R x={120} y={70} w={70} h={70} c={P.outline} />
              <R x={124} y={74} w={62} h={62} c={P.white} />
              <R x={124} y={74} w={62} h={8} c="#5A3A2A" />
              <R x={186} y={88} w={16} h={30} c={P.outline} />
              <R x={190} y={92} w={8} h={22} c={P.white} />
              <NvLogo x={147} y={96} word={false} />
            </g>
            <Txt x={160} y={40} s={8} a="middle" c={P.ice}>
              COLD.
            </Txt>
          </>
        ) : (
          <>
            <OfficeFloor t={t} />
            <Desk x={220} y={150} screen={P.sky} />
            <Sprite x={270} y={150} flip look={MARCUS} eye={step % 12 === 0 ? 'closed' : 'wide'} mouth="flat" />
            <Desk x={70} y={150} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="flat" arm="out" />
          </>
        )}
      </Stage>
      <Sfx at={0.1} s="click-8bit" />
      <Ticks t0={c1.ninth - 1.2} t1={c1.ninth + 0.4} n={8} />
      <Sfx at={c1.engineer} s="click-8bit" />
      <Sfx at={c1.badge} s="high-up" v={0.2} />
      <Sfx at={c1.coffee + 0.8} s="jump-8bit" />
      <Sfx at={c1.marcus} s="click-8bit" />
    </>
  );
};

// ═════════════════════ 2 · The real story (TV) ═════════════════════
const c2 = {
  eleven: at('Eleven days ago'),
  stepped: at('stepped down as CEO'),
  board: at('He also left the board'),
  four: at('fell more than four percent'),
  kress: at('Colette Kress'),
  pushed: at('Then the internet pushed back'),
  seventy: at('hundred and seventy thousand'),
  big: at('Big names in tech'),
  third: at('November twenty-third'),
  unan: at('unanimously'),
  thirtyOne: at('thirty-one percent'),
  real: at("That's the real story"),
};

export const RealStoryScene: React.FC = () => {
  const t = useT();
  const label = t < c2.third ? 'HUANG STEPS DOWN' : 'HUANG IS BACK';
  // stepping-down walk: stand → jacket off → walk out
  const sd = t - c2.stepped;
  const hx = sd < 2 ? 220 : Math.min(360, 220 + Math.floor((sd - 2) * 60));
  const signatures = Math.round(count(t, c2.seventy, c2.seventy + 1.6, 0, 170000) / 1000) * 1000;
  const voters = Math.min(4, Math.max(0, Math.floor((t - c2.unan) / 0.45) + 1));
  return (
    <>
      <Stage vb={t >= c2.stepped && t < c2.board ? [150, 72, 160, 90] : [0, 10, 320, 180]}>
        {t < c2.stepped ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <CalPage cx={160} y={34} top="NOV" big="12" k={2} />
          </>
        ) : t < c2.board ? (
          <>
            <CeoOffice t={t} jacket={sd >= 1} />
            <Huang x={hx} y={150} jacket={sd < 1} eye={sd < 1 ? 'open' : 'sleepy'} mouth="flat" flip={false} />
          </>
        ) : t < c2.four ? (
          <BoardTable t={t} empty />
        ) : t < c2.kress ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <g transform="translate(160 70) scale(2)">
              <StockBox cx={0} y={0} text={`${count(t, c2.four, c2.four + 1, 0, 4.3).toFixed(1)}%`} />
            </g>
          </>
        ) : t < c2.pushed ? (
          <>
            <CeoOffice t={t} jacket />
            <Sprite x={Math.min(220, 330 - Math.floor((t - c2.kress) * 110))} y={150} flip look={KRESS} eye="open" mouth="flat" />
            {t >= c2.kress + 1.2 ? <Plate cx={220} y={50} text="INTERIM CEO" s={7} /> : null}
          </>
        ) : t < c2.seventy ? (
          <>
            <UIBack t={t} c="#2A2238" />
            {Array.from({length: 10}).map((_, i) => (
              <Phone key={i} t={t} cx={40 + (i % 5) * 60} cy={60 + Math.floor(i / 5) * 54} lit={i <= Math.floor((t - c2.pushed) / 0.2)} />
            ))}
          </>
        ) : t < c2.big ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <Plate cx={160} y={44} text="PETITION" s={8} />
            <g transform="translate(160 76) scale(2)">
              <ItemBox cx={0} y={0} text={signatures.toLocaleString('en-US')} icon="none" />
            </g>
            {t >= c2.seventy + 1.6 ? <Sparkles cx={160} cy={92} t={t} r={60} /> : null}
          </>
        ) : t < c2.third ? (
          <>
            <UIBack t={t} c="#2A2238" />
            {[LOOKS.exec, LOOKS.shiny, LOOKS.sales].map((look, i) => (
              <g key={i}>
                <Sprite x={90 + i * 70} y={130 + hop(t, c2.big + i * 0.3, 2)} look={look} eye="wide" mouth="open" arm="up" />
                <Emote x={94 + i * 70} y={84} ch="!" />
              </g>
            ))}
          </>
        ) : t < c2.unan ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <CalPage cx={160} y={34} top="NOV" big="23" k={2} />
          </>
        ) : t < c2.thirtyOne ? (
          <BoardTable t={t} hands={voters} huangIn={t >= c2.unan + 2.2 ? Math.max(262, 330 - Math.floor((t - c2.unan - 2.2) * 90)) : undefined} />
        ) : t < c2.real ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <g transform="translate(160 70) scale(2)">
              <StockBox cx={0} y={0} text={`${Math.round(count(t, c2.thirtyOne, c2.thirtyOne + 1.2, 0, 31))}%`} up />
            </g>
            {t >= c2.thirtyOne + 1.2 ? <Sparkles cx={160} cy={88} t={t} r={70} /> : null}
          </>
        ) : (
          <>
            <CeoOffice t={t} />
            <Huang x={200} y={150} flip eye="open" mouth="smile" />
          </>
        )}
      </Stage>
      <Stage>
        <TVFrame t={t} label={label} stamp={t >= c2.real} />
      </Stage>
      <Sfx at={c2.eleven} s="click-8bit" />
      <Sfx at={c2.stepped + 1} s="cloth-2" v={0.4} />
      <Sfx at={c2.stepped + 2} s="door-close-4" />
      <Sfx at={c2.board} s="click-8bit" />
      <Ticks t0={c2.four} t1={c2.four + 1} n={6} />
      <Sfx at={c2.kress + 1.2} s="card-place-1" />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c2.pushed + i * 0.6} s="notification-pop" v={0.3} r={1 + i * 0.1} />
      ))}
      <Ticks t0={c2.seventy} t1={c2.seventy + 1.5} n={10} />
      <Sfx at={c2.seventy + 1.6} s="coin-collect" />
      <Sfx at={c2.big} s="pep-sound-2" v={0.4} />
      <Sfx at={c2.third} s="click-8bit" />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c2.unan + i * 0.45} s="click-8bit" v={0.35} r={1 + i * 0.08} />
      ))}
      <Sfx at={c2.unan + 2.2} s="door-close-4" r={1.15} />
      <Ticks t0={c2.thirtyOne} t1={c2.thirtyOne + 1.1} n={8} />
      <Sfx at={c2.thirtyOne + 1.2} s="coin-collect" />
      <Sfx at={c2.real} s="metal-latch" v={0.3} />
    </>
  );
};

// ═════════════════════ 3 · The other timeline ═════════════════════
const c3 = {
  didnt: at("the one that didn't happen"),
  says: at('The board says no'),
  notBack: at('is not coming back'),
  week: at('Not this week'),
  ever: at('Not ever'),
  thirty: at('And thirty days from now'),
  looks: at('Marcus finally looks up'),
  boss: at("So who's the boss"),
  nobody: at('Nobody knows'),
  problem: at("That's the problem"),
};

export const WhatIfScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const dark = t < c3.notBack ? 0 : Math.min(3, Math.floor((t - c3.notBack) / 0.6) + 1);
  const vb: [number, number, number, number] =
    t >= c3.week && t < c3.ever ? [80, 60, 160, 90] : t >= c3.ever && t < c3.thirty ? [120, 100, 80, 45] : t >= c3.problem ? [80, 60, 160, 90] : [0, 0, 320, 180];
  return (
    <>
      <Stage vb={vb}>
        {t < c3.says ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <Plate cx={160} y={70} text="WHAT IF" s={16} rim={P.green} />
            {t < c3.didnt + 0.9 ? <Glitch t={t} /> : null}
          </>
        ) : t < c3.notBack ? (
          <>
            <BoardTable t={t} />
            <Plate cx={160} y={40} text="NO." s={14} rim={P.red} />
          </>
        ) : t < c3.thirty ? (
          <CeoOffice t={t} jacket dark={dark} />
        ) : t < c3.looks ? (
          <>
            <UIBack t={t} c="#1E1636" />
            {Array.from({length: 30}).map((_, i) => (
              <g key={i}>
                <R x={70 + (i % 6) * 30} y={30 + Math.floor(i / 6) * 24} w={26} h={20} c={P.outline} />
                <R x={71 + (i % 6) * 30} y={31 + Math.floor(i / 6) * 24} w={24} h={18} c={P.white} />
                {i === 29 && step % 4 < 3 ? (
                  <g>
                    <R x={226} y={124} w={34} h={2} c={P.red} />
                    <R x={226} y={150} w={34} h={2} c={P.red} />
                    <R x={224} y={126} w={2} h={24} c={P.red} />
                    <R x={260} y={126} w={2} h={24} c={P.red} />
                  </g>
                ) : null}
              </g>
            ))}
            <Plate cx={160} y={8} text="30 DAYS" s={8} rim={P.red} />
          </>
        ) : t < c3.nobody ? (
          <>
            <OfficeFloor t={t} />
            <Desk x={70} y={150} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="flat" arm="out" />
            <Desk x={220} y={150} />
            <Sprite x={270} y={150 + hop(t, c3.looks, 2)} flip look={MARCUS} eye="wide" mouth="open" />
            {t >= c3.boss ? <Speech cx={236} y={90} text="WHO'S THE BOSS?" tx={262} s={6} /> : null}
          </>
        ) : (
          <>
            <CeoOffice t={t} jacket dark={2} />
            <Emote x={156} y={88 + bob(t)} ch="?" />
          </>
        )}
      </Stage>
      <Sfx at={c3.didnt} s="glitch-004" />
      <Sfx at={c3.didnt + 0.3} s="phase-jump-2" v={0.35} />
      <Sfx at={c3.says} s="error-buzz" />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c3.notBack + i * 0.6} s="switch-off" v={0.45} r={1 - i * 0.05} />
      ))}
      <Sfx at={c3.week} s="click-8bit" />
      <Sfx at={c3.ever} s="click-8bit" r={0.9} />
      <Sfx at={c3.thirty} s="pep-sound-3" />
      <Sfx at={c3.looks} s="jump-8bit" v={0.3} />
      <Sfx at={c3.boss} s="pep-sound-3" v={0.4} />
      <Sfx at={c3.nobody} s="pep-sound-3" v={0.35} r={0.8} />
      <Sfx at={c3.problem} s="click-8bit" />
    </>
  );
};

// ═════════════════════ 4 · How it started (1993) ═════════════════════
const c4 = {
  start: at('To understand why'),
  april: at('In April nineteen ninety-three'),
  denny: at("sat in a Denny's"),
  planned: at('planned a chip company'),
  huang: at('Jensen Huang, Chris'),
  chris: at('Chris Malachowsky'),
  curtis: at('Curtis Priem'),
  teen: at('Huang had worked'),
  dish: at('Dishwasher'),
  bus: at('Busboy'),
  waiter: at('Waiter'),
  became: at('He became CEO'),
  only: at('only CEO Nvidia'),
  years: at('Thirty-three years'),
};

const Kitchen: React.FC = () => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#D9CDB4" />
    {Array.from({length: 40}).map((_, i) => (
      <R key={i} x={(i % 10) * 34} y={Math.floor(i / 10) * 34 + 10} w={32} h={32} c="#E3D8C2" />
    ))}
    <R x={-20} y={150} w={360} h={40} c="#8A8494" />
    <R x={180} y={110} w={90} h={40} c="#9A9AAE" />
    <R x={186} y={104} w={78} h={8} c="#BDBDBD" />
  </g>
);

export const OriginScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const year = Math.round(count(t, c4.only, c4.only + 2.4, 1993, 2026));
  const jacketOn = t >= c4.became + 0.6;
  return (
    <>
      <Stage vb={t >= c4.dish && t < c4.became ? [120, 70, 160, 90] : t >= c4.denny && t < c4.planned ? [0, 20, 160, 90] : [0, 0, 320, 180]}>
        {t < c4.april ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <CalPage cx={160} y={30} top="YEAR" big={`${Math.round(count(t, c4.start + 0.8, c4.start + 3, 2026, 1993))}`} k={2} />
            {t < c4.start + 0.8 ? <Glitch t={t} /> : null}
          </>
        ) : t < c4.planned ? (
          <DinerOutside t={t} />
        ) : t < c4.teen ? (
          <>
            <DinerBooth />
            <Sprite x={110} y={150} look={MALACHOWSKY} eye="open" mouth="smile" />
            <Sprite x={210} y={150} flip look={PRIEM} eye="open" mouth="smile" />
            <Sprite x={160} y={140 + bob(t)} look={YOUNG_HUANG} eye="open" mouth="smile" arm="out" />
            <R x={140} y={114} w={18} h={6} c={P.white} />
            <R x={144} y={116} w={10} h={2} c={P.green} />
            {t >= c4.huang ? <Plate cx={160} y={70} text="HUANG" s={6} /> : null}
            {t >= c4.chris ? <Plate cx={96} y={84} text="MALACHOWSKY" s={5} /> : null}
            {t >= c4.curtis ? <Plate cx={226} y={84} text="PRIEM" s={6} /> : null}
          </>
        ) : t < c4.became ? (
          <>
            <Kitchen />
            {t < c4.dish ? <Plate cx={160} y={30} text="AGE 15" s={8} /> : null}
            <Sprite x={200} y={150} look={HUANG_TEEN} eye="open" mouth="smile" arm={t >= c4.bus && t < c4.waiter ? 'out' : t >= c4.waiter ? 'phone' : 'down'} />
            {t < c4.bus ? (
              <>
                {[0, 1, 2].map((i) => (
                  <R key={i} x={222 + i * 8} y={98 - ((step + i * 2) % 6)} w={3} h={3} c={P.white} />
                ))}
                <R x={214} y={100} w={14} h={3} c={P.white} />
              </>
            ) : t < c4.waiter ? (
              <>
                <R x={204} y={130} w={20} h={3} c="#BDBDBD" />
                <R x={208} y={124} w={6} h={6} c={P.white} />
              </>
            ) : (
              <R x={204} y={116} w={6} h={8} c={P.white} />
            )}
            {t >= c4.dish ? (
              <Plate cx={200} y={86} text={t < c4.bus ? 'DISHWASHER' : t < c4.waiter ? 'BUSBOY' : 'WAITER'} s={6} />
            ) : null}
          </>
        ) : t < c4.only ? (
          <>
            <OfficeFloor t={t} />
            <Huang x={160} y={150} jacket={jacketOn} eye="open" mouth="smile" arm={jacketOn ? 'up' : 'down'} />
            {jacketOn ? <Plate cx={160} y={44} text="CEO" s={12} /> : null}
            {jacketOn ? <Sparkles cx={160} cy={130} t={t} r={30} /> : null}
          </>
        ) : t < c4.years ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <CalPage cx={160} y={30} top="YEAR" big={`${year}`} k={2} />
          </>
        ) : (
          <>
            <UIBack t={t} c="#1E1636" />
            <g transform="translate(160 40) scale(2)">
              <ItemBox cx={0} y={0} text="33 YEARS" icon="none" />
            </g>
            <Huang x={160} y={150 + hop(t, c4.years + 0.3, 2)} eye="open" mouth="smile" />
          </>
        )}
      </Stage>
      <Sfx at={0.05 + at('how this company started')} s="phase-jump-2" v={0.35} />
      <Ticks t0={c4.start + 0.8} t1={c4.start + 3} n={8} />
      <Sfx at={c4.april} s="switch-on" />
      <Sfx at={c4.denny} s="click-8bit" />
      <Sfx at={c4.planned} s="card-slide-2" />
      <Sfx at={c4.huang} s="click-8bit" />
      <Sfx at={c4.chris} s="click-8bit" r={1.08} />
      <Sfx at={c4.curtis} s="click-8bit" r={1.16} />
      <Sfx at={c4.teen} s="click-8bit" />
      <Sfx at={c4.dish} s="click-8bit" />
      <Sfx at={c4.bus} s="click-8bit" r={1.1} />
      <Sfx at={c4.waiter} s="click-8bit" r={1.2} />
      <Sfx at={c4.became + 0.6} s="coin-collect" />
      <Sfx at={c4.only} s="book-flip-3" />
      <Ticks t0={c4.only} t1={c4.only + 2.4} n={10} />
      <Sfx at={c4.years} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 5 · The rules ═════════════════════
const c5 = {rules: at('three rules suddenly apply'), r1: at('Rule one'), r2: at('Rule two'), r3: at('Rule three')};

export const RulesScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const cur = t >= c5.r3 ? 3 : t >= c5.r2 ? 2 : t >= c5.r1 ? 1 : 0;
  const items = ['FIND CEO', 'KESTREL', 'RIVALS'];
  return (
    <>
      <Stage>
        <UIBack t={t} c="#1E1636" />
        {/* scroll */}
        <R x={12} y={14} w={112} h={152} c={'#C9A27A'} />
        <R x={14} y={16} w={108} h={148} c={P.white} />
        <R x={8} y={10} w={120} h={8} c={'#7E4A34'} />
        <R x={8} y={162} w={120} h={8} c={'#7E4A34'} />
        <Txt x={68} y={40} s={10} a="middle" c={P.outline}>
          RULES
        </Txt>
        {items.map((it, i) => (
          <g key={i}>
            {cur === i + 1 ? <R x={18} y={58 + i * 32} w={100} h={24} c={P.gold} /> : null}
            <Txt x={24} y={68 + i * 32} s={6} c={cur > i ? P.outline : '#BDBDBD'}>
              {`RULE ${i + 1}`}
            </Txt>
            <Txt x={24} y={78 + i * 32} s={6} c={cur > i ? P.redDark : '#BDBDBD'}>
              {it}
            </Txt>
          </g>
        ))}
        {/* demo panel */}
        <R x={136} y={14} w={174} h={152} c={P.gold} />
        <R x={138} y={16} w={170} h={148} c={P.night} />
        {cur === 0 ? (
          <>
            <Sprite x={222} y={140 + hop(t, c5.rules + 1.2, 3) + hop(t, c5.rules + 3, 3)} look={LOOKS.you} eye="wide" mouth="flat" arm={step % 8 < 4 ? 'up' : 'down'} />
            {step % 4 < 3 ? <Emote x={228} y={90} ch="!" /> : null}
          </>
        ) : cur === 1 ? (
          <>
            <R x={180} y={40} w={60} h={100} c="#7E4A34" />
            <R x={184} y={44} w={52} h={96} c="#9B4A32" />
            <R x={228} y={90} w={4} h={4} c={P.gold} />
            <R x={186} y={56} w={48} h={20} c={P.white} />
            <Txt x={210} y={69} s={5} a="middle" c={P.redDark}>
              CEO WANTED
            </Txt>
            <ClockTick t={t} />
          </>
        ) : cur === 2 ? (
          <Chip cx={222} cy={80} k={2} progress={0.05} glow={step % 4 < 2} />
        ) : (
          <>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <R x={150 + i * 40} y={60 + (i % 2) * 20} w={30} h={104 - (i % 2) * 20} c={P.outline} />
                <R x={152 + i * 40} y={62 + (i % 2) * 20} w={26} h={102 - (i % 2) * 20} c={(step + i) % 3 === 0 ? P.red : '#4A1E22'} />
              </g>
            ))}
            <NvLogo x={150} y={24} word={false} />
          </>
        )}
      </Stage>
      <Sfx at={c5.rules} s="book-flip-1" />
      <Sfx at={c5.rules + 1.2} s="jump-8bit" v={0.3} />
      <Sfx at={c5.rules + 3} s="jump-8bit" v={0.3} r={1.1} />
      <Sfx at={c5.r1} s="click-8bit" />
      <Sfx at={c5.r2} s="click-8bit" />
      <Sfx at={c5.r2 + 0.4} s="high-up" v={0.3} />
      <Sfx at={c5.r3} s="click-8bit" />
      <Sfx at={c5.r3 + 0.4} s="glitch-004" v={0.4} />
    </>
  );
};

const ClockTick: React.FC<{t: number}> = ({t}) => {
  const s = stepOf(t) % 8;
  return (
    <g>
      <R x={250} y={110} w={40} h={40} c={P.outline} />
      <R x={252} y={112} w={36} h={36} c={P.white} />
      <R x={269} y={118} w={2} h={12} c={P.outline} />
      <R x={269 + [0, 4, 6, 4, 0, -4, -6, -4][s]} y={129 + [-8, -6, 0, 6, 8, 6, 0, -6][s]} w={2} h={2} c={P.red} />
    </g>
  );
};
