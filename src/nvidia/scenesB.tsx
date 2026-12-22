import React from 'react';
import {bob, count, Emote, hop, ItemBox, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {BoardroomSet} from '../video/sets';
import {Bed, BedroomSet, Paper} from '../luck/kit';
import {Arrow, at, CalPage, CeoOffice, Chip, Desk, JACKET, OfficeFloor, Phone, StockBox, Sticky} from './kit';
import {Huang, MARCUS, NEWCEO, NV_GREEN, RECRUITER} from './people';
import {Glitch} from './scenesA';

const TEAM = [LOOKS.man, LOOKS.woman, LOOKS.stranger1, LOOKS.painter, LOOKS.couple1, LOOKS.read, LOOKS.nurse, LOOKS.boots];

/** Coat hook on a wall, with or without the leather jacket. */
const Hook: React.FC<{x: number; jacket?: boolean}> = ({x, jacket}) => (
  <g>
    <R x={x - 6} y={60} w={12} h={3} c="#7E4A34" />
    <R x={x - 1} y={63} w={2} h={4} c={P.outline} />
    {jacket ? (
      <g>
        <R x={x - 10} y={66} w={20} h={30} c={P.outline} />
        <R x={x - 9} y={67} w={18} h={28} c={JACKET} />
        <R x={x - 3} y={67} w={6} h={8} c="#0E0C10" />
        <R x={x - 4} y={67} w={1} h={10} c="#6E6874" />
        <R x={x + 3} y={67} w={1} h={10} c="#6E6874" />
      </g>
    ) : null}
  </g>
);

const Contract: React.FC<{x: number; y: number; torn?: number}> = ({x, y, torn = 0}) => (
  <g>
    <g transform={`translate(${-torn} ${torn})`}>
      <Paper x={x} y={y} w={30} h={60}>
        {[0, 1, 2].map((i) => (
          <R key={i} x={x + 6} y={y + 10 + i * 10} w={18} h={2} c={P.grey} />
        ))}
      </Paper>
    </g>
    <g transform={`translate(${torn} ${-torn})`}>
      <Paper x={x + 30} y={y} w={30} h={60}>
        {[0, 1, 2].map((i) => (
          <R key={i} x={x + 36} y={y + 10 + i * 10} w={18} h={2} c={P.grey} />
        ))}
      </Paper>
    </g>
  </g>
);

// ═════════════════════ 6 · Week one ═════════════════════
const c6 = {
  week1: at('Week one is strange'),
  jacket: at('The famous leather jacket'),
  quieter: at('Meetings get quieter'),
  first: at('Nobody wants to be the first'),
  note: at('Marcus pins a sticky note'),
  means: at('You ask what it means'),
  saying: at("It's an old Nvidia saying"),
  always: at("We're always thirty days"),
  business: at('going out of business'),
  joking: at("He's not joking"),
  y97: at('In nineteen ninety-seven, Nvidia'),
  flopped: at('first chip had flopped'),
  sega: at('deal with Sega'),
  shrunk: at('shrunk to a few dozen'),
  riva: at('They bet everything'),
  million: at('about a million units'),
  saved: at('That chip saved'),
  again: at('So Marcus says it again'),
};

export const WeekOneScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const left = t < c6.shrunk ? 8 : Math.max(3, 8 - Math.floor((t - c6.shrunk) / 0.5));
  return (
    <>
      <Stage vb={t >= c6.again ? [180, 70, 160, 90] : t >= c6.saying && t < c6.always ? [160, 60, 160, 90] : [0, 0, 320, 180]}>
        {t < c6.jacket ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={50} text="WEEK 1" s={12} />
            <Sprite x={160} y={140 + bob(t)} look={LOOKS.you} eye="open" mouth="flat" />
          </>
        ) : t < c6.quieter ? (
          <>
            <OfficeFloor t={t} />
            <Hook x={250} jacket />
            <Sprite x={40 + Math.floor((t - c6.jacket) * 40)} y={150 - (step % 2)} look={LOOKS.man} eye="open" mouth="flat" />
            <Sprite x={300 - Math.floor((t - c6.jacket) * 40)} y={150 - ((step + 1) % 2)} flip look={LOOKS.woman} eye="open" mouth="flat" />
          </>
        ) : t < c6.note ? (
          <>
            <BoardroomSet t={t} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <Sprite x={90 + i * 70} y={140} flip={t >= c6.first ? (step + i) % 4 < 2 : i === 2} look={TEAM[i]} eye="open" mouth="flat" />
                {step % 6 < 4 ? <Emote x={94 + i * 70} y={94} ch={t >= c6.first ? '?' : '...'} /> : null}
              </g>
            ))}
            <R x={50} y={124} w={220} h={6} c="#9B4A32" />
          </>
        ) : t < c6.means ? (
          <>
            <UIBack t={t} />
            <R x={90} y={30} w={140} h={100} c={P.outline} />
            <R x={94} y={34} w={132} h={88} c={P.sky} />
            <R x={150} y={130} w={20} h={14} c={P.outline} />
            {t >= c6.note + 0.6 ? <Sticky cx={210} cy={rise6(t, c6.note + 0.6)} k={2} /> : null}
          </>
        ) : t < c6.joking ? (
          <>
            <OfficeFloor t={t} />
            <Desk x={70} y={150} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="flat" />
            {t < c6.saying ? <Emote x={64} y={104} ch="?" /> : null}
            <Desk x={220} y={150} note />
            <Sprite x={270} y={150 + hop(t, c6.business, 3)} flip look={MARCUS} eye={t >= c6.business ? 'wide' : 'open'} mouth="flat" arm={t >= c6.business ? 'up' : 'down'} />
            {t >= c6.saying ? <Speech cx={236} y={86} text={t < c6.always ? 'OLD SAYING.' : '30 DAYS FROM BROKE.'} tx={262} s={6} /> : null}
          </>
        ) : t < c6.flopped ? (
          <>
            <OfficeFloor t={t} />
            {t >= c6.y97 ? <Plate cx={160} y={100} text="1997" s={14} /> : null}
            {t >= c6.y97
              ? TEAM.map((look, i) => <Sprite key={i} x={30 + i * 36} y={150 + hop(t, c6.y97 + 0.8 + i * 0.25, 2)} look={look} eye="open" mouth="smile" />)
              : null}
            {t < c6.y97 + 0.6 && t >= c6.y97 ? <Glitch t={t} /> : null}
            {t < c6.y97 ? <Sprite x={160} y={150} flip look={MARCUS} eye="sleepy" mouth="flat" /> : null}
          </>
        ) : t < c6.sega ? (
          <>
            <UIBack t={t} />
            <Chip cx={160} cy={80} k={2} c="#8A8494" />
            {Array.from({length: 12}).map((_, i) => (
              <g key={i}>
                <R x={124 + i * 6} y={44 + i * 6} w={8} h={6} c={P.red} />
                <R x={190 - i * 6} y={44 + i * 6} w={8} h={6} c={P.red} />
              </g>
            ))}
            <Plate cx={160} y={140} text="FLOP" s={10} rim={P.red} />
          </>
        ) : t < c6.shrunk ? (
          <>
            <UIBack t={t} />
            <Contract x={130} y={40} torn={Math.min(12, Math.floor((t - c6.sega) * 10))} />
            <Plate cx={160} y={130} text="DEAL OFF" s={10} rim={P.red} />
          </>
        ) : t < c6.riva ? (
          <>
            <OfficeFloor t={t} lights={3} />
            {TEAM.slice(0, left).map((look, i) => (
              <Sprite key={i} x={40 + i * 34} y={150} look={look} eye="sleepy" mouth="frown" />
            ))}
          </>
        ) : t < c6.million ? (
          <>
            <UIBack t={t} />
            <Chip cx={160} cy={80} k={3} c={P.gold} glow={step % 4 < 2} />
            <Plate cx={160} y={140} text="RIVA 128" s={10} />
          </>
        ) : t < c6.saved ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 66) scale(2)">
              <ItemBox cx={0} y={0} text={Math.round(count(t, c6.million, c6.million + 1.5, 0, 1000000)).toLocaleString('en-US')} icon="none" />
            </g>
            <Plate cx={160} y={120} text="SOLD" s={8} />
          </>
        ) : (
          <>
            <OfficeFloor t={t} />
            {t < c6.again
              ? TEAM.slice(0, 3).map((look, i) => <Sprite key={i} x={100 + i * 60} y={150 + hop(t, c6.saved + i * 0.2, 3)} look={look} eye="wide" mouth="smile" arm="up" />)
              : null}
            {t < c6.again ? <Sparkles cx={160} cy={110} t={t} r={80} /> : null}
            <Desk x={220} y={150} note />
            <Sprite x={270} y={150 + hop(t, c6.again + 1.3, 2)} flip look={MARCUS} eye="open" mouth="smile" arm={t >= c6.again + 1.3 ? 'out' : 'down'} />
            {t >= c6.again + 1.3 ? <Sticky cx={258} cy={100} k={1} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c6.week1} s="click-8bit" />
      <Sfx at={c6.jacket} s="click-8bit" />
      <Sfx at={c6.first} s="pep-sound-3" v={0.4} />
      <Sfx at={c6.note + 0.6} s="card-place-1" />
      <Sfx at={c6.means} s="pep-sound-3" v={0.35} />
      <Sfx at={c6.saying} s="click-8bit" />
      <Sfx at={c6.always} s="click-8bit" r={0.9} />
      <Sfx at={c6.business} s="jump-8bit" v={0.3} />
      <Sfx at={c6.y97} s="phase-jump-2" v={0.35} />
      <Sfx at={c6.flopped} s="error-buzz" />
      <Sfx at={c6.sega} s="card-slide-2" v={0.3} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c6.shrunk + i * 0.5} s="click-8bit" v={0.35} r={1 - i * 0.06} />
      ))}
      <Sfx at={c6.riva} s="high-up" v={0.3} />
      <Ticks t0={c6.million} t1={c6.million + 1.4} n={10} />
      <Sfx at={c6.million + 1.5} s="coin-collect" />
      <Sfx at={c6.saved} s="confirmation-002" v={0.45} />
      <Sfx at={c6.again + 1.3} s="jump-8bit" />
    </>
  );
};

const rise6 = (t: number, from: number) => Math.max(80, 180 - Math.floor((t - from) * 300));

// ═════════════════════ 7 · Week two: the new CEO and the big bet ═════════════════════
const c7 = {
  week2: at('Week two, the board names'),
  outsider: at('An outsider'),
  careful: at('A careful, quiet operator'),
  suits: at('Sharp suits'),
  noJacket: at('No jacket'),
  love: at("The market doesn't love it"),
  analyst: at('Every analyst asks'),
  corners: at('see around corners'),
  trick: at('that was his trick'),
  y2006: at('In two thousand six'),
  math: at('ordinary math'),
  nobody: at('almost nobody cared'),
  hobby: at('expensive hobby'),
  y2012: at('in two thousand twelve'),
  alexnet: at('called AlexNet'),
  crushed: at('It crushed the competition'),
  world: at('the whole world wanted'),
  six: at('That bet took six years'),
  five: at('In October twenty twenty-five'),
  gone: at('Now the founder is gone'),
  nextBet: at('nobody is sure who makes'),
};

export const WeekTwoScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const cuda = 'CUDA'.slice(0, Math.max(0, Math.floor((t - c7.y2006 - 0.6) / 0.25)));
  const trillion = Math.round(count(t, c7.five + 1.5, c7.five + 3.5, 0, 5)) ;
  const ceoX = t < c7.careful ? 250 : Math.max(196, 250 - Math.floor((t - c7.careful) * 16));
  const vb: [number, number, number, number] =
    t >= c7.outsider && t < c7.careful
      ? [180, 70, 160, 90]
      : t >= c7.suits && t < c7.noJacket
        ? [ceoX - 40, 106, 80, 45]
        : t >= c7.trick && t < c7.y2006
          ? [80, 70, 160, 90]
          : [0, 0, 320, 180];
  return (
    <>
      <Stage vb={vb}>
        {t < c7.suits ? (
          <>
            <CeoOffice t={t} jacket />
            <Sprite x={t < c7.careful ? Math.max(250, 340 - Math.floor((t - c7.week2) * 80)) : ceoX} y={150 - (t >= c7.careful ? stepOf(t) % 2 : 0)} flip look={NEWCEO} eye="open" mouth="flat" arm={t >= c7.careful ? 'out' : 'down'} />
            {t < c7.outsider ? <Plate cx={160} y={8} text="WEEK 2" s={10} /> : null}
            {t >= c7.outsider && t < c7.careful ? <Plate cx={260} y={80} text="NEW CEO" s={8} /> : null}
          </>
        ) : t < c7.noJacket ? (
          <>
            <CeoOffice t={t} jacket />
            <Sprite x={ceoX} y={150} flip look={NEWCEO} eye="open" mouth="flat" />
          </>
        ) : t < c7.love ? (
          <>
            <OfficeFloor t={t} />
            <Hook x={250} />
            <Plate cx={250} y={110} text="NO JACKET" s={8} rim={P.red} />
          </>
        ) : t < c7.analyst ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 66) scale(2)">
              <StockBox cx={0} y={0} text="NVDA" />
            </g>
          </>
        ) : t < c7.corners ? (
          <>
            <UIBack t={t} />
            {[LOOKS.sales, LOOKS.exec, LOOKS.read].map((look, i) => (
              <g key={i}>
                <Sprite x={90 + i * 70} y={140 + hop(t, c7.analyst + i * 0.25, 2)} look={look} eye="open" mouth="flat" />
                <Emote x={94 + i * 70} y={94} ch="?" />
              </g>
            ))}
          </>
        ) : t < c7.trick ? (
          <>
            <OfficeFloor t={t} />
            <R x={190} y={-20} w={150} h={210} c={'#2B2540'} />
            <R x={188} y={-20} w={4} h={210} c={P.outline} />
            <Emote x={180 + Math.min(8, Math.floor((t - c7.corners) * 6))} y={110} ch="?" />
          </>
        ) : t < c7.y2006 ? (
          <>
            <UIBack t={t} c="#2A2238" />
            <Huang x={160} y={150} eye="open" mouth="smile" arm="up" />
            <Sparkles cx={160} cy={120} t={t} r={30} />
            <Plate cx={160} y={40} text="THE FOUNDER" s={8} />
          </>
        ) : t < c7.math ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c={P.night} />
            <R x={0} y={150} w={320} h={30} c="#7E4A34" />
            <R x={150} y={30} w={150} h={90} c={P.outline} />
            <R x={154} y={34} w={142} h={82} c="#141018" />
            <Txt x={166} y={84} s={16} c={NV_GREEN}>
              {cuda + (step % 4 < 2 ? '_' : '')}
            </Txt>
            <Huang x={90} y={150} eye="open" mouth="smile" arm="out" />
            <Plate cx={90} y={20} text="2006" s={10} />
          </>
        ) : t < c7.nobody ? (
          <>
            <UIBack t={t} />
            <R x={30} y={70} w={70} h={30} c={P.outline} />
            <R x={32} y={72} w={66} h={26} c="#2E5A2A" />
            <R x={40} y={78} w={20} h={14} c="#141018" />
            <R x={70} y={80} w={20} h={10} c={P.gold} />
            {Array.from({length: 7}).map((_, i) => (
              <Txt key={i} x={110 + ((i * 30 + step * 4) % 200)} y={82 + (i % 3) * 8} s={7} c={NV_GREEN}>
                {i % 2 ? '1+1' : '2x3'}
              </Txt>
            ))}
          </>
        ) : t < c7.hobby ? (
          <>
            <BoardroomSet t={t} />
            {Array.from({length: 12}).map((_, i) => (
              <R key={i} x={40 + (i % 6) * 42} y={110 + Math.floor(i / 6) * 24} w={20} h={14} c="#5A4A6A" />
            ))}
            {step % 6 < 4 ? <Emote x={160} y={80} ch="..." /> : null}
          </>
        ) : t < c7.y2012 ? (
          <>
            <UIBack t={t} />
            <R x={110} y={60} w={100} h={50} c={P.outline} />
            <R x={112} y={62} w={96} h={46} c={P.white} />
            <R x={100} y={80} w={12} h={10} c={P.white} />
            <Txt x={160} y={92} s={12} a="middle" c={P.redDark}>
              $$$
            </Txt>
          </>
        ) : t < c7.crushed ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={16} text="2012" s={10} />
            {[0, 1].map((i) => (
              <g key={i}>
                <R x={40 + i * 80} y={110} w={70} h={30} c={P.outline} />
                <R x={42 + i * 80} y={112} w={66} h={26} c="#2E5A2A" />
                <R x={48 + i * 80} y={118} w={20} h={14} c="#141018" />
              </g>
            ))}
            {t >= c7.alexnet ? (
              <g>
                {Array.from({length: Math.min(64, Math.floor((t - c7.alexnet) * 30))}).map((_, i) => (
                  <R key={i} x={210 + (i % 8) * 8} y={50 + Math.floor(i / 8) * 8} w={8} h={8} c={['#C9752E', '#E3B07A', '#7E4A34', '#F4EBD9'][(i * 7 + Math.floor(i / 8)) % 4]} />
                ))}
                <Plate cx={242} y={124} text="ALEXNET" s={7} rim={P.green} />
              </g>
            ) : null}
          </>
        ) : t < c7.world ? (
          <>
            <UIBack t={t} />
            {['ALEXNET', 'TEAM B', 'TEAM C', 'TEAM D'].map((n, i) => (
              <g key={i}>
                <R x={70} y={30 + i * 30} w={180} h={24} c={i === 0 ? P.green : '#54405A'} />
                <Txt x={80} y={46 + i * 30} s={8} c={i === 0 ? P.outline : P.grey}>
                  {`#${i + 1} ${n}`}
                </Txt>
              </g>
            ))}
            <Sparkles cx={160} cy={42} t={t} r={90} />
          </>
        ) : t < c7.six ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c="#1E3A5A" />
            {[
              [30, 40, 70, 40],
              [60, 90, 40, 60],
              [130, 40, 50, 40],
              [140, 90, 40, 60],
              [200, 40, 90, 60],
              [250, 120, 40, 30],
            ].map(([x, y, w, h], i) => (
              <R key={i} x={x} y={y} w={w} h={h} c="#5E8C3A" />
            ))}
            {Array.from({length: Math.min(24, Math.floor((t - c7.world) * 8))}).map((_, i) => (
              <R key={i} x={[40, 80, 70, 150, 160, 220, 260, 240, 270, 150, 60, 90][i % 12] + (i >= 12 ? 8 : 0)} y={[50, 60, 100, 50, 110, 50, 70, 90, 130, 70, 120, 50][i % 12] + (i >= 12 ? 6 : 0)} w={5} h={5} c={(step + i) % 4 ? NV_GREEN : P.gold} />
            ))}
          </>
        ) : t < c7.five ? (
          <>
            <UIBack t={t} />
            <CalPage cx={160} y={30} top="YEAR" big={`${Math.round(count(t, c7.six, c7.six + 2.2, 2006, 2012))}`} k={2} />
          </>
        ) : t < c7.gone ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={20} text="FIRST EVER" s={8} />
            <g transform="translate(160 56) scale(2)">
              <ItemBox cx={0} y={0} text={`$${trillion} TRILLION`} />
            </g>
            <Huang x={160} y={150 + hop(t, c7.five + 3.6, 3)} eye="open" mouth="smile" arm="up" />
            {t >= c7.five + 3.6 ? <Sparkles cx={160} cy={90} t={t} r={90} /> : null}
          </>
        ) : (
          <>
            <CeoOffice t={t} jacket dark={1} />
            {t >= c7.nextBet ? <Emote x={156} y={88 + bob(t)} ch="?" /> : null}
            {t >= c7.nextBet ? <CalPage cx={270} y={60} top="NEXT" big="?" /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c7.week2} s="click-8bit" v={0.3} />
      <Sfx at={c7.week2 + 0.3} s="door-open-1" v={0.25} />
      <Sfx at={c7.outsider} s="click-8bit" />
      <Sfx at={c7.suits} s="click-8bit" />
      <Sfx at={c7.noJacket} s="click-8bit" r={0.9} />
      <Sfx at={c7.love} s="phaser-down-1" v={0.35} />
      <Sfx at={c7.analyst} s="pep-sound-3" v={0.25} />
      <Sfx at={c7.trick} s="high-up" v={0.3} />
      <Sfx at={c7.y2006} s="click-8bit" />
      <Ticks t0={c7.y2006 + 0.6} t1={c7.y2006 + 1.35} n={4} />
      <Sfx at={c7.math} s="phase-jump-2" v={0.3} />
      <Sfx at={c7.hobby} s="error-buzz" v={0.3} />
      <Sfx at={c7.y2012} s="click-8bit" />
      <Sfx at={c7.crushed} s="confirmation-001" v={0.45} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c7.world + i * 0.5} s="switch-on" v={0.35} r={1 + i * 0.06} />
      ))}
      <Sfx at={c7.six} s="book-flip-3" />
      <Ticks t0={c7.five + 1.5} t1={c7.five + 3.5} n={5} />
      <Sfx at={c7.five + 3.6} s="coin-collect" />
      <Sfx at={c7.gone} s="click-8bit" />
      <Sfx at={c7.nextBet} s="pep-sound-3" v={0.4} />
    </>
  );
};

// ═════════════════════ 8 · Week three: cracks and the offer ═════════════════════
const c8 = {
  w3: at('Week three, the cracks show'),
  cloud: at('A big cloud customer'),
  rival: at('A rival chipmaker'),
  recruiters: at('calls from recruiters'),
  pickup: at('Some of them pick up'),
  call: at('Then you get a call too'),
  corvane: at('a startup called Corvane'),
  fast: at('Fast, loud'),
  wantYou: at('They want you'),
  team: at('want your whole team'),
  three: at('Three times your salary'),
  bonus: at('A signing bonus'),
  condition: at('One condition'),
  friday: at('You all leave by Friday'),
  four: at("That's four days away"),
  unfinished: at("Kestrel isn't finished"),
  slips: at('the chip slips'),
  customers: at('Customers will notice'),
  stock: at('The stock will notice'),
  fail: at('first big launch will fail'),
  story: at('the story everyone tells'),
  survive: at("Nvidia couldn't survive"),
  home: at('You take the offer home'),
  twice: at('You read it twice'),
  math: at('You do the math'),
  again: at('Then you do it again'),
};

export const WeekThreeScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const prog = t < c8.slips ? 0.6 : Math.max(0.15, 0.6 - Math.floor((t - c8.slips) / 0.3) * 0.1);
  const mathVal = t < c8.again ? count(t, c8.math, c8.math + 1.2, 0, 3) : count(t, c8.again, c8.again + 1.2, 0, 3);
  return (
    <>
      <Stage vb={t >= c8.survive && t < c8.home ? [80, 40, 160, 90] : t >= c8.call && t < c8.fast ? [80, 45, 160, 90] : t >= c8.fast && t < c8.wantYou ? [10, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c8.cloud ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={70} text="WEEK 3" s={14} />
            {t >= c8.w3 + 0.8
              ? [0, 1, 2, 3, 4].map((i) => <R key={i} x={150 + i * 4} y={68 + i * 6} w={3} h={6} c={P.outline} />)
              : null}
          </>
        ) : t < c8.rival ? (
          <>
            <UIBack t={t} c="#1E3A5A" />
            <R x={120} y={70} w={80} h={90} c={P.outline} />
            <R x={122} y={72} w={76} h={88} c="#8A8494" />
            {[0, 1, 2].map((i) => (
              <R key={i} x={100 + i * 40} y={40 - (i % 2) * 10} w={50} h={36} c={P.white} />
            ))}
            <Plate cx={160} y={120} text="REVIEWING..." s={6} rim={P.red} />
          </>
        ) : t < c8.recruiters ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <R x={200} y={40} w={60} h={140} c={P.outline} />
            <R x={202} y={42} w={56} h={138} c={P.redDark} />
            <Chip cx={110} cy={90} k={2} c={P.red} glow={step % 4 < 2} />
            <Plate cx={110} y={140} text="NEW CHIP" s={8} rim={P.red} />
          </>
        ) : t < c8.call ? (
          <>
            <OfficeFloor t={t} />
            {[0, 1, 2, 3].map((i) => {
              const leaving = t >= c8.pickup && i % 2 === 0;
              return (
                <g key={i}>
                  <Desk x={10 + i * 78} y={150} />
                  <Sprite x={leaving ? 20 + i * 78 + Math.floor((t - c8.pickup) * 60) : 20 + i * 78} y={150} flip={false} look={TEAM[i]} eye="open" mouth="flat" arm={leaving ? 'phone' : 'out'} />
                  {!leaving && (step + i) % 4 < 2 ? <Emote x={50 + i * 78} y={96} ch="!" /> : null}
                </g>
              );
            })}
          </>
        ) : t < c8.fast ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 90) scale(2)">
              <Phone t={t} cx={0} cy={0} caller={t >= c8.corvane ? 'C' : undefined} shake />
            </g>
            {t >= c8.corvane ? <Plate cx={160} y={52} text="CORVANE" s={8} rim={P.red} /> : null}
          </>
        ) : t < c8.three ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <R x={30} y={30} w={30} h={30} c={P.red} />
            <Txt x={45} y={52} s={16} a="middle">
              C
            </Txt>
            <Sprite x={90} y={150} look={RECRUITER} eye="sleepy" mouth="smile" arm="out" />
            {t < c8.wantYou ? <Sparkles cx={90} cy={120} t={t} r={20} /> : null}
            {t >= c8.wantYou
              ? (t < c8.team ? [0] : [0, 1, 2, 3]).map((i) => (
                  <g key={i}>
                    <Sprite x={170 + i * 40} y={150} flip look={i === 0 ? LOOKS.you : TEAM[i]} eye="wide" mouth="open" />
                    <Arrow x={167 + i * 40} y={104} c={P.red} />
                  </g>
                ))
              : null}
          </>
        ) : t < c8.bonus ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 60) scale(2)">
              <ItemBox cx={0} y={0} text={`x${Math.round(count(t, c8.three, c8.three + 0.8, 1, 3))} PAY`} />
            </g>
          </>
        ) : t < c8.condition ? (
          <>
            <UIBack t={t} />
            <R x={60} y={100} w={60} h={50} c="#C77D52" />
            <R x={56} y={80} w={68} h={22} c={P.redDark} />
            <R x={82} y={124} w={14} h={26} c="#7E4A34" />
            {Array.from({length: Math.min(30, Math.floor((t - c8.bonus) * 20))}).map((_, i) => (
              <R key={i} x={170 + (i % 6) * 14} y={146 - Math.floor(i / 6) * 16} w={12} h={6} c={i % 2 ? P.gold : P.goldDark} />
            ))}
            <Plate cx={160} y={20} text="BONUS" s={8} />
          </>
        ) : t < c8.friday ? (
          <>
            <UIBack t={t} />
            <Paper x={110} y={30} w={100} h={120}>
              <R x={124} y={70} w={72} h={4} c={P.red} />
            </Paper>
            <Plate cx={160} y={110} text="1 CONDITION" s={7} rim={P.red} />
          </>
        ) : t < c8.unfinished ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={50} text="FRI 5:00 PM" s={10} rim={P.red} />
            {t >= c8.four ? <Plate cx={160} y={100} text="4 DAYS" s={12} rim={P.red} /> : null}
          </>
        ) : t < c8.customers ? (
          <>
            <UIBack t={t} />
            <Chip cx={160} cy={70} k={2} progress={prog} />
            <Plate cx={160} y={8} text="KESTREL" s={8} />
            {t >= c8.slips ? <Plate cx={160} y={140} text="+1 YEAR" s={10} rim={P.red} /> : null}
          </>
        ) : t < c8.stock ? (
          <>
            <OfficeFloor t={t} />
            <Sprite x={160} y={150 + hop(t, c8.customers, 2)} look={LOOKS.exec} eye="sleepy" mouth="frown" />
            <Emote x={164} y={104} ch="!" />
          </>
        ) : t < c8.fail ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 66) scale(2)">
              <StockBox cx={0} y={0} text="NVDA" />
            </g>
          </>
        ) : t < c8.story ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c={P.night} />
            <R x={60} y={130} w={200} h={20} c="#7E4A34" />
            <R x={150} y={Math.max(60, 130 - Math.floor((t - c8.fail) * 120))} w={4} h={8} c={P.gold} />
            {t >= c8.fail + 0.7
              ? [0, 1, 2, 3, 4].map((i) => <R key={i} x={140 + i * 6} y={64 + ((step + i) % 5) * 6 + Math.floor((t - c8.fail - 0.7) * 20)} w={2} h={2} c={P.grey} />)
              : null}
            <Plate cx={160} y={20} text="LAUNCH" s={8} />
          </>
        ) : t < c8.home ? (
          <>
            <UIBack t={t} />
            <Paper x={70} y={20} w={180} h={140}>
              <Txt x={160} y={44} s={6} a="middle" c={P.outline}>
                THE DAILY CHIP
              </Txt>
              <R x={80} y={50} w={160} h={2} c={P.outline} />
              <Txt x={160} y={76} s={10} a="middle" c={P.redDark}>
                ONLY ONE
              </Txt>
              <Txt x={160} y={94} s={10} a="middle" c={P.redDark}>
                MAN?
              </Txt>
              {[0, 1, 2].map((i) => (
                <R key={i} x={84} y={110 + i * 10} w={150} h={3} c={P.grey} />
              ))}
            </Paper>
          </>
        ) : t < c8.math ? (
          <>
            <BedroomSet t={t} />
            <Bed x={60} y={118} who={LOOKS.you} eyes={t >= c8.twice ? 'wide' : 'open'} />
            <R x={80 + (t >= c8.twice && step % 4 < 2 ? 1 : 0)} y={100} w={14} h={18} c={P.white} />
          </>
        ) : (
          <>
            <UIBack t={t} />
            <R x={110} y={30} w={100} h={130} c={P.outline} />
            <R x={114} y={34} w={92} h={30} c="#9AB89A" />
            <Txt x={200} y={56} s={10} a="end" c={P.outline}>
              {`x${mathVal.toFixed(1)}`}
            </Txt>
            {Array.from({length: 12}).map((_, i) => (
              <R key={i} x={118 + (i % 4) * 22} y={72 + Math.floor(i / 4) * 28} w={18} h={22} c={(step + i) % 7 === 0 ? P.gold : '#54405A'} />
            ))}
          </>
        )}
      </Stage>
      <Sfx at={c8.w3} s="click-8bit" />
      <Sfx at={c8.w3 + 0.8} s="glitch-004" v={0.45} />
      <Sfx at={c8.cloud} s="notification-pop" />
      <Sfx at={c8.rival} s="phaser-down-1" v={0.4} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c8.recruiters + i * 0.35} s="notification-pop" v={0.35} r={1 + i * 0.1} />
      ))}
      <Sfx at={c8.pickup} s="click-8bit" />
      <Sfx at={c8.call} s="notification-pop" />
      <Sfx at={c8.corvane} s="pep-sound-3" />
      <Sfx at={c8.fast} s="high-up" v={0.3} />
      <Sfx at={c8.wantYou} s="click-8bit" />
      <Sfx at={c8.team} s="click-8bit" r={1.1} />
      <Ticks t0={c8.three} t1={c8.three + 0.8} n={4} />
      <Sfx at={c8.three + 0.9} s="coin-collect" />
      <Sfx at={c8.bonus} s="handle-coins-2" v={0.45} />
      <Sfx at={c8.condition} s="card-place-1" />
      <Sfx at={c8.friday} s="hover-tick" />
      <Sfx at={c8.four} s="click-8bit" />
      <Sfx at={c8.unfinished} s="click-8bit" />
      <Sfx at={c8.slips} s="phaser-down-2" v={0.4} />
      <Sfx at={c8.customers} s="click-8bit" />
      <Sfx at={c8.stock} s="click-8bit" r={0.9} />
      <Sfx at={c8.fail} s="error-buzz" v={0.4} />
      <Sfx at={c8.story} s="metal-latch" v={0.35} />
      <Sfx at={c8.survive} s="click-8bit" />
      <Sfx at={c8.home} s="click-8bit" />
      <Ticks t0={c8.math} t1={c8.math + 1.2} n={6} />
      <Ticks t0={c8.again} t1={c8.again + 1.2} n={6} />
    </>
  );
};
