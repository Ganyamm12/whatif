import React from 'react';
import {bob, Coin, count, Emote, Heart, hop, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {Car, CarLotSet, StreetSet} from '../video/sets';
import {at, BedroomSet, Bed, BreakRoom, Bus, BusInterior, BUSMAN, Clover, CoinSpin, DEV, Paper, Park, Rain, SCIENTIST, Stream} from './kit';

export const Bill: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y} w={14} h={8} c={P.greenDark} />
    <R x={x + 1} y={y + 1} w={12} h={6} c={P.green} />
    <R x={x + 5} y={y + 2} w={4} h={4} c={P.greenDark} />
  </g>
);

export const TrafficLight: React.FC<{x: number; y: number; green: boolean}> = ({x, y, green}) => (
  <g>
    <R x={x + 3} y={y + 22} w={2} h={30} c={P.outline} />
    <R x={x} y={y} w={8} h={22} c={P.outline} />
    <R x={x + 2} y={y + 2} w={4} h={4} c={green ? '#4A1E22' : P.red} />
    <R x={x + 2} y={y + 9} w={4} h={4} c="#4A3E1E" />
    <R x={x + 2} y={y + 16} w={4} h={4} c={green ? '#6FD68A' : '#1E3A22'} />
  </g>
);

// ═════════════════════════ 1 · The bus ═════════════════════════
const c1 = {
  miss: at('miss'),
  second: at('second bus'),
  empty: at('Empty'),
  twenty: at('twenty dollar'),
  folded: at('Folded'),
  pats: at('pats'),
  green: at('green'),
  coffee: at('coffee machine'),
  beeps: at('beeps'),
  perfect: at('perfect cup'),
};

export const BusScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      {t < c1.empty ? (
        <Stage>
          <StreetSet t={t} />
          <Bus x={t < c1.second ? 130 + Math.floor((t - c1.miss) * 60) : 400} y={100} />
          {t >= c1.second ? <Bus x={Math.min(140, -100 + Math.floor((t - c1.second) * 160))} y={100} /> : null}
          <Sprite x={t < c1.second ? Math.min(110, 60 + Math.floor(t * 30)) : 110} y={168 - (t < c1.second ? step % 2 : 0)} look={LOOKS.you} eye={t >= c1.second ? 'wide' : 'open'} mouth={t >= c1.second ? 'open' : 'frown'} />
          {t >= c1.second + 0.8 ? <Emote x={114} y={122} ch="!" /> : null}
        </Stage>
      ) : t < c1.green ? (
        <Stage vb={t < c1.pats ? [60, 50, 160, 90] : [40, 40, 200, 112]}>
          <BusInterior t={t} moving />
          <Sprite x={110} y={132} look={LOOKS.you} eye="wide" mouth={t >= c1.twenty ? 'smile' : 'flat'} arm={t >= c1.folded ? 'out' : 'down'} />
          {t >= c1.twenty ? (
            <g transform={`translate(0 ${t < c1.folded ? hop(t, c1.twenty, 2) : 0})`}>
              <Bill x={t >= c1.folded ? 118 : 104} y={t >= c1.folded ? 108 : 112} />
              {t < c1.pats ? <Sparkles cx={112} cy={112} t={t} r={14} /> : null}
            </g>
          ) : null}
          <Sprite x={190} y={132} flip look={BUSMAN} eye="open" mouth={t >= c1.pats ? 'frown' : 'flat'} arm={t >= c1.pats ? (step % 4 < 2 ? 'out' : 'down') : 'up'} />
          {t >= c1.pats ? <Emote x={192} y={86} ch="?" /> : null}
          <Stream x1={186} y1={110} x2={116} y2={110} t={t} from={c1.pats} to={c1.green} n={5} />
        </Stage>
      ) : t < c1.coffee ? (
        <Stage>
          <StreetSet t={t} />
          <Bus x={115} y={100} />
          {[50, 160, 270].map((x, i) => (
            <TrafficLight key={x} x={x} y={60} green={t >= c1.green + i * 0.6} />
          ))}
          {[0, 1, 2].map((i) =>
            t >= c1.green + i * 0.6 && t < c1.green + i * 0.6 + 0.6 ? <Sparkles key={i} cx={[54, 164, 274][i]} cy={78} t={t} r={10} /> : null,
          )}
        </Stage>
      ) : (
        <Stage vb={[110, 30, 160, 90]}>
          <BreakRoom t={t} working={t >= c1.beeps} />
          <Sprite x={176} y={130} look={LOOKS.you} eye={t >= c1.beeps ? 'wide' : 'sleepy'} mouth={t >= c1.perfect ? 'smile' : 'flat'} />
          {t < c1.beeps ? <Plate cx={219} y={36} text="OUT OF ORDER" s={5} rim={P.red} /> : <Plate cx={219} y={36} text="BEEP" s={7} rim={P.green} />}
          {t >= c1.perfect ? <Sparkles cx={219} cy={92} t={t} r={16} /> : null}
        </Stage>
      )}
      <Sfx at={c1.miss} s="click-8bit" />
      <Sfx at={c1.second} s="phase-jump-2" v={0.35} />
      <Sfx at={c1.empty} s="click-8bit" />
      <Sfx at={c1.twenty} s="coin-collect" />
      <Sfx at={c1.pats} s="pep-sound-3" v={0.3} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c1.green + i * 0.6} s="switch-on" v={0.45} r={1 + i * 0.08} />
      ))}
      <Sfx at={c1.coffee} s="click-8bit" />
      <Sfx at={c1.beeps} s="confirmation-001" v={0.5} />
    </>
  );
};

// ═════════════════════════ 2 · What are the odds? ═════════════════════════
const c2 = {dev: at('Your best friend Dev'), odds: at('What are the odds'), better: at('Better than yesterday')};

export const OddsScene: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage vb={[110, 40, 160, 90]}>
        <BreakRoom t={t} working />
        <Sprite x={176} y={130} look={LOOKS.you} eye="sleepy" mouth="smile" arm="out" />
        <R x={184} y={112} w={5} h={6} c={P.white} />
        <Sprite x={236} y={130 + hop(t, c2.dev, 2)} flip look={DEV} eye="wide" mouth={t >= c2.odds ? 'open' : 'flat'} />
        {t >= c2.odds && t < c2.better + 1 ? <Speech cx={214} y={68} text="WHAT ARE THE ODDS?" tx={232} s={5} /> : null}
        {t >= c2.better ? <Sparkles cx={176} cy={110} t={t} r={18} /> : null}
      </Stage>
      <Sfx at={c2.dev} s="jump-8bit" v={0.38} />
      <Sfx at={c2.odds} s="pep-sound-3" />
    </>
  );
};

// ═════════════════════════ 3 · The power ═════════════════════════
const c3 = {
  overnight: at('Overnight'),
  twice: at('twice'),
  four: at('four times'),
  thirty: at('In thirty days'),
  strongest: at('strongest force'),
  rich: at('make you rich'),
  cost: at('cost your best friend'),
  coin: at('one coin flip'),
};

export const PowerScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        {t < c3.twice ? (
          <>
            <BedroomSet t={t} />
            <R x={204 + Math.floor((t - c3.overnight) * 12)} y={36} w={6} h={6} c={P.gold} />
            <Bed x={60} y={118} who={LOOKS.you} eyes="wide" />
            <Sparkles cx={72} cy={110} t={t} r={16} />
          </>
        ) : t < c3.thirty ? (
          <>
            <UIBack t={t} />
            {/* golden aura that grows with each doubling */}
            {[0, 1, 2, 3].map((i) =>
              (t >= c3.four ? 4 : 2) > i ? <R key={i} x={160 - 14 - i * 4} y={58 - i * 4} w={28 + i * 8} h={52 + i * 8} c={P.gold} o={0.18} /> : null,
            )}
            <Sprite x={160} y={108 + hop(t, c3.four, 3)} look={LOOKS.you} eye="wide" mouth="smile" />
            <Sparkles cx={160} cy={86} t={t} r={t >= c3.four ? 36 : 24} />
          </>
        ) : t < c3.strongest ? (
          <>
            <UIBack t={t} />
            <R x={120} y={40} w={80} h={84} c={P.white} />
            <R x={120} y={40} w={80} h={18} c={P.red} />
            <Txt x={160} y={104} s={20} a="middle" c={P.outline}>
              {String(Math.min(30, Math.max(1, Math.round(count(t, c3.thirty, c3.thirty + 1.4, 1, 30)))))}
            </Txt>
            <Plate cx={160} y={136} text="DAY 30" s={8} />
          </>
        ) : t < c3.rich ? (
          <>
            <StreetSet t={t} night />
            <R x={176} y={66} w={6} h={8} c={P.gold} />
            {[30, 100, 250, 290].map((x, i) => (
              <Stream key={i} x1={x} y1={40 + i * 10} x2={178} y2={70} t={t} from={c3.strongest} to={c3.rich} n={4} />
            ))}
          </>
        ) : t < c3.cost ? (
          <>
            <StreetSet t={t} />
            {Array.from({length: 9}).map((_, i) => (
              <Coin key={i} x={110 + i * 12} y={((step * 5 + i * 23) % 110) + 40} />
            ))}
            <Sprite x={160} y={168 + bob(t)} look={LOOKS.you} eye="wide" mouth="smile" arm="up" />
          </>
        ) : t < c3.coin ? (
          <>
            <StreetSet t={t} />
            <R x={142} y={112} w={36} h={10} c={P.grey} />
            <R x={148} y={106} w={24} h={8} c={P.grey} />
            {Array.from({length: 6}).map((_, i) => (
              <R key={i} x={146 + i * 5} y={124 + ((stepOf(t) * 3 + i * 4) % 12)} w={1} h={3} c={P.sky} />
            ))}
            <Sprite x={160} y={168} look={DEV} eye="sleepy" mouth="frown" squash={1} />
          </>
        ) : (
          <>
            <UIBack t={t} />
            <CoinSpin cx={160} cy={90 - (step % 6 < 3 ? 6 : 0)} t={t} spinning r={22} />
          </>
        )}
      </Stage>
      <Sfx at={c3.overnight} s="coin-collect" v={0.4} />
      <Sfx at={c3.four} s="coin-collect" v={0.45} r={1.1} />
      <Sfx at={c3.thirty} s="book-flip-3" />
      <Ticks t0={c3.thirty} t1={c3.thirty + 1.3} n={8} v={0.2} />
      <Sfx at={c3.strongest} s="phase-jump-2" v={0.3} />
      <Sfx at={c3.rich} s="handle-coins-2" v={0.5} />
      <Sfx at={c3.cost} s="phaser-down-1" v={0.4} />
      <Sfx at={c3.coin} s="click-8bit" />
      <Sfx at={c3.coin + 0.5} s="click-8bit" r={1.2} />
    </>
  );
};

// ═════════════════════════ 4 · The rules ═════════════════════════
const c4 = {
  rules: at('learn the rules'),
  one: at('One.', 56),
  midnight: at('every midnight'),
  fold: at('Fold a sheet'),
  fortyTwo: at('forty-two'),
  billion: at('billion times normal'),
  two: at('Two.', 73),
  deep: at('deep down', 78),
  three: at('Three.', 80),
  lose: at('if you lose'),
  never: at('you never lose'),
  test: at('You test'),
  perfectly: at('perfectly'),
  wanted: at('still wanted'),
  end: at('Week one is fun'),
};

const Moon: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x + 2} y={y} w={8} h={12} c={P.white} />
    <R x={x} y={y + 2} w={12} h={8} c={P.white} />
    <R x={x + 4} y={y + 3} w={2} h={2} c="#CFC6B4" />
  </g>
);

export const RulesScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const rule = t >= c4.three ? 3 : t >= c4.two ? 2 : t >= c4.one ? 1 : 0;
  const closing = t >= c4.end - 0.4;
  const scrollH = closing ? 20 : Math.min(150, Math.round((t - c4.rules + 0.4) * 400));
  // paper stack: doubles every 0.35 s from "Fold"
  const doublings = Math.min(7, Math.max(0, Math.floor((t - c4.fold) / 0.35)));
  const stackH = Math.min(118, Math.pow(2, doublings));
  return (
    <>
      <Stage>
        <UIBack t={t} />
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
        <R x={128} y={20} w={176} h={140} c={P.outline} />
        <R x={130} y={22} w={172} h={136} c={rule === 0 ? '#2A1A30' : '#2E2A4A'} />
        {rule === 1 ? (
          t < c4.fold ? (
            <g>
              <R x={186} y={50} w={60} h={24} c={P.outline} />
              <Txt x={216} y={68} s={10} a="middle" c={P.red}>
                {t >= c4.midnight + 0.6 ? '12:00' : '11:59'}
              </Txt>
              <Sprite x={216} y={140} look={LOOKS.you} eye="wide" mouth="smile" />
              {t >= c4.midnight + 0.6 ? <Sparkles cx={216} cy={118} t={t} r={22} /> : null}
            </g>
          ) : (
            <g>
              <Moon x={270} y={28} />
              {Array.from({length: 8}).map((_, i) => (
                <R key={i} x={140 + i * 19} y={30 + ((i * 23) % 40)} w={2} h={2} c={P.white} o={(step + i) % 4 < 2 ? 1 : 0.2} />
              ))}
              <R x={200} y={150 - stackH} w={28} h={stackH} c={P.white} />
              <R x={198} y={148 - stackH} w={32} h={3} c={step % 4 < 2 ? P.gold : P.white} />
              {Array.from({length: Math.min(30, Math.floor(stackH / 4))}).map((_, i) => (
                <R key={i} x={200} y={150 - i * 4} w={28} h={1} c="#CFC6B4" />
              ))}
              {t >= c4.fortyTwo ? <Plate cx={250} y={120} text="42 FOLDS" s={6} /> : null}
              {t >= c4.billion ? <Plate cx={216} y={60} text="x1 BILLION" s={7} /> : null}
            </g>
          )
        ) : null}
        {rule === 2 ? (
          <g>
            <Sprite x={216} y={146 + bob(t)} look={LOOKS.you} eye="open" />
            <g opacity={t >= c4.deep ? 0.3 : 1}>
              <Speech cx={190} y={50} text="I WANT IT" tx={210} s={5} />
            </g>
            <g transform={`translate(${step % 6 < 3 ? 206 : 204} ${step % 6 < 3 ? 76 : 74}) scale(${step % 6 < 3 ? 4 : 5})`}>
              <Heart x={0} y={0} c={t >= c4.deep && step % 4 < 2 ? P.gold : P.red} />
            </g>
            {t >= c4.deep ? <Plate cx={260} y={74} text="WANT" s={7} /> : null}
          </g>
        ) : null}
        {rule === 3 && t < c4.test ? (
          <g>
            <Sprite x={216} y={146 + bob(t)} look={LOOKS.you} eye="open" />
            {t >= c4.lose ? <Plate cx={216} y={50} text="LOSE = STOP" s={7} rim={P.red} /> : null}
            {t >= c4.never ? (
              <g>
                <R x={206} y={78} w={20} h={16} c={P.gold} />
                <R x={210} y={72} w={12} h={8} c={P.gold} />
                <R x={213} y={75} w={6} h={5} c="#2E2A4A" />
                <Plate cx={216} y={100} text="NEVER" s={6} />
              </g>
            ) : null}
          </g>
        ) : null}
        {rule === 3 && t >= c4.test ? (
          <g>
            {/* stairs */}
            {[0, 1, 2, 3, 4].map((i) => (
              <R key={i} x={150 + i * 22} y={70 + i * 16} w={22 + (4 - i) * 0} h={90 - i * 16} c={P.wainscot} />
            ))}
            {(() => {
              const k = t < c4.perfectly ? 0 : Math.min(4, Math.floor((t - c4.perfectly) / 0.3));
              return <Sprite x={161 + k * 22} y={70 + k * 16} look={LOOKS.you} eye="open" mouth={t >= c4.wanted ? 'smile' : 'flat'} />;
            })()}
            <Sprite x={284} y={150 + bob(t)} flip look={DEV} eye={t >= c4.perfectly ? 'wide' : 'open'} arm="out" />
            {t < c4.wanted ? <Bill x={262} y={128 - (step % 4 < 2 ? 0 : 2)} /> : <Bill x={248} y={124} />}
            {t < c4.perfectly && step % 8 < 6 ? <Plate cx={262} y={40} text="$5 BET" s={7} /> : null}
            {t >= c4.wanted ? (
              <g transform="translate(240 60) scale(3)">
                <Heart x={0} y={0} c={P.gold} />
              </g>
            ) : null}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c4.rules - 0.3} s="book-flip-1" />
      <Sfx at={c4.one} s="click-8bit" />
      <Sfx at={c4.midnight + 0.6} s="coin-collect" v={0.4} />
      <Ticks t0={c4.fold} t1={c4.fold + 2.4} n={7} v={0.25} />
      <Sfx at={c4.billion} s="coin-collect" />
      <Sfx at={c4.two} s="click-8bit" />
      <Sfx at={c4.deep} s="pep-sound-3" />
      <Sfx at={c4.three} s="click-8bit" />
      <Sfx at={c4.lose} s="error-buzz" />
      <Sfx at={c4.never} s="metal-latch" />
      <Sfx at={c4.test} s="click-8bit" />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c4.perfectly + i * 0.3} s="click-8bit" v={0.25} r={0.8 + i * 0.05} />
      ))}
      <Sfx at={c4.wanted} s="coin-collect" />
      <Sfx at={c4.end - 0.4} s="book-close" v={0.6} />
    </>
  );
};

// ═════════════════════════ 5 · Week one ═════════════════════════
const c5 = {
  week: at('Week one'),
  clover: at('four-leaf clover in the park'),
  another: at('Then another'),
  grass: at('like grass'),
  study: at('A huge study'),
  odds: at('one in five thousand'),
  jar: at('You fill a jar'),
  quiz: at('pop quiz'),
  raffle: at('raffle'),
  giveaway: at('giveaway'),
  pizza: at('free pizza'),
  parking: at('parking spot'),
  rain: at('When it starts to rain'),
  umbrella: at('umbrella'),
  list: at('Dev keeps a list'),
  odds2: at('What are the odds', 128),
};

export const WeekOneScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const nClovers = t < c5.another ? 0 : Math.min(28, Math.floor((t - c5.another) * (t >= c5.grass ? 9 : 3)));
  return (
    <>
      <Stage vb={t >= c5.clover && t < c5.another ? [120, 100, 80, 45] : [0, 0, 320, 180]}>
        {t < c5.study ? (
          <>
            <Park t={t} />
            {Array.from({length: nClovers}).map((_, i) => (
              <Clover key={i} x={(i * 47 + 13) % 300 + 4} y={118 + ((i * 29) % 40)} />
            ))}
            <Sprite x={160} y={150} look={LOOKS.you} eye="wide" mouth="smile" arm={t >= c5.clover ? 'out' : 'down'} />
            {t >= c5.clover ? <Clover x={168} y={124} /> : null}
            {t < c5.clover ? <Plate cx={160} y={20} text="WEEK 1" s={8} /> : null}
            {t >= c5.another ? <Plate cx={262} y={14} text={`${Math.max(1, nClovers)} CLOVERS`} s={6} /> : null}
          </>
        ) : t < c5.quiz ? (
          <>
            <UIBack t={t} />
            {t < c5.jar ? (
              <>
                {Array.from({length: 11 * 5}).map((_, i) => {
                  const x = 54 + (i % 11) * 20;
                  const y = 36 + Math.floor(i / 11) * 20;
                  return i === 27 ? (
                    <g key={i}>
                      <R x={x - 3} y={y - 3} w={13} h={15} c={P.gold} o={step % 4 < 2 ? 1 : 0.5} />
                      <Clover x={x} y={y} />
                    </g>
                  ) : (
                    <g key={i}>
                      <R x={x + 2} y={y} w={3} h={3} c={P.greenDark} />
                      <R x={x} y={y + 3} w={3} h={3} c={P.greenDark} />
                      <R x={x + 4} y={y + 3} w={3} h={3} c={P.greenDark} />
                    </g>
                  );
                })}
                {t >= c5.odds ? <Plate cx={160} y={142} text="1 IN 5,000" s={8} /> : null}
              </>
            ) : (
              <>
                <R x={130} y={50} w={60} h={80} c={P.outline} />
                <R x={132} y={56} w={56} h={72} c="#DFF4F7" />
                <R x={128} y={44} w={64} h={10} c={P.metal} />
                {Array.from({length: Math.min(18, Math.floor((t - c5.jar) * 30))}).map((_, i) => (
                  <Clover key={i} x={136 + (i % 6) * 8} y={118 - Math.floor(i / 6) * 9} />
                ))}
              </>
            )}
          </>
        ) : t < c5.parking ? (
          <>
            <UIBack t={t} />
            {t < c5.raffle ? (
              <Paper x={110} y={30} w={100} h={120}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    <R x={122} y={46 + i * 18} w={50} h={3} c={P.grey} />
                    {t >= c5.quiz + 0.2 + i * 0.25 ? <R x={182} y={42 + i * 18} w={8} h={8} c={P.green} /> : null}
                  </g>
                ))}
                {t >= c5.quiz + 1.4 ? (
                  <Txt x={186} y={146} s={12} a="middle" c={P.red}>
                    A+
                  </Txt>
                ) : null}
              </Paper>
            ) : t < c5.giveaway ? (
              <g>
                <R x={110} y={70} w={100} h={40} c={P.red} />
                <R x={114} y={74} w={92} h={32} c={P.redDark} />
                <Txt x={160} y={96} s={10} a="middle" c={P.white}>
                  WIN
                </Txt>
              </g>
            ) : t < c5.pizza ? (
              <g>
                <R x={130} y={70} w={60} h={50} c={P.blue} />
                <R x={126} y={62} w={68} h={12} c={P.blueDark} />
                <R x={156} y={62} w={8} h={58} c={P.gold} />
              </g>
            ) : (
              <g>
                <R x={110} y={60} w={100} h={60} c={P.white} />
                <R x={114} y={64} w={92} h={52} c={P.orange} />
                {[0, 1, 2, 3].map((i) => (
                  <R key={i} x={128 + i * 18} y={80 + (i % 2) * 12} w={8} h={8} c={P.red} />
                ))}
              </g>
            )}
            <Sparkles cx={160} cy={90} t={t} r={60} />
          </>
        ) : t < c5.rain ? (
          <>
            <CarLotSet t={t} />
            <Car x={130 + Math.max(0, Math.floor((t - c5.parking) * 90))} y={106} c={P.red} />
            <Car x={Math.min(124, -60 + Math.floor((t - c5.parking) * 120))} y={140} c={P.green} />
          </>
        ) : t < c5.list ? (
          <>
            <StreetSet t={t} />
            <Rain t={t} />
            {t >= c5.umbrella ? (
              <g transform={`translate(${Math.min(0, -120 + Math.floor((t - c5.umbrella) * 240))} 0)`}>
                <R x={146} y={118} w={30} h={6} c={P.red} />
                <R x={150} y={114} w={22} h={4} c={P.red} />
                <R x={160} y={124} w={2} h={14} c={P.outline} />
              </g>
            ) : null}
            <Sprite x={160} y={168} look={LOOKS.you} eye={t >= c5.umbrella + 0.5 ? 'wide' : 'sleepy'} mouth={t >= c5.umbrella + 0.5 ? 'smile' : 'frown'} arm={t >= c5.umbrella + 0.5 ? 'up' : 'down'} />
          </>
        ) : (
          <>
            <UIBack t={t} />
            <R x={108} y={8} w={104} h={166} c={P.outline} />
            <R x={112} y={16} w={96} h={150} c="#EDE6F2" />
            <Txt x={118} y={28} s={6} c={P.outline}>
              DEV'S LIST
            </Txt>
            {Array.from({length: Math.min(9, Math.floor((t - c5.list) * 4))}).map((_, i) => (
              <g key={i}>
                <R x={118} y={36 + i * 12} w={4} h={4} c={P.green} />
                <R x={126} y={37 + i * 12} w={40 + ((i * 17) % 36)} h={2} c={P.grey} />
              </g>
            ))}
            {t >= c5.odds2 ? (
              <g transform={`translate(0 ${hop(t, c5.odds2, 2)})`}>
                <Speech cx={160} y={146} text="WHAT ARE THE ODDS?" tx={160} s={5} />
              </g>
            ) : null}
          </>
        )}
      </Stage>
      <Sfx at={c5.week} s="click-8bit" />
      <Sfx at={c5.clover} s="high-up" v={0.3} />
      {Array.from({length: 6}).map((_, i) => (
        <Sfx key={i} at={c5.another + i * 0.35} s="pep-sound-3" v={0.2} r={1 + i * 0.05} />
      ))}
      <Sfx at={c5.study} s="click-8bit" />
      <Ticks t0={c5.odds} t1={c5.odds + 0.8} n={5} v={0.2} />
      <Sfx at={c5.jar} s="card-place-1" v={0.5} />
      <Sfx at={c5.quiz} s="click-8bit" />
      <Sfx at={c5.quiz + 1.4} s="confirmation-001" v={0.45} />
      <Sfx at={c5.raffle} s="click-8bit" r={1.1} />
      <Sfx at={c5.giveaway} s="click-8bit" r={1.2} />
      <Sfx at={c5.pizza} s="click-8bit" r={1.3} />
      <Sfx at={c5.parking} s="whoosh-fast.wav" v={0.35} />
      <Sfx at={c5.umbrella} s="cloth-2" v={0.6} />
      <Sfx at={c5.list} s="notification-pop" v={0.4} />
      <Sfx at={c5.odds2} s="pep-sound-3" />
    </>
  );
};

// ═════════════════════════ 6 · Real luck research ═════════════════════════
const c6 = {
  scientists: at('Real scientists'),
  famous: at('famous experiment'),
  count: at('count the photos'),
  page: at('On page two'),
  stop: at('stop counting'),
  lucky: at('lucky tended'),
  unlucky: at('Unlucky people'),
  noticing: at('noticing'),
  yours: at("Yours isn't"),
};

const Stopwatch: React.FC<{cx: number; y: number; text: string; c: string}> = ({cx, y, text, c}) => (
  <g>
    <R x={cx - 2} y={y - 4} w={4} h={4} c={P.metal} />
    <R x={cx - 16} y={y} w={32} h={20} c={P.outline} />
    <R x={cx - 15} y={y + 1} w={30} h={18} c={P.white} />
    <Txt x={cx} y={y + 14} s={7} a="middle" c={c}>
      {text}
    </Txt>
  </g>
);

export const ResearchScene: React.FC = () => {
  const t = useT();
  const unluckySecs = Math.round(count(t, c6.unlucky, c6.unlucky + 2.2, 0, 120));
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {t < c6.famous ? (
          <>
            <Sprite x={160} y={140 + bob(t)} look={SCIENTIST} eye="open" mouth="smile" arm="out" />
            <R x={168} y={118} w={8} h={10} c={P.wainscot} />
            <R x={169} y={119} w={6} h={8} c={P.white} />
          </>
        ) : t < c6.lucky ? (
          <>
            <Paper x={70} y={20} w={180} h={140}>
              <R x={80} y={28} w={160} h={8} c={P.outline} />
              {Array.from({length: 12}).map((_, i) => (
                <R key={i} x={82 + (i % 4) * 40} y={44 + Math.floor(i / 4) * 34} w={32} h={24} c={['#8FD3E8', '#C9A03A', '#B05FA0', '#6E8C7A'][i % 4]} />
              ))}
              {t >= c6.page ? (
                <g>
                  <R x={84} y={70} w={152} h={46} c={P.red} />
                  <R x={86} y={72} w={148} h={42} c={P.white} />
                  <Txt x={160} y={98} s={9} a="middle" c={P.red}>
                    STOP
                  </Txt>
                  <Txt x={160} y={110} s={6} a="middle" c={P.outline}>
                    COUNTING
                  </Txt>
                </g>
              ) : null}
            </Paper>
            {t >= c6.count && t < c6.page ? <Plate cx={160} y={4} text="COUNT PHOTOS" s={6} /> : null}
          </>
        ) : t < c6.noticing ? (
          <>
            <R x={159} y={10} w={2} h={160} c={P.goldDark} />
            <Sprite x={80} y={140} look={LOOKS.stranger3} eye="wide" mouth="smile" />
            <Stopwatch cx={80} y={40} text="0:03" c={P.green} />
            <Plate cx={80} y={74} text="LUCKY" s={7} rim={P.green} />
            {t >= c6.unlucky ? (
              <>
                <Sprite x={240} y={140} look={LOOKS.stranger1} eye="sleepy" mouth="frown" />
                <Stopwatch cx={240} y={40} text={`${Math.floor(unluckySecs / 60)}:${String(unluckySecs % 60).padStart(2, '0')}`} c={P.red} />
                <Plate cx={240} y={74} text="UNLUCKY" s={7} rim={P.red} />
              </>
            ) : null}
          </>
        ) : t < c6.yours ? (
          <>
            <g transform="translate(130 50) scale(4)">
              <R x={3} y={0} w={10} h={2} c={P.white} />
              <R x={0} y={2} w={16} h={6} c={P.white} />
              <R x={3} y={8} w={10} h={2} c={P.white} />
              <R x={6} y={2} w={4} h={6} c={P.blue} />
            </g>
            <Plate cx={160} y={110} text="NOTICE" s={8} />
          </>
        ) : (
          <>
            <Sprite x={160} y={130} look={LOOKS.you} eye="sleepy" mouth="smile" />
            <Sparkles cx={160} cy={108} t={t} r={30} />
            {Array.from({length: Math.min(10, Math.floor((t - c6.yours) * 5))}).map((_, i) => (
              <Clover key={i} x={100 + ((i * 41) % 120)} y={60 + ((i * 29) % 80)} />
            ))}
          </>
        )}
      </Stage>
      <Sfx at={c6.scientists} s="click-8bit" />
      <Sfx at={c6.famous} s="book-flip-3" />
      <Sfx at={c6.count} s="click-8bit" />
      <Sfx at={c6.page} s="pep-sound-3" />
      <Sfx at={c6.lucky} s="confirmation-001" v={0.45} />
      <Ticks t0={c6.unlucky} t1={c6.unlucky + 2.1} n={10} v={0.2} />
      <Sfx at={c6.noticing} s="click-8bit" />
      <Sfx at={c6.yours} s="coin-collect" v={0.4} />
    </>
  );
};
