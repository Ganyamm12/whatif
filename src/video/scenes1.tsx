import React from 'react';
import {
  at,
  bob,
  cam,
  Coin,
  count,
  Emote,
  endOf,
  hop,
  ItemBox,
  Lids,
  LOOKS,
  millions,
  money,
  P,
  Plate,
  R,
  rise,
  Sfx,
  Sparkles,
  Speech,
  Sprite,
  Stage,
  stepOf,
  Tether,
  Ticks,
  Txt,
  UIBack,
  useT,
} from './engine';
import {Bench, CafeCounter, CafeSet, MallSet, StreetSet} from './sets';

// ═════════════════════════ 1 · Café ═════════════════════════
const c1 = {
  turns: at('turns'),
  float: at('Floating'),
  tag: at('price tag'),
  num: at('is a number'),
  four: at('Four'),
  two: at('two hundred'),
  dollars: at('dollars'),
  numEnd: endOf('dollars'),
  blink: at('blink'),
  still: at("It's still"),
  barista: at('barista'),
  eight: at('Eight'),
  eightEnd: endOf('Eight hundred and six'),
  woman: at('woman'),
  minus: at('Minus'),
  minusEnd: endOf('Minus nineteen thousand'),
  red: at('red'),
  window: at('window'),
  phone: at('tapping'),
  falling: at('falling'),
  nine: at('Nine'),
  six: at('Six hundred'),
  twoH: at('Two hundred', 30),
  gone: at('Gone'),
};

export const Cafe: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const outside = t >= c1.window;
  const vb = cam(t, [
    [0, [0, 0, 320, 180]],
    [c1.turns - 0.1, [50, 70, 160, 90]],
    [c1.float, [50, 56, 160, 90]],
    [c1.four, [90, 50, 80, 45]],
    [c1.blink, [50, 56, 160, 90]],
    [c1.barista, [160, 26, 160, 90]],
    [c1.woman, [0, 56, 160, 90]],
    [c1.window, [0, 0, 320, 180]],
    [c1.falling, [98, 76, 120, 68]],
  ]);
  const turned = t >= c1.turns + 0.25;
  const manBoxY = rise(t, c1.float, 100, 64, 0.8) + bob(t);
  const manText = t >= c1.four ? money(c1.four <= t && t < c1.two ? 4000 : count(t, c1.two, c1.numEnd - 0.1, 4000, 4212)) : t >= c1.num ? (step % 4 < 2 ? '???' : '??_') : '';
  const baristaBoxY = rise(t, c1.barista, 70, 48, 0.5) + bob(t, 2);
  const womanBoxY = rise(t, c1.woman, 100, 68, 0.5) + bob(t, 4);
  const womanVal = count(t, c1.minus, c1.minusEnd, 0, -19000);
  const redFlash = t >= c1.red && t < c1.red + 0.6 && step % 2 === 0;
  // Bench guy outside
  const guyVal = t < c1.falling ? 1400 : t < c1.nine ? count(t, c1.falling, c1.nine, 1400, 1100) : t < c1.six ? 900 : t < c1.twoH ? 600 : t < c1.gone ? 200 : 0;
  const shatter = t >= c1.gone + 0.3;
  return (
    <>
      <Stage vb={vb}>
        {!outside ? (
          <>
            <CafeSet t={t} />
            <Sprite x={282} y={106} flip look={LOOKS.barista} eye="open" mouth="smile" arm={step % 6 < 3 ? 'out' : 'down'} />
            <CafeCounter />
            <Sprite x={36} y={150} look={LOOKS.woman} eye="open" mouth={t >= c1.minus ? 'flat' : 'smile'} />
            {t < c1.window ? (
              <g>
                <R x={22 + ((step * 2) % 42)} y={52} w={4} h={18} c={P.outline} o={0.45} />
                <R x={21 + ((step * 2) % 42)} y={46} w={6} h={6} c={P.outline} o={0.45} />
                <R x={44} y={20} w={2} h={50} c={P.outline} />
                <R x={20} y={44} w={50} h={2} c={P.outline} />
              </g>
            ) : null}
            <Sprite x={70} y={150} look={LOOKS.you} eye={t > c1.blink + 0.75 ? 'wide' : 'sleepy'} mouth={t > c1.blink + 0.75 ? 'open' : 'flat'} squash={t < c1.turns && step % 10 < 5 ? 1 : 0} />
            {t < c1.turns
              ? [0, 1].map((i) => {
                  const z = (step + i * 5) % 10;
                  return (
                    <Txt key={i} x={74 + z} y={112 - z * 2} s={6}>
                      z
                    </Txt>
                  );
                })
              : null}
            <Sprite x={130} y={148 + hop(t, c1.turns, 2)} flip={turned} look={LOOKS.man} eye="open" mouth={turned ? 'smile' : 'flat'} />
            {t >= c1.float ? (
              <g transform={`translate(0 ${hop(t, c1.still)})`}>
                <Tether x={130} y1={manBoxY + 16} y2={114} t={t} from={c1.tag} />
                <ItemBox cx={130} y={manBoxY} text={manText} />
                {t >= c1.dollars && t < c1.blink ? <Sparkles cx={130} cy={manBoxY + 8} t={t} r={36} /> : null}
              </g>
            ) : null}
            {t >= c1.barista ? <ItemBox cx={282} y={baristaBoxY} text={t >= c1.eight ? money(count(t, c1.eight, c1.eightEnd, 0, 806)) : '???'} /> : null}
            {t >= c1.woman && !redFlash ? <ItemBox cx={40} y={womanBoxY} text={t >= c1.minus ? money(womanVal) : '???'} neg={t >= c1.minus} /> : null}
          </>
        ) : (
          <>
            <StreetSet t={t} />
            <Bench x={140} y={150} />
            <Sprite x={156} y={146} look={LOOKS.benchGuy} arm="phone" eye={t >= c1.gone ? 'wide' : 'open'} mouth={t >= c1.gone ? 'open' : 'smile'} />
            {!shatter ? (
              <ItemBox cx={158} y={88 + bob(t)} text={money(guyVal)} neg={guyVal === 0} shake={t >= c1.falling ? (step % 2 ? 1 : 0) : 0} />
            ) : (
              Array.from({length: 10}).map((_, i) => {
                const d = (t - c1.gone - 0.3) * 10;
                return <R key={i} x={140 + i * 4 + (i - 5) * d} y={94 + d * d * 0.6 + (i % 3) * 3} w={2} h={2} c={i % 2 ? P.gold : P.red} />;
              })
            )}
            {/* café window frame we are looking through */}
            <R x={-20} y={-20} w={360} h={22} c={P.wainscot} />
            <R x={-20} y={170} w={360} h={30} c={P.wainscot} />
            <R x={-20} y={-20} w={26} h={220} c={P.wainscot} />
            <R x={314} y={-20} w={26} h={220} c={P.wainscot} />
            <R x={159} y={-20} w={3} h={220} c={P.wainscot} o={t >= c1.falling ? 0 : 1} />
          </>
        )}
      </Stage>
      <Lids t={t} at={c1.blink} />
      <Sfx at={0.2} s="click-8bit" v={0.3} />
      <Sfx at={c1.turns - 0.1} s="click-8bit" />
      <Sfx at={c1.turns} s="jump-8bit" />
      <Sfx at={c1.float} s="high-up" v={0.3} />
      <Sfx at={c1.tag} s="phase-jump-2" v={0.35} />
      <Sfx at={c1.num} s="pep-sound-3" />
      <Sfx at={c1.four} s="click-8bit" v={0.6} />
      <Ticks t0={c1.two} t1={c1.numEnd - 0.2} n={10} />
      <Sfx at={c1.dollars} s="coin-collect" />
      <Sfx at={c1.blink} s="glitch-004" v={0.6} />
      <Sfx at={c1.blink + 0.45} s="glitch-004" v={0.6} />
      <Sfx at={c1.still} s="jump-8bit" r={1.2} />
      <Sfx at={c1.barista} s="click-8bit" />
      <Ticks t0={c1.eight} t1={c1.eightEnd} n={6} />
      <Sfx at={c1.eightEnd} s="coin-collect" />
      <Sfx at={c1.woman} s="click-8bit" />
      <Ticks t0={c1.minus} t1={c1.minusEnd} n={6} />
      <Sfx at={c1.minusEnd - 0.2} s="error-buzz" />
      <Sfx at={c1.red} s="glitch-004" v={0.6} />
      <Sfx at={c1.window} s="click-8bit" />
      <Sfx at={c1.phone} s="click-8bit" v={0.25} r={1.4} />
      <Sfx at={c1.falling} s="phaser-down-1" v={0.4} />
      <Sfx at={c1.nine} s="click-8bit" />
      <Sfx at={c1.six} s="click-8bit" r={0.9} />
      <Sfx at={c1.twoH} s="click-8bit" r={0.8} />
      <Sfx at={c1.gone} s="phaser-down-2" v={0.5} />
      <Sfx at={c1.gone + 0.3} s="explosion-crunch-000" v={0.25} r={1.4} />
    </>
  );
};

// ═════════════════════════ 2 · Theo ═════════════════════════
const c2 = {
  start: at('Your best friend'),
  theo: at('Theo nudges'),
  nudges: at('nudges'),
  spot: at('Spot'),
  good: at('good for it'),
  above: at('Above his head, glowing'),
  minus: at('minus thirty-eight'),
  dollars: at('dollars', 42),
  end: endOf('thirty-eight thousand dollars'),
};

export const Theo: React.FC = () => {
  const t = useT();
  const enter = rise(t, c2.theo - 0.4, 180, 100, 0.4);
  const close = t >= c2.above;
  const boxY = rise(t, c2.above, 110, 88, 0.5) + bob(t);
  const shove = t >= c2.nudges && t < c2.nudges + 0.3 ? -2 : 0;
  return (
    <>
      <Stage vb={close ? [52, 76, 96, 54] : [20, 56, 160, 90]}>
        <CafeSet t={t} />
        <Sprite x={36} y={150} look={LOOKS.woman} eye="open" />
        <Sprite x={130} y={148} look={LOOKS.man} flip eye="open" />
        <Sprite x={70 + shove} y={150} look={LOOKS.you} eye="open" mouth={t >= c2.above ? 'open' : 'flat'} />
        <Sprite x={enter} y={150 + hop(t, c2.good)} flip look={LOOKS.theo} eye="open" mouth="smile" arm={t >= c2.good ? 'up' : t >= c2.nudges && t < c2.nudges + 0.5 ? 'out' : 'down'} />
        {t >= c2.spot && t < c2.above ? <Speech cx={100} y={84} text={t >= c2.good ? 'GOOD FOR IT' : 'SPOT ME $5?'} tx={100} /> : null}
        {close ? (
          <>
            <Tether x={100} y1={boxY + 16} y2={115} t={t} from={c2.above + 0.3} />
            <ItemBox cx={100} y={boxY} text={t >= c2.minus ? money(count(t, c2.minus, c2.end, 0, -38000)) : '???'} neg={t >= c2.minus} />
          </>
        ) : null}
      </Stage>
      <Sfx at={c2.theo - 0.4} s="cloth-2" v={0.6} />
      <Sfx at={c2.nudges} s="impact-wood-light-002" v={0.4} />
      <Sfx at={c2.spot} s="pep-sound-3" />
      <Sfx at={c2.good} s="jump-8bit" />
      <Sfx at={c2.above} s="high-up" v={0.3} />
      <Ticks t0={c2.minus} t1={c2.end - 0.2} n={8} />
      <Sfx at={c2.dollars} s="error-buzz" />
    </>
  );
};

// ═════════════════════════ 3 · The power ═════════════════════════
const c3 = {
  dream: at('dream'),
  overnight: at('Overnight'),
  seeing: at('seeing'),
  everyones: at("everyone's", 47),
  bank: at('bank balance'),
  balance: at('balance', 49),
  account: at('Every account'),
  added: at('added together'),
  debt: at('every debt'),
  away: at('taken away'),
  rich: at('rich'),
  secrets: at('secrets'),
  unsee: at('unsee'),
  friday: at('Friday afternoon'),
  eight: at('eight minutes'),
  money: at('money is actually'),
  end: at('It takes you a day'),
};

const STRANGERS = [LOOKS.stranger1, LOOKS.stranger2, LOOKS.stranger3, LOOKS.stranger4, LOOKS.painter, LOOKS.couple2];

const Chest: React.FC<{x: number; y: number; shake: number}> = ({x, y, shake}) => (
  <g transform={`translate(${shake} 0)`}>
    <R x={x} y={y} w={60} h={40} c={P.outline} />
    <R x={x + 2} y={y + 2} w={56} h={36} c={P.wainscot} />
    <R x={x + 2} y={y + 14} w={56} h={3} c={P.goldDark} />
    <R x={x + 24} y={y + 10} w={12} h={14} c={P.gold} />
    <R x={x + 29} y={y + 15} w={2} h={5} c={P.outline} />
  </g>
);

export const Power: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const pops = [c3.seeing, c3.everyones, c3.bank, c3.balance, c3.balance + 0.3, c3.balance + 0.6];
  const vals = [1248, -320, 64, 8801, 2210, -54];
  const flash = t >= c3.overnight && t < c3.overnight + 0.3;
  return (
    <>
      {t < c3.overnight ? (
        <Stage vb={[20, 56, 160, 90]}>
          <CafeSet t={t} />
          <Sprite x={130} y={148} look={LOOKS.man} flip eye="open" mouth="smile" />
          <ItemBox cx={130} y={64 + bob(t)} text="$4,212" />
          <Sprite x={70} y={150 + hop(t, c3.dream, 2)} look={LOOKS.you} eye="wide" mouth="open" arm="up" />
          {t >= c3.dream ? <Emote x={74} y={96} ch="!" /> : null}
        </Stage>
      ) : t < c3.account ? (
        <Stage>
          <StreetSet t={t} />
          {STRANGERS.map((lk, i) => {
            const x = 26 + i * 54 + ((stepOf(t) + i * 3) % 8 < 4 ? 0 : 1);
            const walk = step % 2;
            return (
              <g key={i}>
                <Sprite x={x} y={168 - walk} flip={i % 2 === 0} look={lk} eye="open" />
                {t >= pops[i] ? <>
                    <Tether x={x} y1={(i % 2 ? 88 : 108) + 16} y2={134} t={t} from={pops[i] + 0.2} />
                    <ItemBox cx={x} y={rise(t, pops[i], 130, i % 2 ? 88 : 108, 0.3)} text={money(vals[i])} neg={vals[i] < 0} />
                  </> : null}
              </g>
            );
          })}
          {flash ? <R x={0} y={0} w={320} h={180} c={P.night} o={0.85} /> : null}
        </Stage>
      ) : t < c3.rich ? (
        <Stage>
          <UIBack t={t} />
          <ItemBox cx={160} y={30} text={t >= c3.away ? '$4,200' : '????'} />
          {[
            [c3.account, '+ SAVINGS  $2,300', P.green],
            [c3.added, '+ CHECKING $9,100', P.green],
            [c3.debt, '- DEBT     $7,200', P.red],
          ].map(([a, label, c], i) =>
            t >= (a as number) ? (
              <g key={i}>
                <R x={70} y={64 + i * 22} w={180} h={16} c={c as string} />
                <R x={71} y={65 + i * 22} w={178} h={14} c={P.outline} />
                <Txt x={78} y={75 + i * 22} s={6} c={i === 2 ? P.redText : P.white}>
                  {label as string}
                </Txt>
              </g>
            ) : null,
          )}
          {t >= c3.away ? (
            <>
              <R x={70} y={132} w={180} h={2} c={P.gold} />
              <Txt x={160} y={150} s={8} a="middle" c={P.gold}>
                = $4,200
              </Txt>
            </>
          ) : null}
        </Stage>
      ) : t < c3.secrets ? (
        <Stage vb={[80, 60, 160, 90]}>
          <StreetSet t={t} />
          {Array.from({length: 9}).map((_, i) => {
            const y = ((step * 4 + i * 23) % 110) + 50;
            return <Coin key={i} x={96 + i * 15} y={y} />;
          })}
          <Sprite x={160} y={150 + bob(t)} look={LOOKS.you} eye="wide" mouth="smile" arm="up" />
        </Stage>
      ) : t < c3.friday ? (
        <Stage>
          <UIBack t={t} />
          <Chest x={130} y={80} shake={t >= c3.unsee && step % 2 ? 1 : step % 6 === 0 ? -1 : 0} />
          <Emote x={182} y={62} ch="?" />
          {t >= c3.unsee ? <Plate cx={160} y={136} text="SECRETS" s={8} /> : null}
        </Stage>
      ) : (
        <Stage>
          <UIBack t={t} />
          <R x={110} y={30} w={100} h={74} c={P.white} />
          <R x={110} y={30} w={100} h={16} c={P.red} />
          <R x={120} y={26} w={4} h={8} c={P.outline} />
          <R x={196} y={26} w={4} h={8} c={P.outline} />
          <Txt x={160} y={80} s={10} a="middle" c={P.outline}>
            FRIDAY
          </Txt>
          {t >= c3.eight ? (
            <g transform={`translate(${t >= c3.money && step % 2 ? 2 : 0} 0)`}>
              <Plate cx={160} y={118} s={16} text={`${7 + (t - c3.eight < 1 ? 1 : 0)}:${String(Math.max(0, 60 - Math.ceil(t - c3.eight)) % 60).padStart(2, '0')}`} />
            </g>
          ) : null}
        </Stage>
      )}
      <Sfx at={c3.dream} s="click-8bit" />
      <Sfx at={c3.overnight} s="phase-jump-2" v={0.35} />
      {pops.map((p, i) => (
        <Sfx key={i} at={p} s="coin-collect" v={0.25} r={1 + i * 0.05} />
      ))}
      <Sfx at={c3.account} s="click-8bit" />
      <Sfx at={c3.added} s="click-8bit" r={1.1} />
      <Sfx at={c3.debt} s="error-buzz" v={0.4} />
      <Sfx at={c3.away} s="confirmation-001" v={0.5} />
      <Sfx at={c3.rich} s="coin-collect" />
      <Sfx at={c3.rich + 0.4} s="handle-coins-2" v={0.4} />
      <Sfx at={c3.secrets} s="metal-latch" />
      <Sfx at={c3.unsee} s="metal-latch" r={0.9} />
      <Sfx at={c3.friday} s="book-flip-3" />
      <Sfx at={c3.eight} s="hover-tick" />
      <Sfx at={c3.eight + 1} s="hover-tick" />
      <Sfx at={c3.eight + 2} s="hover-tick" />
      <Sfx at={c3.money} s="glitch-004" v={0.6} />
    </>
  );
};

// ═════════════════════════ 4 · Rules ═════════════════════════
const c4 = {
  rules: at('rules'),
  one: at('One.', 69),
  everyones: at("everyone's number"),
  mirrors: at('Mirrors'),
  photos: at('photos'),
  calls: at('video calls'),
  nothing: at('Nothing'),
  two: at('Two.', 77),
  changes: at('The number changes'),
  paycheck: at('paycheck'),
  jumps: at('jumps'),
  card: at('A card gets'),
  ticks: at('ticks down'),
  three: at('Three.', 85),
  switchOff: at('switch it off'),
  blink: at('Not when you blink') + 0.6,
  ever: at('Not ever'),
};

export const Rules: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const rule = t >= c4.three ? 3 : t >= c4.two ? 2 : t >= c4.one ? 1 : 0;
  const closed = t >= c4.ever + 0.3;
  const scrollH = closed ? Math.max(0, 150 - Math.round((t - c4.ever - 0.3) * 600)) : Math.min(150, Math.round((t - c4.rules + 0.6) * 400));
  const balance = t < c4.paycheck ? 1240 : t < c4.card ? count(t, c4.jumps, c4.jumps + 0.5, 1240, 2840) : count(t, c4.ticks, c4.ticks + 0.4, 2840, 2833);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {/* Quest scroll */}
        <R x={14} y={14} w={100} h={scrollH} c={P.trim} />
        <R x={16} y={16} w={96} h={Math.max(0, scrollH - 4)} c={P.apron} />
        <R x={10} y={10} w={108} h={6} c={P.wainscot} />
        <R x={10} y={14 + scrollH} w={108} h={6} c={P.wainscot} />
        {scrollH > 40 ? (
          <>
            <Txt x={64} y={36} a="middle" c={P.outline}>
              RULES
            </Txt>
            {[1, 2, 3].map((n) =>
              scrollH > 50 + n * 28 ? (
                <g key={n}>
                  {rule === n ? <R x={20} y={42 + n * 28} w={88} h={16} c={P.gold} /> : null}
                  <Txt x={26} y={54 + n * 28} s={7} c={rule >= n ? P.outline : '#B8AE98'}>
                    {`RULE ${n}`}
                  </Txt>
                </g>
              ) : null,
            )}
          </>
        ) : null}
        {/* Demo area */}
        <R x={128} y={20} w={176} h={140} c={P.outline} />
        <R x={130} y={22} w={172} h={136} c={rule === 0 ? '#2A1A30' : '#C77D52'} />
        {rule === 1 ? (
          t < c4.mirrors ? (
            <g>
              {[150, 190, 270].map((x, i) => (
                <g key={x}>
                  <Sprite x={x} y={150} look={STRANGERS[i]} eye="open" />
                  <ItemBox cx={x} y={rise(t, c4.everyones + i * 0.2, 112, 96, 0.3)} text={['$90', '$5', '$70'][i]} />
                </g>
              ))}
              <Sprite x={230} y={150} look={LOOKS.you} eye="open" />
              {t >= c4.everyones + 0.8 ? <DottedBox cx={230} y={96} /> : null}
            </g>
          ) : (
            <g>
              {t < c4.photos ? (
                <Frame label="MIRROR" />
              ) : t < c4.calls ? (
                <Frame label="PHOTO" />
              ) : (
                <Frame label="CALL" phone />
              )}
              <Sprite x={216} y={140} look={LOOKS.you} eye={t >= c4.nothing ? 'wide' : 'open'} mouth={t >= c4.nothing ? 'frown' : 'flat'} />
              <g transform={`translate(${t >= c4.nothing && step % 2 ? 2 : 0} 0)`}>
                <DottedBox cx={216} y={80} />
              </g>
              {t >= c4.nothing ? <Plate cx={216} y={30} text="NONE" /> : null}
            </g>
          )
        ) : null}
        {rule === 2 ? (
          <g>
            <Sprite x={216} y={150} look={LOOKS.you} eye="open" mouth={t >= c4.jumps && t < c4.card ? 'smile' : 'flat'} arm={t >= c4.card ? 'out' : 'down'} />
            <ItemBox cx={216} y={86 + bob(t)} text={money(balance)} />
            {t >= c4.paycheck && t < c4.jumps + 0.3 ? (
              <g>
                <R x={206} y={rise(t, c4.paycheck, 24, 70, 0.7)} w={20} h={12} c={P.white} />
                <R x={206} y={rise(t, c4.paycheck, 24, 70, 0.7)} w={20} h={2} c={P.greyDark} />
              </g>
            ) : null}
            {t >= c4.jumps && t < c4.card ? <Txt x={244} y={80} s={6} c={P.green}>+$1,600</Txt> : null}
            {t >= c4.card ? (
              <g>
                <R x={234} y={124} w={16} h={22} c={P.outline} />
                <R x={236} y={126} w={12} h={8} c={t >= c4.ticks && step % 2 ? P.green : P.metalDark} />
                <R x={228 + (t >= c4.ticks ? 0 : 3)} y={128} w={12} h={8} c={P.blue} />
              </g>
            ) : null}
            {t >= c4.ticks ? <Txt x={244} y={80} s={6} c={P.redText}>-$7</Txt> : null}
          </g>
        ) : null}
        {rule === 3 ? (
          <g>
            <Sprite x={190} y={150} look={LOOKS.you} eye={t >= c4.switchOff ? 'wide' : 'open'} arm="out" />
            <ItemBox cx={190} y={86 + bob(t)} text="$2,833" />
            <R x={240} y={100} w={24} h={36} c={P.outline} />
            <R x={242} y={102} w={20} h={32} c={P.metal} />
            <R x={247} y={t >= c4.switchOff ? 118 : 106} w={10} h={12} c={t >= c4.switchOff ? P.red : P.green} />
            {t >= c4.switchOff + 0.4 ? <Plate cx={252} y={50} text="OFF?" /> : null}
          </g>
        ) : null}
      </Stage>
      <Lids t={t} at={c4.blink - 0.6} hold={0.4} />
      {rule === 3 && t >= c4.blink - 0.5 && t < c4.blink + 0.5 ? (
        <Stage>
          <ItemBox cx={190} y={86} text="$2,833" />
        </Stage>
      ) : null}
      <Sfx at={c4.rules - 0.4} s="book-flip-1" />
      <Sfx at={c4.one} s="click-8bit" />
      <Sfx at={c4.everyones} s="pep-sound-3" />
      <Sfx at={c4.mirrors} s="click-8bit" />
      <Sfx at={c4.photos} s="click-8bit" r={1.1} />
      <Sfx at={c4.calls} s="click-8bit" r={1.2} />
      <Sfx at={c4.nothing} s="error-buzz" />
      <Sfx at={c4.two} s="click-8bit" />
      <Sfx at={c4.paycheck} s="high-up" v={0.25} />
      <Sfx at={c4.jumps} s="coin-collect" />
      <Sfx at={c4.card} s="click-8bit" />
      <Ticks t0={c4.ticks} t1={c4.ticks + 0.4} n={3} />
      <Sfx at={c4.three} s="click-8bit" />
      <Sfx at={c4.switchOff} s="switch-off" v={0.7} />
      <Sfx at={c4.switchOff + 0.4} s="error-buzz" v={0.4} />
      <Sfx at={c4.blink - 0.6} s="glitch-004" v={0.6} />
      <Sfx at={c4.ever + 0.3} s="book-close" v={0.7} />
    </>
  );
};

const DottedBox: React.FC<{cx: number; y: number}> = ({cx, y}) => (
  <g>
    {Array.from({length: 12}).map((_, i) => (
      <g key={i}>
        <R x={cx - 24 + i * 4} y={y} w={2} h={1} c={P.white} />
        <R x={cx - 24 + i * 4} y={y + 15} w={2} h={1} c={P.white} />
      </g>
    ))}
    <R x={cx - 24} y={y} w={1} h={16} c={P.white} />
    <R x={cx + 23} y={y} w={1} h={16} c={P.white} />
    <Txt x={cx} y={y + 12} s={7} a="middle" c={P.white}>
      ?
    </Txt>
  </g>
);

const Frame: React.FC<{label: string; phone?: boolean}> = ({label, phone}) => (
  <g>
    <R x={phone ? 190 : 176} y={phone ? 66 : 70} w={phone ? 52 : 80} h={phone ? 86 : 80} c={phone ? P.outline : P.goldDark} />
    <R x={phone ? 194 : 180} y={phone ? 74 : 74} w={phone ? 44 : 72} h={phone ? 70 : 72} c={phone ? '#3A4660' : '#DFF4F7'} />
    <Plate cx={216} y={30} text={label} s={7} />
  </g>
);

// ═════════════════════════ 5 · Mall ═════════════════════════
const c5 = {
  start: at('So you start small'),
  sales: at('salespeople', 92),
  bags: at('designer bags'),
  numbers: at('You chase the numbers'),
  couple: at('couple'),
  minus: at('Minus forty'),
  minusEnd: endOf('between them'),
  flip: at('flip-flops'),
  paint: at('paint-stained'),
  two: at('Two point six'),
  twoEnd: endOf('Two point six million.'),
};

export const Mall: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const vb = cam(t, [
    [0, [0, 0, 320, 180]],
    [c5.couple, [150, 50, 160, 90]],
    [c5.flip, [30, 50, 160, 90]],
  ]);
  const youX = t < c5.numbers ? 20 + Math.min(40, Math.floor((t - c5.start) * 12)) : 60 + Math.min(20, Math.floor((t - c5.numbers) * 14));
  const salesX = t >= c5.sales ? Math.min(44, Math.floor((t - c5.sales) * 16)) : 0;
  const coupleVal = count(t, c5.minus, c5.minusEnd, 0, -40000);
  const richVal = count(t, c5.two, c5.twoEnd, 0, 2.6);
  return (
    <>
      <Stage vb={vb}>
        <MallSet t={t} />
        <Sprite x={110} y={140 + bob(t)} look={LOOKS.painter} eye="open" mouth="smile" />
        {[[106, 124, P.red], [112, 128, P.teal], [104, 131, P.gold]].map(([x, y, c], i) => (
          <R key={i} x={x as number} y={y as number} w={2} h={2} c={c as string} />
        ))}
        <R x={106} y={140} w={3} h={1} c={P.gold} />
        <R x={112} y={140} w={3} h={1} c={P.gold} />
        <Sprite x={200} y={140} look={LOOKS.couple1} eye="open" mouth="smile" />
        <Sprite x={216} y={140} look={LOOKS.couple2} eye="open" mouth="smile" />
        <R x={190} y={126} w={6} h={8} c={P.gold} />
        <R x={222} y={126} w={6} h={8} c={P.white} />
        <Sprite x={290 - salesX} y={140 + hop(t, c5.sales, 2)} flip look={LOOKS.sales} eye="open" mouth="smile" arm="out" />
        <Sprite x={306 - salesX} y={140 + hop(t, c5.sales + 0.2, 2)} flip look={LOOKS.sales} eye="open" mouth="smile" />
        <Sprite x={youX} y={140 - (step % 2)} look={LOOKS.you} eye="open" />
        {t >= c5.numbers ? (
          <>
            <ItemBox cx={208} y={rise(t, c5.numbers + 0.3, 100, 82, 0.3)} text={t >= c5.minus ? money(coupleVal) : '???'} neg={t >= c5.minus} />
            <ItemBox cx={110} y={rise(t, c5.numbers, 100, 82, 0.3)} text={t >= c5.two ? millions(richVal) : '???'} />
          </>
        ) : null}
        {t >= c5.twoEnd - 0.2 ? <Sparkles cx={110} cy={90} t={t} r={34} /> : null}
      </Stage>
      <Sfx at={c5.start} s="click-8bit" />
      <Sfx at={c5.sales} s="jump-8bit" />
      <Sfx at={c5.sales + 0.2} s="jump-8bit" r={1.15} />
      <Sfx at={c5.numbers} s="pep-sound-3" />
      <Sfx at={c5.numbers + 0.3} s="pep-sound-3" r={1.1} />
      <Sfx at={c5.couple} s="click-8bit" />
      <Ticks t0={c5.minus} t1={c5.minusEnd - 0.3} n={6} />
      <Sfx at={c5.minusEnd - 0.4} s="error-buzz" />
      <Sfx at={c5.flip} s="click-8bit" />
      <Ticks t0={c5.two} t1={c5.twoEnd - 0.2} n={8} />
      <Sfx at={c5.twoEnd - 0.2} s="coin-collect" />
    </>
  );
};
