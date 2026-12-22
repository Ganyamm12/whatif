import React from 'react';
import {bob, Coin, count, Emote, hop, ItemBox, LOOKS, money, P, Plate, R, rise, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {Car, OfficeSet, StreetSet} from '../video/sets';
import {at, endOf, BankSet, Bed, BedroomSet, BusInterior, BUSMAN, Clover, ClockBox, CoinSpin, DEV, GIRL, HospitalSet, KitchenSet, Paper, Stream} from './kit';
import {Bill, TrafficLight} from './scenesA';

const Panel: React.FC<{x: number; y: number; w: number; h: number; rim?: string}> = ({x, y, w, h, rim = P.gold}) => (
  <g>
    <R x={x} y={y} w={w} h={h} c={rim} />
    <R x={x + 2} y={y + 2} w={w - 4} h={h - 4} c={P.outline} />
  </g>
);

// ═════════════════════════ 7 · Week two ═════════════════════════
const c7 = {
  week2: at('Week two.'),
  shuffle: at('shuffle'),
  perfect: at('perfect order'),
  ace: at('Ace to king'),
  ways: at('so many ways'),
  brand: at('brand new'),
  quit: at('quit your job'),
  bracket: at('bracket contest'),
  picking: at('Picking every'),
  quint: at('nine point two quintillion'),
  every: at('every single game'),
  forty: at('Forty million dollars'),
  fortyEnd: endOf('Forty million dollars.'),
};

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K'];

export const WeekTwoScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const ordered = t >= c7.perfect;
  const greens = t < c7.picking ? 0 : Math.min(15, Math.floor(((t - c7.picking) / (c7.every - c7.picking)) * 15));
  return (
    <>
      <Stage vb={t >= c7.ways && t < c7.brand ? [80, 90, 160, 90] : [0, 0, 320, 180]}>
        {t < c7.shuffle ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={40} text="WEEK 2" s={10} />
            <Sprite x={160} y={140 + hop(t, c7.week2 + 0.9, 3)} look={LOOKS.you} eye="wide" mouth="smile" />
            <Sparkles cx={160} cy={118} t={t} r={30} />
          </>
        ) : t < c7.quit ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c="#1E5A3A" />
            {Array.from({length: 52}).map((_, i) => {
              const suit = Math.floor(i / 13);
              const rank = i % 13;
              const ox = 30 + rank * 20;
              const oy = 30 + suit * 30;
              const rx = 30 + ((i * 97 + step * 13) % 260);
              const ry = 30 + ((i * 53 + step * 7) % 100);
              const x = ordered ? ox : rx;
              const y = (ordered ? oy : ry) - (ordered && rank === step % 18 ? 2 : 0);
              const red = suit % 2 === 1;
              return (
                <g key={i}>
                  <R x={x} y={y} w={16} h={22} c={P.outline} />
                  <R x={x + 1} y={y + 1} w={14} h={20} c={P.white} />
                  {ordered ? (
                    <Txt x={x + 4} y={y + 13} s={6} c={red ? P.red : P.outline}>
                      {RANKS[rank]}
                    </Txt>
                  ) : (
                    <R x={x + 3} y={y + 3} w={10} h={16} c={P.blue} />
                  )}
                </g>
              );
            })}
            {t >= c7.ace && t < c7.ways ? <Sparkles cx={160} cy={80} t={t} r={120} /> : null}
            {t >= c7.ways && t < c7.brand ? <Plate cx={160} y={152} text="NEVER SEEN" s={8} /> : null}
            {t >= c7.brand ? <Sparkles cx={160} cy={80} t={t} r={130} /> : null}
            {t >= c7.brand ? <Plate cx={160} y={8} text="LIKE NEW" s={7} /> : null}
          </>
        ) : t < c7.bracket ? (
          <>
            <OfficeSet t={t} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="smile" arm="up" />
            <R x={70 + Math.floor((t - c7.quit) * 60)} y={110 - Math.floor((t - c7.quit) * 40)} w={6} h={8} c={P.white} />
          </>
        ) : t < c7.forty ? (
          <>
            <UIBack t={t} />
            {/* 16-team bracket, left half → final in the middle */}
            {Array.from({length: 8}).map((_, i) => (
              <R key={`a${i}`} x={40} y={22 + i * 16} w={40} h={2} c={i < greens ? P.green : P.grey} />
            ))}
            {Array.from({length: 4}).map((_, i) => (
              <g key={`b${i}`}>
                <R x={80} y={22 + i * 32} w={2} h={18} c={i + 8 < greens ? P.green : P.grey} />
                <R x={80} y={30 + i * 32} w={40} h={2} c={i + 8 < greens ? P.green : P.grey} />
              </g>
            ))}
            {Array.from({length: 2}).map((_, i) => (
              <g key={`c${i}`}>
                <R x={120} y={30 + i * 64} w={2} h={34} c={i + 12 < greens ? P.green : P.grey} />
                <R x={120} y={46 + i * 64} w={40} h={2} c={i + 12 < greens ? P.green : P.grey} />
              </g>
            ))}
            <R x={160} y={46} w={2} h={66} c={greens >= 15 ? P.green : P.grey} />
            <R x={160} y={78} w={30} h={2} c={greens >= 15 ? P.gold : P.grey} />
            {t >= c7.quint ? <Plate cx={250} y={60} text="9.2 QUINTILLION" s={6} /> : null}
            {t >= c7.every ? (
              <g>
                <R x={196} y={72} w={10} h={10} c={P.green} />
                <Sparkles cx={180} cy={80} t={t} r={30} />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            {Array.from({length: 10}).map((_, i) => (
              <Coin key={i} x={40 + i * 26} y={((step * 5 + i * 31) % 130) + 20} />
            ))}
            <g transform="translate(160 70) scale(2)">
              <ItemBox cx={0} y={0} text={money(count(t, c7.forty, c7.fortyEnd, 0, 40000000))} />
            </g>
            <Sprite x={160} y={160} look={LOOKS.you} eye="wide" mouth="open" arm="up" />
          </>
        )}
      </Stage>
      <Sfx at={c7.shuffle} s="card-slide-2" v={0.5} />
      <Sfx at={c7.shuffle + 0.4} s="card-slide-2" v={0.5} r={1.1} />
      <Sfx at={c7.perfect} s="card-place-1" v={0.6} />
      <Sfx at={c7.ace} s="confirmation-001" v={0.45} />
      <Sfx at={c7.ways} s="pep-sound-3" />
      <Sfx at={c7.quit} s="click-8bit" />
      <Sfx at={c7.bracket} s="click-8bit" />
      <Ticks t0={c7.picking} t1={c7.every} n={12} v={0.2} />
      <Sfx at={c7.every} s="confirmation-001" v={0.5} />
      <Ticks t0={c7.forty} t1={c7.fortyEnd - 0.2} n={8} />
      <Sfx at={c7.fortyEnd - 0.2} s="coin-collect" />
    </>
  );
};

// ═════════════════════════ 8 · Where it comes from ═════════════════════════
const c8 = {
  man: at('man from the bus again'),
  overdraft: at('overdraft'),
  remember: at('you remember'),
  taking: at("It's taking it"),
  girl: at('The girl in the concert'),
  driver: at('The driver'),
  patted: at('patted his pocket'),
  andDev: at('And Dev.'),
  carDies: at("Dev's car dies"),
  phone: at("Dev's phone cracks"),
  turned: at('turned down'),
  odds: at('What are the odds', 227),
  laughing: at("isn't laughing"),
};

export const SourceScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c8.patted && t < c8.remember ? [150, 84, 160, 90] : t >= c8.andDev && t < c8.phone ? [80, 90, 160, 90] : t >= c8.odds ? [80, 90, 160, 90] : [0, 0, 320, 180]}>
        {t < c8.remember ? (
          <>
            <BankSet />
            <Sprite x={290} y={92} flip look={LOOKS.sales} eye="open" />
            <Sprite x={230} y={150} look={BUSMAN} eye="open" mouth="frown" arm={step % 4 < 2 ? 'out' : 'down'} />
            {t >= c8.overdraft ? <ItemBox cx={230} y={rise(t, c8.overdraft, 120, 96)} text="-$212" neg shake={step % 2} /> : null}
            <Sprite x={80} y={150} look={LOOKS.you} eye="open" />
          </>
        ) : t < c8.taking ? (
          <>
            <BusInterior t={t} />
            <Bill x={104} y={112} />
            <R x={0} y={0} w={320} h={180} c={P.white} o={step % 2 ? 0.35 : 0.1} />
          </>
        ) : t < c8.girl ? (
          <>
            <BankSet />
            <Sprite x={230} y={150} look={BUSMAN} eye="sleepy" mouth="frown" />
            <ItemBox cx={230} y={96} text="-$212" neg />
            <Sprite x={80} y={150} look={LOOKS.you} eye="wide" mouth="open" />
            <Stream x1={226} y1={124} x2={86} y2={124} t={t} from={c8.taking} to={c8.girl} n={8} />
          </>
        ) : t < c8.driver ? (
          <>
            <StreetSet t={t} />
            <R x={200} y={80} w={70} h={60} c={P.outline} />
            <R x={202} y={82} w={66} h={56} c={P.purple} />
            <R x={214} y={96} w={42} h={22} c={P.outline} />
            <Plate cx={235} y={68} text="SOLD OUT" s={6} rim={P.red} />
            <Sprite x={222} y={168} look={GIRL} eye="sleepy" mouth="frown" />
            <Sprite x={110} y={168} look={LOOKS.you} eye="open" mouth="smile" arm="up" />
            <R x={114} y={126} w={10} h={6} c={P.gold} />
            <Stream x1={218} y1={142} x2={116} y2={142} t={t} from={c8.girl} to={c8.driver} n={6} />
          </>
        ) : t < c8.andDev ? (
          <>
            <StreetSet t={t} />
            <TrafficLight x={150} y={86} green />
            <Car x={190} y={140} c={P.red} />
            {[0, 1, 2].map((i) => (
              <R key={i} x={250 + ((step + i * 3) % 6)} y={130 - ((step * 2 + i * 7) % 20)} w={4} h={4} c={P.grey} />
            ))}
            <Car x={Math.min(60, -70 + Math.floor((t - c8.driver) * 100))} y={140} c={P.green} />
            <Stream x1={226} y1={140} x2={40} y2={146} t={t} from={c8.driver} to={c8.andDev} n={6} />
          </>
        ) : t < c8.phone ? (
          <>
            <StreetSet t={t} />
            {t >= c8.carDies ? (
              <>
                <Car x={84} y={140} c={P.teal} />
                {[0, 1, 2].map((i) => (
                  <R key={i} x={140 + ((step + i * 3) % 6)} y={132 - ((step * 2 + i * 7) % 20)} w={4} h={4} c={P.grey} />
                ))}
              </>
            ) : null}
            <Sprite x={180} y={168} flip look={DEV} eye="sleepy" mouth="frown" />
          </>
        ) : t < c8.turned ? (
          <>
            <UIBack t={t} />
            <R x={124} y={20} w={72} h={140} c={P.outline} />
            <R x={128} y={28} w={64} h={124} c="#3A4660" />
            {[
              [128, 40, 150, 80],
              [150, 80, 140, 120],
              [150, 80, 190, 100],
            ].map(([x1, y1, x2, y2], i) =>
              Array.from({length: 10}).map((_, k) => (
                <R key={`${i}-${k}`} x={x1 + ((x2 - x1) * k) / 10} y={y1 + ((y2 - y1) * k) / 10} w={2} h={2} c={P.white} />
              )),
            )}
          </>
        ) : t < c8.odds ? (
          <>
            <UIBack t={t} />
            <Paper x={100} y={30} w={120} h={120}>
              {[0, 1, 2, 3].map((i) => (
                <R key={i} x={112} y={46 + i * 12} w={90 - i * 10} h={3} c={P.grey} />
              ))}
              {t >= c8.turned + 0.6 ? (
                <g>
                  <R x={116} y={100} w={88} h={22} c={P.red} />
                  <R x={118} y={102} w={84} h={18} c={P.white} />
                  <Txt x={160} y={115} s={7} a="middle" c={P.red}>
                    REJECTED
                  </Txt>
                </g>
              ) : null}
            </Paper>
          </>
        ) : (
          <>
            <StreetSet t={t} />
            <Sprite x={160} y={168} flip look={DEV} eye="sleepy" mouth="frown" />
            {t < c8.laughing + 0.5 ? <Speech cx={160} y={104} text="WHAT ARE THE ODDS?" tx={160} s={5} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c8.man} s="click-8bit" />
      <Sfx at={c8.overdraft} s="error-buzz" />
      <Sfx at={c8.remember} s="glitch-004" v={0.5} />
      <Sfx at={c8.taking} s="phaser-down-1" v={0.4} />
      <Sfx at={c8.girl} s="error-buzz" v={0.35} />
      <Sfx at={c8.driver} s="click-8bit" />
      <Sfx at={c8.andDev} s="phaser-down-2" v={0.45} />
      <Sfx at={c8.carDies} s="explosion-crunch-000" v={0.2} r={1.3} />
      <Sfx at={c8.phone} s="glitch-004" v={0.5} />
      <Sfx at={c8.turned} s="click-8bit" />
      <Sfx at={c8.turned + 0.6} s="error-buzz" v={0.4} />
    </>
  );
};

// ═════════════════════════ 9 · Quick question ═════════════════════════
const c9 = {quick: at('Quick question'), keep: at('would you keep it'), comments: at('Tell me in the comments')};

export const QuestionScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={rise(t, c9.quick, -20, 16, 0.3)} text="QUICK QUESTION" s={8} />
        <Sprite x={160} y={86 + bob(t)} look={LOOKS.you} eye="open" mouth="flat" />
        <Emote x={166} y={40} ch="?" />
        <R x={60} y={rise(t, c9.quick, 200, 98, 0.4)} w={200} h={40} c={P.gold} />
        <R x={62} y={rise(t, c9.quick, 200, 98, 0.4) + 2} w={196} h={36} c={P.outline} />
        {t >= c9.keep ? (
          <>
            <Txt x={90} y={116} s={7}>
              {`${step % 6 < 3 ? '>' : ' '} KEEP IT`}
            </Txt>
            <Txt x={90} y={130} s={7}>
              {`${step % 6 >= 3 ? '>' : ' '} GIVE IT BACK`}
            </Txt>
          </>
        ) : null}
        {t >= c9.comments ? (
          <g transform={`translate(0 ${hop(t, c9.comments, 3)})`}>
            <R x={250} y={40} w={30} h={20} c={P.outline} />
            <R x={252} y={42} w={26} h={16} c={P.white} />
            {[256, 263, 270].map((x) => (
              <R key={x} x={x} y={49} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c9.quick} s="confirmation-002" v={0.4} />
      <Sfx at={c9.keep} s="click-8bit" />
      <Sfx at={c9.comments} s="click-8bit" />
    </>
  );
};

// ═════════════════════════ 10 · The whole city ═════════════════════════
const c10 = {
  d24: at('Day twenty-four'),
  sixteen: at('sixteen million'),
  nearby: at("isn't just people nearby"),
  city: at("It's the whole city"),
  quiet: at('quiet night'),
  power: at('power goes out'),
  roads: at('roads clear'),
  bridge: at('bridge closes'),
  traffic: at('Traffic lights fail'),
  news: at('The news calls'),
  know: at('You know exactly'),
  stop: at('You try to stop'),
  nothing: at('want nothing'),
  bed: at('You stay in bed'),
  breakfast: at('breakfast'),
  sleep: at('You want sleep'),
  okay: at('want to be okay'),
  pulls: at('pulls the world'),
};

const BUILDINGS: [number, number][] = [
  [-10, 70],
  [70, 60],
  [140, 80],
  [230, 100],
];

export const CityScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const darkCount = t < c10.power ? 0 : Math.min(3, Math.floor((t - c10.power) / 0.5) + 1);
  const darkOrder = [0, 3, 1];
  return (
    <>
      <Stage>
        {t < c10.sixteen ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={60} text="DAY 24" s={12} />
            <Sparkles cx={160} cy={110} t={t} r={50} />
          </>
        ) : t < c10.nearby ? (
          <>
            <UIBack t={t} />
            <ItemBox cx={160} y={70} text={`x${Math.round(count(t, c10.sixteen, c10.sixteen + 1.2, 8192, 16777216)).toLocaleString('en-US')}`} />
            <Sparkles cx={160} cy={80} t={t} r={60} />
          </>
        ) : t < c10.city ? (
          <>
            <UIBack t={t} />
            <Sprite x={160} y={110} look={LOOKS.you} eye="wide" mouth="flat" />
            {[
              [50, 70, LOOKS.man],
              [270, 70, LOOKS.woman],
              [60, 160, LOOKS.benchGuy],
              [260, 160, LOOKS.stranger1],
            ].map(([x, y, look], i) => (
              <g key={i}>
                <Sprite x={x as number} y={y as number} flip={(x as number) > 160} look={look as typeof LOOKS.you} eye="sleepy" mouth="frown" />
                <Stream x1={x as number} y1={(y as number) - 16} x2={160} y2={94} t={t} from={c10.nearby} to={c10.city} n={4} />
              </g>
            ))}
          </>
        ) : t < c10.news ? (
          <>
            <StreetSet t={t} night />
            {/* blackout: every building but yours (index 2) */}
            {darkOrder.slice(0, darkCount).map((b) => (
              <R key={b} x={BUILDINGS[b][0] + 1} y={20} w={BUILDINGS[b][1] - 2} h={110} c={P.night} o={0.85} />
            ))}
            {t < c10.power
              ? [10, 90, 260, 300].map((x, i) => <Stream key={i} x1={x} y1={50 + i * 8} x2={178} y2={70} t={t} from={c10.city} to={c10.power} n={4} />)
              : null}
            {t >= c10.roads ? (
              <g>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <R key={i} x={60 + i * 34} y={148} w={17} h={6} c={i % 2 ? P.white : P.red} />
                ))}
                <R x={60} y={154} w={4} h={14} c={P.outline} />
                <R x={260} y={154} w={4} h={14} c={P.outline} />
                {t >= c10.bridge && t < c10.traffic ? <Plate cx={160} y={124} text="CLOSED" s={8} rim={P.red} /> : null}
              </g>
            ) : null}
            {t >= c10.traffic
              ? [30, 120, 290].map((x) => (
                  <g key={x}>
                    <R x={x + 3} y={122} w={2} h={30} c={P.outline} />
                    <R x={x} y={100} w={8} h={22} c={P.outline} />
                    <R x={x + 2} y={102} w={4} h={4} c={step % 2 ? P.red : '#4A1E22'} />
                  </g>
                ))
              : null}
          </>
        ) : t < c10.know ? (
          <>
            <UIBack t={t} />
            <R x={90} y={30} w={140} h={100} c={P.outline} />
            <R x={94} y={34} w={132} h={84} c="#1E1636" />
            <R x={100} y={80} w={20} h={38} c="#3A3458" />
            <R x={130} y={70} w={24} h={48} c="#3A3458" />
            <R x={168} y={86} w={30} h={32} c="#3A3458" />
            <R x={150} y={130} w={20} h={10} c={P.outline} />
            <Plate cx={160} y={140} text="UNLUCKIEST WEEK" s={7} rim={P.red} />
            {step % 4 < 2 ? <R x={98} y={38} w={8} h={8} c={P.red} /> : null}
          </>
        ) : t < c10.bed ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <Sprite x={160} y={120} look={LOOKS.you} eye="sleepy" mouth="frown" squash={step % 8 < 4 ? 0 : 1} />
          </>
        ) : (
          <>
            <BedroomSet t={t} />
            {t >= c10.pulls ? (
              // the city in the window leans toward you, step by step
              <g>
                {Array.from({length: 8}).map((_, i) => (
                  <R key={i} x={206 + i * 9 - Math.min(10, Math.floor((t - c10.pulls) * 4))} y={60 + (i % 3) * 6} w={6} h={28} c="#5A4E78" />
                ))}
              </g>
            ) : null}
            <Bed x={60} y={118} who={LOOKS.you} eyes={t >= c10.nothing && t < c10.breakfast ? 'closed' : 'wide'} />
            {t >= c10.nothing && t < c10.breakfast && step % 6 < 4 ? <Emote x={70} y={96} ch="..." /> : null}
            {[
              [c10.breakfast, 'EAT'],
              [c10.sleep, 'ZZZ'],
              [c10.okay, 'OK?'],
            ].map(([a, label], i) =>
              t >= (a as number) ? (
                <g key={i}>
                  <Emote x={80 + i * 34} y={70 - i * 6} ch={label as string} />
                  <Stream x1={220} y1={60} x2={92 + i * 34} y2={78 - i * 6} t={t} from={a as number} to={c10.pulls + 2} n={4} />
                </g>
              ) : null,
            )}
          </>
        )}
      </Stage>
      <Sfx at={c10.sixteen} s="click-8bit" />
      <Ticks t0={c10.sixteen} t1={c10.sixteen + 1.2} n={10} />
      <Sfx at={c10.nearby} s="phaser-down-1" v={0.35} r={1.2} />
      <Sfx at={c10.city} s="phaser-down-1" v={0.4} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c10.power + i * 0.5} s="switch-off" v={0.5} r={1 - i * 0.05} />
      ))}
      <Sfx at={c10.bridge} s="metal-latch" v={0.35} />
      <Sfx at={c10.traffic} s="glitch-004" v={0.5} />
      <Sfx at={c10.news} s="notification-pop" />
      <Sfx at={c10.bed} s="cloth-2" v={0.5} />
      <Sfx at={c10.breakfast} s="pep-sound-3" v={0.35} r={0.9} />
      <Sfx at={c10.sleep} s="pep-sound-3" v={0.35} r={0.85} />
      <Sfx at={c10.okay} s="pep-sound-3" v={0.35} r={0.8} />
      <Sfx at={c10.pulls} s="phaser-down-2" v={0.45} />
    </>
  );
};

// ═════════════════════════ 11 · Dev in hospital ═════════════════════════
const c11 = {
  d29: at('Day twenty-nine'),
  ice: at('patch of ice'),
  wrist: at('Broken wrist'),
  visit: at('You visit him'),
  every: at('Every time you win'),
  odds: at('What are the odds of that'),
};

export const HospitalScene: React.FC = () => {
  const t = useT();
  const fell = t >= c11.ice + 0.6;
  return (
    <>
      <Stage vb={t >= c11.wrist && t < c11.visit ? [124, 128, 80, 45] : [0, 0, 320, 180]}>
        {t < c11.visit ? (
          <>
            <StreetSet t={t} />
            <R x={-20} y={0} w={40} h={20} c={P.gold} />
            {t < c11.ice ? <Plate cx={160} y={30} text="DAY 29" s={10} /> : null}
            {t >= c11.ice ? <R x={140} y={164} w={44} h={5} c={P.ice} /> : null}
            <Sprite x={fell ? 164 : Math.min(158, 60 + Math.floor((t - c11.d29) * 50))} y={fell ? 172 : 168} look={DEV} flip={false} eye={t >= c11.ice ? 'wide' : 'open'} mouth={t >= c11.ice ? 'open' : 'smile'} squash={fell ? 3 : 0} arm={t >= c11.wrist ? 'out' : 'down'} />
            {t >= c11.ice && t < c11.wrist ? <Emote x={170} y={124} ch="!" /> : null}
            {t >= c11.wrist ? <R x={168} y={155} w={8} h={5} c={P.white} /> : null}
          </>
        ) : (
          <>
            <HospitalSet t={t} />
            <Bed x={110} y={118} who={DEV} eyes="closed" />
            <R x={150} y={124} w={10} h={6} c={P.white} />
            <Sprite x={250} y={160} flip look={LOOKS.you} eye="open" mouth="frown" />
            {t >= c11.every ? <Speech cx={150} y={78} text={t >= c11.odds ? 'WHAT ARE THE ODDS?' : 'YOU WIN, I LOSE.'} tx={124} s={5} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c11.ice} s="jump-8bit" />
      <Sfx at={c11.ice + 0.6} s="explosion-crunch-000" v={0.18} r={1.5} />
      <Sfx at={c11.wrist} s="card-place-1" v={0.5} />
      <Sfx at={c11.visit} s="click-8bit" />
      <Sfx at={c11.every} s="phaser-down-1" v={0.4} />
    </>
  );
};

// ═════════════════════════ 12 · Eleven fifty-two ═════════════════════════
const c12 = {
  kitchen: at('alone in your kitchen'),
  midnight: at('At midnight, your luck doubles again'),
  half: at('Half a billion'),
  dont: at("You don't want to find out"),
  oneRule: at('only one rule left'),
  stops: at('It stops if you lose'),
  need: at('So you need to lose'),
  really: at('Really lose'),
  coin: at('You take a coin'),
  heads: at('Heads, you keep'),
  forty: at('The forty million'),
  luck: at('The luck.'),
  all: at('All of it'),
  tails: at('Tails, every cent'),
  man: at('The man from the bus', 330),
  girl: at('The girl in the ticket line'),
  dev: at('Dev.', 334),
};

export const KitchenScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const lit = t < c12.half ? 1 : Math.max(0, 1 - Math.floor((t - c12.half) / 0.4) / 7);
  return (
    <>
      <Stage vb={(t >= c12.kitchen && t < c12.midnight) || (t >= c12.need && t < c12.coin) ? [120, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c12.oneRule || (t >= c12.need && t < c12.heads) ? (
          <>
            <KitchenSet lit={lit} />
            <ClockBox cx={220} y={20} text={t >= c12.midnight && step % 4 < 2 ? '11:5_' : step % 10 < 5 ? '11:52' : '11 52'} s={8} />
            <Sprite x={200} y={156 + (t >= c12.need ? hop(t, c12.really, 3) : 0)} look={LOOKS.you} eye={t >= c12.need ? 'wide' : 'sleepy'} mouth={t >= c12.need ? 'flat' : 'frown'} arm={t >= c12.coin ? 'out' : 'down'} />
            {t >= c12.coin ? <CoinSpin cx={214} cy={134} t={t} spinning={false} face="?" r={4} /> : null}
            {t >= c12.coin ? <Sparkles cx={214} cy={134} t={t} r={10} /> : null}
          </>
        ) : t < c12.need ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={50} text="RULE 3" s={10} />
            {t >= c12.stops ? <Plate cx={160} y={90} text="LOSE = STOP" s={10} rim={P.red} /> : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <Panel x={10} y={14} w={146} h={150} />
            <Panel x={164} y={14} w={146} h={150} rim={t >= c12.tails ? P.green : '#5A4E5E'} />
            <Txt x={83} y={40} s={10} a="middle" c={P.gold}>
              HEADS
            </Txt>
            <Txt x={237} y={40} s={10} a="middle" c={t >= c12.tails ? P.green : '#8A7E8E'}>
              TAILS
            </Txt>
            {t >= c12.forty ? <ItemBox cx={83} y={52} text="$40M" /> : null}
            {t >= c12.luck ? (
              <g>
                <Clover x={64} y={84} />
                <Txt x={76} y={92} s={7}>
                  LUCK
                </Txt>
              </g>
            ) : null}
            {t >= c12.all ? <Plate cx={83} y={116} text="KEEP ALL" s={7} /> : null}
            {t >= c12.man ? <Sprite x={194} y={110} look={BUSMAN} eye="open" mouth="smile" /> : null}
            {t >= c12.girl ? <Sprite x={237} y={110} look={GIRL} eye="open" mouth="smile" /> : null}
            {t >= c12.dev ? <Sprite x={280} y={110} flip look={DEV} eye="open" mouth="smile" /> : null}
            {t >= c12.tails ? <Plate cx={237} y={128} text="GIVE ALL" s={7} rim={P.green} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c12.kitchen} s="hover-tick" />
      <Sfx at={c12.midnight} s="hover-tick" r={0.9} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c12.half + i * 0.4} s="switch-off" v={0.35} r={1 - i * 0.04} />
      ))}
      <Sfx at={c12.oneRule} s="click-8bit" />
      <Sfx at={c12.stops} s="error-buzz" v={0.4} />
      <Sfx at={c12.really} s="jump-8bit" />
      <Sfx at={c12.coin} s="coin-collect" v={0.4} />
      <Sfx at={c12.heads} s="click-8bit" />
      <Sfx at={c12.forty} s="coin-collect" v={0.35} />
      <Sfx at={c12.tails} s="click-8bit" r={1.1} />
      <Sfx at={c12.man} s="pep-sound-3" v={0.3} />
      <Sfx at={c12.girl} s="pep-sound-3" v={0.3} r={1.1} />
      <Sfx at={c12.dev} s="pep-sound-3" v={0.3} r={1.2} />
    </>
  );
};
