import React from 'react';
import {bob, count, Emote, Heart, hop, ItemBox, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {StreetSet} from '../video/sets';
import {Bed, BedroomSet, Paper} from '../luck/kit';
import {Menu} from '../nvidia/kit';
import {AIChip, at, Bank, C, CardReader, Check, Cross, Key, Mia, NURSE, Padlock, Page, Perelman, Pizza, Room, SUIT, Thought, Whiteboard, WorldMap} from './kit';

/** Kitchen table set (reused for homework + pizza). */
const Kitchen: React.FC = () => (
  <g>
    <R x={-20} y={-20} w={360} h={170} c="#E3B07A" />
    {Array.from({length: 12}).map((_, i) => (
      <R key={i} x={i * 30} y={0} w={14} h={150} c="#D9A06A" />
    ))}
    <R x={-20} y={150} w={360} h={40} c="#7E4A34" />
    <R x={70} y={118} w={180} h={6} c="#9B4A32" />
    <R x={80} y={124} w={4} h={26} c={P.outline} />
    <R x={236} y={124} w={4} h={26} c={P.outline} />
  </g>
);

// ═════════════════════ 7 · Day one ═════════════════════
const c7 = {
  d1: at('Day one feels'),
  flow: at('air and water flow'),
  weather: at('Weather forecasts'),
  best: at('best day in the history'),
  frac: at('fractions homework'),
  whyLearn: at('Why do I need to learn this'),
  already: at('already knows everything'),
  laugh: at('You laugh.'),
  stop: at('Then you stop laughing'),
};

export const DayOneScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c7.whyLearn ? [60, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c7.frac ? (
          <>
            <StreetSet t={t} />
            {t < c7.flow ? <Plate cx={160} y={20} text="DAY 1" s={10} /> : null}
            {Array.from({length: 14}).map((_, i) => (
              <R key={i} x={(i * 41 + step * 5) % 320} y={(i * 19 + step * 4) % 120} w={3} h={3} c={[P.gold, P.red, C.ok, C.cyan][i % 4]} />
            ))}
            {t >= c7.flow && t < c7.weather
              ? [0, 1, 2, 3].map((i) => <R key={i} x={((step * 8 + i * 80) % 360) - 40} y={40 + i * 14} w={40} h={2} c={P.white} o={0.8} />)
              : null}
            {t >= c7.weather && t < c7.best ? (
              <g>
                <R x={110} y={30} w={100} h={60} c={P.outline} />
                <R x={114} y={34} w={92} h={52} c={P.sky} />
                <R x={150} y={44} w={20} h={20} c={P.gold} />
                <Check x={184} y={66} />
                <Txt x={160} y={102} s={6} a="middle" c={P.white}>
                  FORECAST
                </Txt>
              </g>
            ) : null}
            {[0, 1, 2, 3, 4].map((i) => (
              <Sprite key={i} x={60 + i * 50} y={170 + (t >= c7.best ? hop(t, c7.best + i * 0.15, 3) : 0)} look={[LOOKS.man, LOOKS.woman, LOOKS.you, LOOKS.read, LOOKS.stranger1][i]} eye="wide" mouth="smile" arm={t >= c7.best ? 'up' : 'down'} />
            ))}
            {t >= c7.best ? <Plate cx={160} y={40} text="BEST DAY EVER" s={8} /> : null}
            {t >= c7.best ? (
              <g transform={`translate(0 ${bob(t)})`}>
                <Heart x={110} y={110} />
                <Heart x={210} y={106} />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <Kitchen />
            <Mia x={120} y={150 + (t >= c7.already ? hop(t, c7.already, 3) : 0)} eye="open" mouth={t >= c7.already ? 'open' : 'flat'} arm={t >= c7.already && t < c7.laugh ? 'up' : 'down'} />
            <Sprite x={200} y={150 + (t >= c7.laugh && t < c7.stop ? hop(t, c7.laugh, 3) : 0)} flip look={LOOKS.you} eye="open" mouth={t >= c7.laugh && t < c7.stop ? 'open' : 'flat'} />
            <R x={140} y={110} w={34} h={8} c={P.white} />
            <Txt x={157} y={116} s={4} a="middle" c={P.outline}>
              1/2+1/4
            </Txt>
            {t < c7.whyLearn ? <Plate cx={160} y={60} text="1/2 + 1/4" s={8} /> : null}
            {t >= c7.whyLearn && t < c7.laugh ? <Speech cx={120} y={92} text={t >= c7.already ? 'AI KNOWS ALL!' : 'WHY LEARN THIS?'} tx={120} s={6} /> : null}
            {t >= c7.laugh && t < c7.stop ? <Emote x={204} y={104} ch="HA" /> : null}
            {t >= c7.stop ? <Emote x={204} y={104} ch="..." /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c7.d1} s="confirmation-002" v={0.35} />
      <Sfx at={c7.flow} s="whoosh-soft.wav" v={0.35} />
      <Sfx at={c7.weather} s="click-8bit" />
      <Sfx at={c7.best} s="high-up" v={0.3} />
      <Sfx at={c7.frac} s="click-8bit" />
      <Sfx at={c7.laugh} s="jump-8bit" v={0.3} />
      <Sfx at={c7.stop} s="click-8bit" r={0.8} />
    </>
  );
};

// ═════════════════════ 8 · Day two: banks freeze ═════════════════════
const c8 = {
  d2: at('Day two, the banks freeze'),
  shortcut: at('found a shortcut'),
  crack: at('A fast way to crack'),
  notYet: at('Nobody has used it yet'),
  dark: at('Card machines go dark'),
  shop: at('Online shopping stops'),
  newLock: at('Every bank needs a new lock'),
  understand: at('someone has to understand'),
};

export const DayTwoScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const frozen = Math.min(5, Math.floor((t - c8.d2) / 0.3) + 1);
  const keyX = t < c8.crack ? 60 : Math.min(150, 60 + Math.floor((t - c8.crack) * 60));
  return (
    <>
      <Stage vb={t >= c8.dark && t < c8.shop ? [80, 45, 160, 90] : [0, 0, 320, 180]}>
        {t < c8.shortcut ? (
          <>
            <UIBack t={t} c="#1E3A5A" />
            <Plate cx={160} y={16} text="DAY 2" s={10} />
            {[0, 1, 2, 3, 4].map((i) => (
              <Bank key={i} x={20 + i * 58} y={80} frozen={i < frozen} />
            ))}
          </>
        ) : t < c8.dark ? (
          <>
            <UIBack t={t} c="#1E1636" />
            {t < c8.crack ? (
              <>
                <Paper x={90} y={30} w={140} h={110}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <R key={i} x={100} y={44 + i * 14} w={120 - i * 12} h={3} c={P.grey} />
                  ))}
                </Paper>
                <Key x={140 + Math.min(40, Math.floor((t - c8.shortcut) * 30))} y={100} t={t} />
                <Plate cx={160} y={150} text="SHORTCUT" s={8} />
              </>
            ) : (
              <>
                <Padlock cx={200} cy={100} k={2} t={t} broken={step % 4 < 1} />
                <Key x={keyX} y={96} t={t} />
                {t >= c8.notYet ? <Plate cx={160} y={20} text="NOT YET" s={8} rim={P.red} /> : null}
                {t >= c8.notYet ? <Emote x={150} y={70} ch="!" /> : null}
              </>
            )}
          </>
        ) : t < c8.newLock ? (
          <>
            <UIBack t={t} />
            <CardReader cx={160} cy={90} text="DECLINED" />
            {t >= c8.shop ? (
              <g>
                <R x={220} y={80} w={30} h={20} c={P.outline} />
                <R x={222} y={82} w={26} h={14} c="#BDBDBD" />
                <R x={224} y={100} w={4} h={4} c={P.outline} />
                <R x={242} y={100} w={4} h={4} c={P.outline} />
                <Cross x={228} y={60} k={2} />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <UIBack t={t} c="#1E3A5A" />
            <Padlock cx={110} cy={100} k={2} t={t} blueprint />
            {t < c8.understand ? <Plate cx={110} y={20} text="NEW LOCK?" s={8} /> : null}
            {t >= c8.understand ? (
              <>
                <Key x={200} y={90} t={t} />
                <Plate cx={220} y={50 + bob(t)} text="WHY?" s={14} />
              </>
            ) : null}
          </>
        )}
      </Stage>
      <Sfx at={c8.d2} s="glitch-004" v={0.4} />
      <Sfx at={c8.shortcut} s="phase-jump-2" v={0.3} />
      <Sfx at={c8.crack} s="metal-latch" v={0.35} />
      <Sfx at={c8.notYet} s="pep-sound-3" v={0.35} />
      <Sfx at={c8.dark} s="error-buzz" v={0.3} />
      <Sfx at={c8.shop} s="click-8bit" />
      <Sfx at={c8.newLock} s="pep-sound-3" v={0.3} />
      <Sfx at={c8.understand} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 9 · Day three: the calls ═════════════════════
const c9 = {
  d3: at('Day three, the calls'),
  under: at('sits right underneath'),
  map: at('like a map'),
  see: at('You start to see why'),
  handful: at('only a handful'),
  tech: at('Then a tech company calls'),
  ten: at('Ten million dollars'),
  sign: at('Sign tonight'),
  sell: at('sell it to every bank'),
};

export const DayThreeScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const path = t < c9.map ? 0 : Math.min(8, Math.floor((t - c9.map) / 0.4) + 1);
  return (
    <>
      <Stage vb={t >= c9.ten && t < c9.sign ? [100, 30, 160, 90] : [0, 0, 320, 180]}>
        {t < c9.under ? (
          <>
            <Room t={t} />
            <Plate cx={160} y={6} text="DAY 3" s={10} />
            <Sprite x={110} y={150} look={LOOKS.you} eye="wide" mouth="open" arm="phone" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${step % 2 ? 1 : 0} 0)`}>
                {(step + i) % 3 === 0 ? <Emote x={90 + i * 20} y={92 - i * 6} ch="!" /> : null}
              </g>
            ))}
          </>
        ) : t < c9.handful ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <Whiteboard x={30} y={30} w={130} h={90} gold />
            <g opacity={0.85}>
              <Paper x={160} y={30} w={130} h={90}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <R key={i} x={170} y={44 + i * 14} w={110 - i * 10} h={3} c={P.grey} />
                ))}
              </Paper>
            </g>
            {Array.from({length: path}).map((_, i) => (
              <R key={i} x={60 + i * 26} y={70 + (i % 2 ? -12 : 12)} w={20} h={3} c={P.gold} />
            ))}
            {t >= c9.see ? (
              <>
                <Sprite x={160} y={170} look={LOOKS.you} eye="wide" mouth="open" />
                <Emote x={164} y={126} ch="!" />
                <Sparkles cx={160} cy={150} t={t} r={30} />
              </>
            ) : null}
          </>
        ) : t < c9.tech ? (
          <>
            <UIBack t={t} />
            {Array.from({length: 20}).map((_, i) => (
              <Sprite key={i} x={20 + (i % 10) * 31} y={90 + Math.floor(i / 10) * 60} look={i === 7 ? LOOKS.you : [LOOKS.man, LOOKS.woman, LOOKS.read][i % 3]} eye="open" mouth="flat" />
            ))}
            {Array.from({length: 20}).map((_, i) =>
              [3, 7, 12, 16].includes(i) ? null : <R key={i} x={12 + (i % 10) * 31} y={56 + Math.floor(i / 10) * 60} w={18} h={36} c={P.plum} o={0.7} />,
            )}
            <Plate cx={160} y={8} text="1 OF 5" s={8} />
          </>
        ) : (
          <>
            <UIBack t={t} c="#2A1018" />
            <R x={40} y={20} w={110} h={150} c={P.outline} />
            <R x={46} y={30} w={98} h={128} c="#3A4660" />
            <Sprite x={95} y={150} look={SUIT} eye="sleepy" mouth="smile" arm="out" />
            {t >= c9.ten ? (
              <g transform="translate(200 60) scale(1)">
                <ItemBox cx={0} y={0} text={`$${Math.round(count(t, c9.ten, c9.ten + 1, 0, 10000000)).toLocaleString('en-US')}`} icon="coin" />
              </g>
            ) : null}
            {t >= c9.sign ? (
              <Paper x={180} y={90} w={60} h={70}>
                <R x={188} y={140} w={44} h={2} c={P.outline} />
                <Txt x={210} y={110} s={4} a="middle" c={P.redDark}>
                  SIGN TONIGHT
                </Txt>
              </Paper>
            ) : null}
            {t >= c9.sell ? [0, 1, 2].map((i) => <Bank key={i} x={252} y={20 + i * 50} />) : null}
          </>
        )}
      </Stage>
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c9.d3 + i * 0.5} s="notification-pop" v={0.3} r={1 + i * 0.1} />
      ))}
      <Sfx at={c9.under} s="phase-jump-2" v={0.3} />
      <Ticks t0={c9.map} t1={c9.map + 2.8} n={6} v={0.2} />
      <Sfx at={c9.see} s="high-up" v={0.3} />
      <Sfx at={c9.handful} s="click-8bit" />
      <Sfx at={c9.tech} s="notification-pop" />
      <Ticks t0={c9.ten} t1={c9.ten + 0.9} n={6} />
      <Sfx at={c9.ten + 1} s="coin-collect" v={0.4} />
      <Sfx at={c9.sign} s="card-place-1" />
      <Sfx at={c9.sell} s="handle-coins-2" v={0.35} />
    </>
  );
};

// ═════════════════════ 10 · Quick question ═════════════════════
const c10 = {quick: at('Quick question'), opts: at('would you sell it'), comments: at('Tell me in the comments')};

export const QuestionScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={16} text="QUICK QUESTION" s={8} />
        <Sprite x={160} y={86 + bob(t)} look={LOOKS.you} eye="open" mouth="flat" />
        <Emote x={166} y={36} ch="?" />
        {t >= c10.opts ? <Menu cy={98} a="SELL IT" b="GIVE IT AWAY" choice={step % 12 < 6 ? 0 : 1} t={t} /> : null}
        {t >= c10.comments ? (
          <g transform={`translate(0 ${hop(t, c10.comments, 3)})`}>
            <R x={70} y={146} w={30} h={20} c={P.outline} />
            <R x={72} y={148} w={26} h={16} c={P.white} />
            {[76, 83, 90].map((x) => (
              <R key={x} x={x} y={155} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c10.quick} s="confirmation-002" v={0.35} />
      <Sfx at={c10.opts} s="click-8bit" />
      <Sfx at={c10.comments} s="click-8bit" />
    </>
  );
};

// ═════════════════════ 11 · Sleepless night ═════════════════════
const c11 = {
  sleep: at("You don't sleep"),
  perelman: at('You think about Perelman'),
  nurse: at('the nurse down the street'),
  miaQ: at("And you think about Mia's question"),
  four: at('At four in the morning'),
  notAns: at("You don't post the answer"),
  forty: at('Forty pages'),
  lock: at("how to build a lock it can't open"),
  free: at('Free.'),
};

export const NightScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c11.forty && t < c11.lock ? [60, 60, 160, 90] : [0, 0, 320, 180]}>
        {t < c11.four ? (
          <>
            <BedroomSet t={t} />
            <Bed x={40 + (step % 10 < 2 ? 2 : 0)} y={118} who={LOOKS.you} eyes={step % 14 === 0 ? 'closed' : 'wide'} />
            <ItemBox cx={46} y={8} text={`${2 + Math.floor(Math.floor((t - c11.sleep) * 8) / 60)}:${String(Math.floor((t - c11.sleep) * 8) % 60).padStart(2, '0')} AM`} icon="none" />
            {t >= c11.perelman && t < c11.nurse ? (
              <Thought x={120} y={24} w={110} h={70}>
                <Perelman x={150} y={86} eye="open" mouth="flat" arm="out" />
                <Txt x={196} y={50} s={5} a="middle" c={P.outline}>
                  NO THANKS
                </Txt>
              </Thought>
            ) : null}
            {t >= c11.nurse && t < c11.miaQ ? (
              <Thought x={120} y={24} w={110} h={70}>
                <Sprite x={146} y={86} look={NURSE} eye="sleepy" mouth="frown" />
                <R x={170} y={60} w={40} h={20} c={P.red} />
                <Txt x={190} y={73} s={4} a="middle">
                  DECLINED
                </Txt>
              </Thought>
            ) : null}
            {t >= c11.miaQ ? (
              <Thought x={120} y={24} w={110} h={70}>
                <Mia x={150} y={86} eye="open" mouth="flat" />
                <Txt x={196} y={56} s={8} a="middle" c={P.outline}>
                  WHY?
                </Txt>
              </Thought>
            ) : null}
          </>
        ) : (
          <>
            <Room t={t} night lamp board={false} />
            <ItemBox cx={46} y={8} text="4:00 AM" icon="none" />
            <R x={190} y={118} w={80} h={6} c="#9B4A32" />
            <R x={210} y={96} w={40} h={22} c={P.outline} />
            <R x={212} y={98} w={36} h={16} c={P.sky} />
            <Sprite x={180} y={150 + (t < c11.notAns ? hop(t, c11.four, 3) : 0)} look={LOOKS.you} eye="wide" mouth="smile" arm="out" />
            {t < c11.notAns ? <Sparkles cx={180} cy={120} t={t} r={22} /> : null}
            {t >= c11.notAns && t < c11.forty ? (
              <g>
                <Plate cx={100} y={40} text="ANSWER" s={8} />
                {t >= c11.notAns + 0.8 ? <R x={60} y={48} w={80} h={3} c={P.red} /> : null}
                {t >= c11.notAns + 1.5 ? <Plate cx={100} y={70} text="EXPLANATION" s={8} rim={C.ok} /> : null}
              </g>
            ) : null}
            {t >= c11.forty && t < c11.lock ? (
              <g>
                {[0, 1, 2].map((i) => (
                  <Page key={i} x={150 + ((step * 6 + i * 30) % 60)} y={70 - i * 8} />
                ))}
                <ItemBox cx={140} y={64} text={`${Math.round(count(t, c11.forty, c11.forty + 2.5, 1, 40))} PAGES`} icon="none" />
              </g>
            ) : null}
            {t >= c11.lock ? (
              <g>
                <Padlock cx={100} cy={90} k={1} t={t} />
                {t >= c11.free ? <Plate cx={100} y={30} text="FREE" s={12} rim={C.ok} /> : null}
              </g>
            ) : null}
          </>
        )}
      </Stage>
      <Sfx at={c11.sleep} s="hover-tick" />
      <Sfx at={c11.perelman} s="pep-sound-3" v={0.3} />
      <Sfx at={c11.nurse} s="error-buzz" v={0.2} />
      <Sfx at={c11.miaQ} s="click-8bit" />
      <Sfx at={c11.four} s="high-up" v={0.3} />
      <Sfx at={c11.notAns + 0.8} s="metal-latch" v={0.3} />
      <Ticks t0={c11.forty} t1={c11.forty + 2.4} n={8} v={0.2} />
      <Sfx at={c11.lock} s="confirmation-001" v={0.35} />
      <Sfx at={c11.free} s="coin-collect" v={0.4} />
    </>
  );
};

// ═════════════════════ 12 · Publish ═════════════════════
const c12 = {
  publish: at('You hit publish'),
  sleepZ: at('And you go to sleep'),
  continents: at('banks on three continents'),
  beep: at('card machines start beeping'),
  noBack: at("doesn't call back"),
  million: at('Nobody gives you a million'),
  reads: at('two hundred million times'),
  isTrue: at('something is true'),
  wantWhy: at('They want to know why'),
};

export const PublishScene: React.FC = () => {
  const t = useT();
  const lit = t < c12.continents ? 0 : Math.min(9, Math.floor((t - c12.continents) / 0.4) + 1);
  const pressed = t >= c12.publish && t < c12.publish + 0.3;
  return (
    <>
      <Stage vb={t >= c12.beep && t < c12.noBack ? [80, 20, 160, 90] : [0, 0, 320, 180]}>
        {t < c12.sleepZ ? (
          <>
            <UIBack t={t} />
            <g transform={`translate(0 ${pressed ? 3 : 0})`}>
              <R x={90} y={70} w={140} h={40} c={C.ok} />
              <R x={90} y={106} w={140} h={4} c="#2B7A50" />
              <Txt x={160} y={96} s={12} a="middle">
                PUBLISH
              </Txt>
            </g>
          </>
        ) : t < c12.continents ? (
          <>
            <BedroomSet t={t} />
            <Bed x={60} y={118} who={LOOKS.you} eyes="closed" />
            <Emote x={90} y={86 - Math.floor((t - c12.sleepZ) * 6) % 12} ch="Z" />
          </>
        ) : t < c12.beep ? (
          <WorldMap t={t} lit={lit} />
        ) : t < c12.noBack ? (
          <>
            <UIBack t={t} />
            <CardReader cx={160} cy={90} text="APPROVED" ok />
          </>
        ) : t < c12.reads ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <R x={40} y={20} w={110} h={150} c={P.outline} />
            <R x={46} y={30} w={98} h={128} c="#141018" />
            {t >= c12.million ? (
              <g>
                <ItemBox cx={230} y={60} text="$0" icon="coin" />
                <ItemBox cx={230} y={100} text="$0" icon="coin" />
              </g>
            ) : null}
          </>
        ) : t < c12.isTrue ? (
          <>
            <UIBack t={t} />
            <Paper x={110} y={20} w={100} h={100}>
              {[0, 1, 2, 3, 4].map((i) => (
                <R key={i} x={120} y={34 + i * 14} w={80 - i * 8} h={3} c={P.grey} />
              ))}
            </Paper>
            <g transform="translate(160 132) scale(2)">
              <ItemBox cx={0} y={0} text={`${Math.round(count(t, c12.reads, c12.reads + 1.6, 0, 200000000)).toLocaleString('en-US')}`} icon="none" />
            </g>
          </>
        ) : (
          <>
            <UIBack t={t} />
            {t < c12.wantWhy ? <Check x={140} y={60} k={3} /> : <Plate cx={160} y={60} text="WHY?" s={20} />}
            {t >= c12.wantWhy ? <Sparkles cx={160} cy={80} t={t} r={80} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c12.publish} s="confirmation-002" v={0.35} />
      <Sfx at={c12.continents} s="switch-on" v={0.35} />
      <Sfx at={c12.continents + 1.2} s="switch-on" v={0.35} r={1.1} />
      <Sfx at={c12.continents + 2.4} s="switch-on" v={0.35} r={1.2} />
      <Sfx at={c12.beep} s="confirmation-001" v={0.35} />
      <Sfx at={c12.noBack} s="switch-off" v={0.4} />
      <Sfx at={c12.million} s="click-8bit" />
      <Ticks t0={c12.reads} t1={c12.reads + 1.5} n={10} />
      <Sfx at={c12.reads + 1.6} s="coin-collect" v={0.4} />
      <Sfx at={c12.wantWhy} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 13 · Pizza fractions ═════════════════════
const c13 = {sunday: at('On Sunday'), noGive: at("This time, you don't give"), pizza: at('You draw a pizza'), gets: at('She actually gets it'), thats: at("That's why")};

export const PizzaScene: React.FC = () => {
  const t = useT();
  const hl = t < c13.pizza + 1.5 ? 0 : t < c13.pizza + 2.8 ? 1 : 2;
  return (
    <>
      <Stage vb={t >= c13.pizza && t < c13.gets ? [80, 30, 160, 90] : t >= c13.noGive && t < c13.pizza ? [60, 70, 160, 90] : [0, 0, 320, 180]}>
        <Kitchen />
        <Mia x={110} y={150 + (t >= c13.thats ? hop(t, c13.thats, 3) : bob(t))} eye={t >= c13.gets ? 'wide' : 'open'} mouth={t >= c13.gets ? 'smile' : 'flat'} arm={t >= c13.thats ? 'up' : 'down'} />
        <Sprite x={220} y={150} flip look={LOOKS.you} eye="open" mouth="smile" arm={t >= c13.pizza ? 'out' : 'down'} />
        {t < c13.pizza ? <Plate cx={160} y={20} text="SUNDAY" s={8} /> : null}
        {t >= c13.pizza ? <Pizza cx={160} cy={76} r={26} split={t >= c13.pizza + 0.8} hl={hl} /> : null}
        {t >= c13.pizza + 1.5 && t < c13.gets ? <Plate cx={210} y={40} text={hl >= 2 ? '1/2' : '1/4'} s={10} /> : null}
        {t >= c13.gets && t < c13.thats ? <Emote x={114} y={104} ch="!" /> : null}
        {t >= c13.gets ? <Sparkles cx={110} cy={124} t={t} r={22} /> : null}
        {t >= c13.thats ? <Speech cx={110} y={92} text="THAT'S WHY!" tx={110} s={6} /> : null}
      </Stage>
      <Sfx at={c13.sunday} s="click-8bit" />
      <Sfx at={c13.pizza + 0.8} s="click-8bit" />
      <Sfx at={c13.pizza + 1.5} s="click-8bit" r={1.1} />
      <Sfx at={c13.pizza + 2.8} s="click-8bit" r={1.2} />
      <Sfx at={c13.gets} s="high-up" v={0.3} />
      <Sfx at={c13.thats} s="confirmation-002" v={0.35} />
    </>
  );
};

// ═════════════════════ 14 · Ending ═════════════════════
const c14 = {
  wb: at('you look at your whiteboard'),
  six: at('Six years.', 300),
  num: at('Number four thousand and twelve', 300),
  machine: at('Solved by a machine'),
  never: at('the machine never understood'),
  youDid: at('You did.'),
  aiMight: at('AI might solve every'),
  ask: at('someone to ask why'),
};

export const EndingScene: React.FC = () => {
  const t = useT();
  const vb: [number, number, number, number] =
    t >= c14.six && t < c14.num ? [200, 100, 80, 45] : t >= c14.num && t < c14.machine ? [200, 72, 80, 45] : t >= c14.machine && t < c14.never ? [200, 122, 80, 45] : [0, 0, 320, 180];
  return (
    <>
      <Stage vb={vb}>
        {t < c14.never ? (
          <>
            <Room t={t} night lamp solved />
            <ItemBox cx={240} y={112} text="6 YEARS" icon="none" />
            <Sprite x={110} y={150} look={LOOKS.you} eye="sleepy" mouth="flat" />
            {t >= c14.machine ? <ItemBox cx={240} y={140} text="0.3 SEC" neg icon="none" /> : null}
          </>
        ) : t < c14.aiMight ? (
          <>
            <UIBack t={t} c="#1E1636" />
            {t < c14.youDid ? (
              <>
                <AIChip cx={160} cy={100} k={2} t={t} mood="blank" />
                <Emote x={156} y={40 + bob(t)} ch="?" />
              </>
            ) : (
              <>
                <Sprite x={160} y={150 + hop(t, c14.youDid, 3)} look={LOOKS.you} eye="wide" mouth="smile" arm="up" />
                <Plate cx={160} y={60} text="UNDERSTOOD" s={10} rim={C.ok} />
                <Sparkles cx={160} cy={126} t={t} r={34} />
              </>
            )}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <AIChip cx={110} cy={110} k={1} t={t} />
            <Sprite x={210} y={130} flip look={LOOKS.you} eye="open" mouth="smile" />
            {t >= c14.ask ? <Plate cx={160} y={40} text="ASK WHY." s={16} /> : null}
            {t >= c14.ask ? <Sparkles cx={160} cy={60} t={t} r={90} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c14.wb} s="click-8bit" />
      <Sfx at={c14.six} s="click-8bit" />
      <Sfx at={c14.num} s="click-8bit" r={1.1} />
      <Sfx at={c14.machine} s="click-8bit" r={1.2} />
      <Sfx at={c14.never} s="pep-sound-3" v={0.3} />
      <Sfx at={c14.youDid} s="confirmation-001" v={0.35} />
      <Sfx at={c14.ask} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 15 · Outro ═════════════════════
const c15 = {so: at('what would you still want'), comments: at('Tell me in the comments', 328), subscribe: at('subscribe')};

export const OutroScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const pressed = t >= c15.subscribe && t < c15.subscribe + 0.3;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={14} text="WHAT WOULD YOU LEARN?" s={7} />
        <Sprite x={160} y={76 + bob(t)} look={LOOKS.you} eye="open" mouth="smile" />
        <Mia x={190} y={76} flip eye="open" mouth="smile" />
        <Emote x={166} y={34} ch="?" />
        <Menu cy={84} a="LEARN IT MYSELF" b="ASK THE AI" choice={step % 12 < 6 ? 0 : 1} t={t} />
        {t >= c15.comments ? (
          <g transform={`translate(0 ${hop(t, c15.comments, 3)})`}>
            <R x={70} y={134} w={30} h={20} c={P.outline} />
            <R x={72} y={136} w={26} h={16} c={P.white} />
            {[76, 83, 90].map((x) => (
              <R key={x} x={x} y={143} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
        {t >= c15.subscribe ? (
          <g transform={`translate(0 ${pressed ? 2 : 0})`}>
            <R x={146} y={132} w={104} h={22} c={P.redDark} />
            <R x={146} y={132} w={104} h={pressed ? 22 : 20} c={P.red} />
            <Txt x={198} y={146} s={7} a="middle">
              SUBSCRIBE
            </Txt>
          </g>
        ) : null}
        {t >= c15.subscribe + 0.4 ? <Sparkles cx={198} cy={142} t={t} r={60} /> : null}
      </Stage>
      <Sfx at={c15.so} s="confirmation-002" v={0.35} />
      <Sfx at={c15.comments} s="click-8bit" />
      <Sfx at={c15.subscribe} s="confirmation-001" v={0.4} />
    </>
  );
};

