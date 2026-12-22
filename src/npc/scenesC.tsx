import React from 'react';
import {bob, count, Emote, Heart, hop, ItemBox, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {Paper} from '../luck/kit';
import {Menu} from '../nvidia/kit';
import {at, BeachStreet, BigEye, C, CameraCone, Cart, ClockHUD, DEV, Dot, GlitchBars, LEO, Marker, Player, PLAYER2, Rooftop, Shield, SportsCar, You} from './kit';

/** Bus stop shelter; x = left, y = ground. */
const BusStop: React.FC<{x: number; y: number; hit?: boolean}> = ({x, y, hit}) => (
  <g transform={hit ? 'translate(1 0)' : undefined}>
    <R x={x} y={y - 46} w={50} h={4} c={P.outline} />
    <R x={x + 2} y={y - 42} w={2} h={42} c={P.outline} />
    <R x={x + 46} y={y - 42} w={2} h={42} c={P.outline} />
    <R x={x + 6} y={y - 40} w={38} h={24} c={P.sky} o={0.5} />
    <R x={x + 8} y={y - 14} w={34} h={3} c="#7E4A34" />
    <R x={x + 52} y={y - 40} w={10} h={10} c={P.blue} />
    <Txt x={x + 57} y={y - 33} s={5} a="middle">
      B
    </Txt>
  </g>
);

// ═════════════════════ 12 · One hour left ═════════════════════
const c12 = {
  eleven: at('Eleven p.m.'),
  hide: at('You could hide'),
  sell: at('Sell hot dogs', 180),
  getRob: at('Get robbed', 180),
  look: at('Look like every other NPC'),
  cant: at("But Dot can't hide"),
  only: at('The only thing that might save'),
  looking: at('If a player is looking'),
  one: at("There's one player on your street"),
  need: at('You need him two blocks'),
  weird: at('do something weird'),
};

export const HourScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const scan = Math.floor((t - c12.look) * 120) - 20;
  return (
    <>
      <Stage
        vb={
          t >= c12.weird
            ? [136, 100, 80, 45]
            : t >= c12.cant && t < c12.looking
              ? [60, 70, 160, 90]
              : t >= c12.hide && t < c12.look
                ? [96, 70, 160, 90]
                : [0, 0, 320, 180]
        }
      >
        {t < c12.looking || t >= c12.one ? (
          <>
            <BeachStreet t={t} mode="night" billboard="midnight" />
            <Cart x={150} y={150} />
            <You
              x={176}
              y={150 + (t >= c12.sell && t < c12.look ? hop(t, c12.sell, 1) + hop(t, c12.getRob, 1) : 0)}
              flip
              eye={t >= c12.weird ? 'sleepy' : 'open'}
              mouth={t >= c12.weird ? 'smile' : 'flat'}
              arm={t >= c12.getRob && t < c12.look ? 'up' : 'down'}
            />
            <Dot x={t >= c12.one ? 20 : 100} y={150} eye="open" mouth="flat" />
            {t >= c12.cant && step % 2 && t < c12.one ? <R x={92} y={114} w={16} h={36} c={P.red} o={0.35} /> : null}
            {t >= c12.look && t < c12.cant && scan < 340 ? <R x={scan} y={0} w={3} h={180} c={C.neonCyan} o={0.7} /> : null}
            {t >= c12.one ? <Player x={270} y={150} flip={false} look={LEO} t={t} tag="LEO" eye="open" mouth="flat" /> : null}
            {t >= c12.need && t < c12.weird ? (
              <g>
                <R x={60} y={30} w={200} h={40} c={P.outline} o={0.85} />
                <R x={70} y={48} w={180} h={2} c={P.grey} />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <R key={i} x={80 + i * 18} y={47} w={8} h={4} c={P.gold} o={i <= (step % 10) ? 1 : 0.3} />
                ))}
                <R x={76} y={44} w={8} h={10} c={P.pink} />
                <R x={238} y={44} w={8} h={10} c="#F5C542" />
                <Txt x={160} y={66} s={6} a="middle" c={P.gold}>
                  2 BLOCKS
                </Txt>
              </g>
            ) : null}
            {t >= c12.weird ? <Emote x={180} y={106} ch="!" /> : null}
            <ClockHUD text="11:00 PM" />
          </>
        ) : (
          <>
            <UIBack t={t} c="#1E1636" />
            <Player x={90} y={140} look={PLAYER2} t={t} eye="open" mouth="flat" />
            <CameraCone x={100} y={120} len={120} />
            <Dot x={200} y={140} eye="open" mouth="smile" />
            {t >= c12.looking + 1 ? <Shield x={200} y={140} t={t} /> : null}
            {t >= c12.looking + 1 ? <Plate cx={200} y={40} text="PROTECTED" s={7} rim={P.green} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c12.eleven} s="hover-tick" />
      <Sfx at={c12.hide} s="click-8bit" />
      <Sfx at={c12.sell} s="click-8bit" r={1.08} />
      <Sfx at={c12.getRob} s="click-8bit" r={1.16} />
      <Sfx at={c12.look} s="phase-jump-2" v={0.3} />
      <Sfx at={c12.cant} s="glitch-004" v={0.35} />
      <Sfx at={c12.looking} s="click-8bit" />
      <Sfx at={c12.looking + 1} s="high-up" v={0.3} />
      <Sfx at={c12.one} s="click-8bit" />
      <Sfx at={c12.need} s="click-8bit" r={1.1} />
      <Sfx at={c12.weird} s="pep-sound-3" v={0.35} />
    </>
  );
};

// ═════════════════════ 13 · The run ═════════════════════
const c13 = {
  breakAll: at('So you break every rule'),
  leave: at('You leave your route'),
  legs: at('Your legs glitch'),
  keep: at('You keep going'),
  push: at('You push your hot dog cart'),
  free: at('Free hot dogs', 200),
  turns: at('Leo turns around'),
  swerve: at('Cars swerve'),
  snapping: at('keeps snapping you back'),
  dontStop: at("You don't stop"),
  oneBlock: at('One block'),
  twoBlocks: at('Two blocks', 230),
  crash: at('You crash your cart'),
  camera: at("Leo's camera is pointed"),
};

export const RunScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const run = t < c13.push ? 0 : Math.min(120, Math.floor((t - c13.push) * 10));
  const youX = t < c13.leave ? 176 : t < c13.push ? 176 + Math.min(10, Math.floor((t - c13.leave) * 6)) : 186 - run;
  const jitter = (t >= c13.legs && t < c13.push) || (t >= c13.snapping && t < c13.dontStop) ? (step % 2 ? 3 : -3) : 0;
  return (
    <>
      <Stage vb={t >= c13.turns && t < c13.swerve ? [230, 86, 80, 45] : t >= c13.camera ? [20, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c13.leave ? (
          <>
            <UIBack t={t} />
            {['6AM RESET', 'NO FIGHTING', 'STAY ON PATH'].map((r, i) => (
              <g key={i}>
                <Plate cx={160} y={34 + i * 40} text={r} s={8} />
                {t >= c13.breakAll + 0.4 + i * 0.3 ? <R x={90} y={42 + i * 40} w={140} h={3} c={P.red} /> : null}
              </g>
            ))}
          </>
        ) : t < c13.oneBlock ? (
          <>
            <BeachStreet t={t} mode="night" />
            <Cart x={t >= c13.push ? 160 - run : 150} y={t >= c13.push ? 158 : 150} />
            <You x={youX + jitter} y={t >= c13.push ? 158 - (step % 2) : 150} flip={t >= c13.push} eye="wide" mouth={t >= c13.free ? 'open' : 'flat'} arm={t >= c13.push ? 'out' : 'down'} />
            {jitter !== 0 ? (
              <g opacity={0.35}>
                <You x={176} y={150} flip eye="open" />
              </g>
            ) : null}
            {jitter !== 0 && step % 3 === 0 ? <GlitchBars t={t} o={0.3} /> : null}
            {t >= c13.free && t < c13.turns + 1 ? <Speech cx={150} y={100} text="FREE HOT DOGS! FOLLOW ME!" tx={186} s={5} /> : null}
            <Player x={270} y={150} flip={t >= c13.turns} look={LEO} t={t} tag="LEO" eye={t >= c13.turns ? 'wide' : 'open'} mouth="open" />
            {t >= c13.turns && t < c13.swerve ? <Emote x={274} y={92} ch="!" /> : null}
            {t >= c13.swerve ? (
              <>
                <SportsCar x={40 + (step % 2 ? 4 : -4)} y={180} c={P.red} />
                <SportsCar x={230 + (step % 2 ? -4 : 4)} y={176} c={P.blue} />
              </>
            ) : null}
          </>
        ) : (
          <>
            <BeachStreet t={t} mode="night" palms={false} />
            <BusStop x={40} y={150} hit={t >= c13.crash && t < c13.crash + 0.3} />
            <Dot x={70} y={150} eye={t >= c13.crash ? 'wide' : 'open'} mouth="open" />
            <Cart x={t >= c13.crash ? 110 : Math.max(110, 260 - Math.floor((t - c13.oneBlock) * 30))} y={158} />
            <You x={t >= c13.crash ? 132 : Math.max(132, 282 - Math.floor((t - c13.oneBlock) * 30))} y={158 - (step % 2)} eye="wide" mouth="open" arm="out" flip />
            <Player x={t >= c13.crash ? 220 : Math.max(220, 330 - Math.floor((t - c13.oneBlock) * 30))} y={150} flip look={LEO} t={t} tag="LEO" eye="wide" mouth="open" arm="phone" />
            {t >= c13.crash
              ? [0, 1, 2, 3].map((i) => {
                  const k = Math.min(6, Math.floor((t - c13.crash) * 10));
                  return <R key={i} x={110 + (i - 1.5) * k * 4} y={124 - k * 3 + (k * k) / 3} w={8} h={3} c="#C9752E" />;
                })
              : null}
            {t >= c13.camera ? <CameraCone x={212} y={122} len={150} dir={-1} /> : null}
            {t >= c13.camera ? <Shield x={70} y={150} t={t} /> : null}
            {t >= c13.camera && step % 4 < 2 ? (
              <g>
                <R x={30} y={86} w={4} h={4} c={P.red} />
                <Txt x={38} y={90} s={5} c={P.red}>
                  REC
                </Txt>
              </g>
            ) : null}
            <Plate cx={160} y={20} text={t >= c13.twoBlocks ? '2 BLOCKS' : '1 BLOCK'} s={8} />
          </>
        )}
        <ClockHUD text={`11:${45 + Math.min(14, Math.floor((t - c13.breakAll) / 2.2))} PM`} />
      </Stage>
      <Sfx at={c13.breakAll} s="metal-latch" v={0.35} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c13.breakAll + 0.4 + i * 0.3} s="click-8bit" v={0.3} r={1 + i * 0.08} />
      ))}
      <Sfx at={c13.leave} s="jump-8bit" v={0.35} />
      <Sfx at={c13.legs} s="glitch-004" v={0.45} />
      <Sfx at={c13.push} s="whoosh-fast.wav" v={0.4} />
      <Sfx at={c13.turns} s="jump-8bit" v={0.35} />
      <Sfx at={c13.swerve} s="whoosh-soft.wav" v={0.4} />
      <Sfx at={c13.swerve + 0.5} s="whoosh-soft.wav" v={0.35} r={1.2} />
      <Sfx at={c13.snapping} s="glitch-004" v={0.4} />
      <Sfx at={c13.snapping + 0.7} s="glitch-004" v={0.35} r={1.1} />
      <Sfx at={c13.oneBlock} s="click-8bit" />
      <Sfx at={c13.twoBlocks} s="click-8bit" r={1.1} />
      <Sfx at={c13.crash} s="impact-wood-medium-000" v={0.45} />
      <Sfx at={c13.camera} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 14 · Midnight ═════════════════════
const c14 = {
  e59: at('Eleven fifty-nine'),
  hands: at('Your hands are flickering'),
  broken: at('the most broken NPC'),
  grabs: at('Dot grabs your arm'),
  shouldnt: at("You shouldn't have done this"),
  bd: at('Beautiful day in Vice City', 250),
  mid: at('Midnight.', 254),
  white: at('Everything goes white'),
};

export const MidnightScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const whiteK = t < c14.mid ? 0 : Math.min(4, Math.floor((t - c14.mid) / 0.12) + 1);
  return (
    <>
      <Stage vb={t < c14.grabs ? [0, 0, 320, 180] : [40, 70, 160, 90]}>
        {t < c14.hands ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <g transform="translate(160 60) scale(3)">
              <ItemBox cx={0} y={0} text="11:59" icon="none" />
            </g>
          </>
        ) : t < c14.grabs ? (
          <>
            <UIBack t={t} c="#1E1636" />
            {[0, 1].map((i) => (
              <g key={i} opacity={step % 2 === i ? 1 : 0.35}>
                <R x={100 + i * 80} y={70} w={40} h={50} c={P.skin} />
                <R x={100 + i * 80} y={60} w={10} h={14} c={P.skin} />
                <R x={112 + i * 80} y={56} w={10} h={18} c={P.skin} />
                <R x={124 + i * 80} y={58} w={10} h={16} c={P.skin} />
              </g>
            ))}
            {t >= c14.broken ? <Plate cx={160} y={140} text="MOST BROKEN NPC" s={7} rim={P.red} /> : null}
            {step % 3 === 0 ? <GlitchBars t={t} o={0.35} /> : null}
          </>
        ) : (
          <>
            <BeachStreet t={t} mode="night" palms={false} />
            <Dot x={100} y={150} flip={false} eye="open" mouth="flat" arm="out" />
            <g opacity={step % 2 ? 1 : 0.6}>
              <You x={132} y={150} flip eye="open" mouth="smile" />
            </g>
            {t >= c14.shouldnt && t < c14.bd ? <Speech cx={110} y={92} text="YOU SHOULDN'T HAVE." tx={100} s={5} /> : null}
            {t >= c14.bd && t < c14.mid ? <Speech cx={130} y={92} text="BEAUTIFUL DAY IN VICE CITY." tx={132} s={5} /> : null}
            {t >= c14.mid ? <ClockHUD text="12:00" /> : null}
            {whiteK > 0 ? (
              <g>
                <R x={0} y={0} w={320} h={whiteK * 23} c={P.white} />
                <R x={0} y={180 - whiteK * 23} w={320} h={whiteK * 23} c={P.white} />
              </g>
            ) : null}
            {t >= c14.white ? <R x={-20} y={-20} w={360} h={220} c={P.white} /> : null}
            {t >= c14.white && step % 6 === 0 ? <R x={160 + (step % 30)} y={130} w={1} h={1} c={P.grey} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c14.e59} s="hover-tick" />
      <Sfx at={c14.hands} s="glitch-004" v={0.4} />
      <Sfx at={c14.broken} s="click-8bit" />
      <Sfx at={c14.grabs} s="click-8bit" />
      <Sfx at={c14.bd} s="high-up" v={0.3} />
      <Sfx at={c14.mid} s="phase-jump-2" v={0.35} />
    </>
  );
};

// ═════════════════════ 15 · Morning after ═════════════════════
const c15 = {
  six: at('Six a.m.'),
  open: at('You open your eyes'),
  everything: at('you remember everything'),
  jogs: at('Dot jogs toward you'),
  remember: at('I remember you', 264),
  made: at('You both made it'),
  viral: at("Leo's clip went viral"),
  guy: at('A hot dog guy pushing'),
  views: at('Millions of views'),
  devs: at('The developers saw it'),
  notes: at('in the next patch notes'),
  some: at('Some background characters may'),
  evening: at('every evening'),
};

export const MorningScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const lid = t < c15.open + 0.4 ? [4, 2, 1, 0][Math.min(3, Math.max(0, Math.floor((t - c15.open) / 0.1)))] : 0;
  const views = Math.round(count(t, c15.views, c15.views + 1.3, 0, 4200000));
  return (
    <>
      <Stage vb={t >= c15.remember && t < c15.viral ? [80, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c15.open ? (
          <>
            <BeachStreet t={t} mode="sunset" />
            <Cart x={150} y={150} />
            <You x={176} y={150} flip eye="closed" mouth="flat" />
            <ClockHUD text="6:00 AM" />
          </>
        ) : t < c15.jogs ? (
          <>
            <BigEye lid={lid} wide={t >= c15.everything} />
            {t >= c15.everything ? (
              <g opacity={0.5}>
                <Cart x={60 + (step % 8) * 4} y={170} />
                <Dot x={260} y={170} eye="open" mouth="smile" />
              </g>
            ) : null}
          </>
        ) : t < c15.viral ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <You x={176} y={150 + hop(t, c15.made, 3)} flip eye="wide" mouth="smile" arm={t >= c15.made ? 'up' : 'down'} />
            <Dot x={Math.min(124, 20 + Math.floor((t - c15.jogs) * 70))} y={150 - (step % 2)} eye="open" mouth="smile" arm="up" />
            {t >= c15.remember && t < c15.made ? <Speech cx={130} y={92} text="I REMEMBER YOU" tx={124} s={5} /> : null}
            {t >= c15.made ? <Sparkles cx={150} cy={124} t={t} r={40} /> : null}
            {t >= c15.made ? (
              <g transform={`translate(0 ${bob(t)})`}>
                <Heart x={148} y={98} />
              </g>
            ) : null}
          </>
        ) : t < c15.devs ? (
          <>
            <UIBack t={t} />
            <R x={60} y={20} w={200} h={130} c={P.outline} />
            <R x={64} y={24} w={192} h={96} c={C.nightSky} />
            <R x={64} y={100} w={192} h={20} c={C.road} />
            <Cart x={100 + ((step * 3) % 120)} y={118} />
            <R x={64} y={126} w={192} h={4} c="#54405A" />
            <R x={64} y={126} w={Math.min(192, Math.floor((t - c15.viral) * 40))} h={4} c={P.red} />
            {t >= c15.views ? <ItemBox cx={160} y={134} text={`${views.toLocaleString('en-US')} VIEWS`} icon="none" /> : null}
            {t < c15.views ? (
              <Txt x={160} y={142} s={6} a="middle" c={P.white}>
                HOT DOG HERO
              </Txt>
            ) : null}
          </>
        ) : t < c15.evening ? (
          <>
            <UIBack t={t} c="#2A2238" />
            {t < c15.notes ? (
              <>
                <R x={90} y={60} w={140} h={80} c={P.outline} />
                <R x={94} y={64} w={132} h={60} c={C.nightSky} />
                <Cart x={130 + ((step * 3) % 60)} y={118} />
                <Sprite x={60} y={160} look={DEV} eye="wide" mouth="open" />
                <Sprite x={260} y={160} flip look={PLAYER2} eye="wide" mouth="open" />
                <Emote x={64} y={114} ch="!" />
              </>
            ) : (
              <Paper x={70} y={Math.max(20, 180 - Math.floor((t - c15.notes) * 200))} w={180} h={140}>
                <Txt x={160} y={Math.max(20, 180 - Math.floor((t - c15.notes) * 200)) + 18} s={7} a="middle" c={P.outline}>
                  PATCH 1.02
                </Txt>
                {[0, 1, 2].map((i) => (
                  <R key={i} x={84} y={Math.max(20, 180 - Math.floor((t - c15.notes) * 200)) + 34 + i * 12} w={150 - i * 20} h={3} c={P.grey} />
                ))}
                {t >= c15.some ? (
                  <g>
                    <R x={78} y={Math.max(20, 180 - Math.floor((t - c15.notes) * 200)) + 78} w={164} h={18} c={P.gold} />
                    <Txt x={160} y={Math.max(20, 180 - Math.floor((t - c15.notes) * 200)) + 90} s={6} a="middle" c={P.outline}>
                      NPCS MAY REMEMBER
                    </Txt>
                  </g>
                ) : null}
              </Paper>
            )}
          </>
        ) : (
          <>
            <Rooftop t={t} />
            <You x={140} y={140} eye="open" mouth="smile" />
            <Dot x={180} y={140} flip eye="open" mouth="smile" />
            <Sparkles cx={160} cy={110} t={t} r={60} />
          </>
        )}
      </Stage>
      <Sfx at={c15.six} s="click-8bit" />
      <Sfx at={c15.open} s="high-up" v={0.3} />
      <Sfx at={c15.everything} s="phase-jump-2" v={0.3} />
      <Sfx at={c15.jogs} s="click-8bit" />
      <Sfx at={c15.remember} s="confirmation-001" v={0.2} />
      <Sfx at={c15.viral} s="notification-pop" />
      <Ticks t0={c15.views} t1={c15.views + 1.2} n={8} />
      <Sfx at={c15.views + 1.3} s="coin-collect" v={0.4} />
      <Sfx at={c15.devs} s="pep-sound-3" v={0.35} />
      <Sfx at={c15.notes} s="book-flip-1" />
      <Sfx at={c15.some} s="confirmation-002" v={0.35} />
      <Sfx at={c15.evening} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 16 · Final line + outro ═════════════════════
const c16 = {
  people: at('People think NPC means'),
  chose: at('the day you chose'),
  playing: at('You started playing'),
  so: at('if you woke up inside'),
  comments: at('Tell me in the comments', 305),
  subscribe: at('subscribe'),
};

export const OutroScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const drop = t < c16.chose + 1 ? 0 : Math.min(120, Math.floor((t - c16.chose - 1) * 80));
  const pressed = t >= c16.subscribe && t < c16.subscribe + 0.3;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {t < c16.so ? (
          <>
            <g transform={`translate(0 ${drop})`} opacity={drop > 0 ? 0.6 : 1}>
              <Txt x={64} y={50} s={10} c={drop > 0 ? P.red : P.white}>
                NON-
              </Txt>
              {drop > 0 ? <R x={60} y={44} w={44} h={3} c={P.red} /> : null}
            </g>
            <Txt x={110} y={50} s={10} c={P.gold}>
              PLAYER
            </Txt>
            <Txt x={60} y={70} s={10} c={P.white}>
              CHARACTER
            </Txt>
            <You x={160} y={150 + (t >= c16.playing ? hop(t, c16.playing, 3) : 0)} eye={t >= c16.playing ? 'wide' : 'open'} mouth="smile" arm={t >= c16.playing ? 'up' : 'down'} />
            {t >= c16.playing ? <Marker x={160} y={150} t={t} /> : null}
            {t >= c16.playing ? <Sparkles cx={160} cy={126} t={t} r={40} /> : null}
          </>
        ) : (
          <>
            <Plate cx={160} y={14} text="PLAYER OR NPC?" s={8} />
            <You x={160} y={76 + bob(t)} eye="open" mouth="smile" />
            <Emote x={166} y={34} ch="?" />
            <Menu cy={84} a="PLAYER" b="NPC" choice={step % 12 < 6 ? 0 : 1} t={t} />
            {t >= c16.comments ? (
              <g transform={`translate(0 ${hop(t, c16.comments, 3)})`}>
                <R x={70} y={134} w={30} h={20} c={P.outline} />
                <R x={72} y={136} w={26} h={16} c={P.white} />
                {[76, 83, 90].map((x) => (
                  <R key={x} x={x} y={143} w={3} h={3} c={P.outline} />
                ))}
              </g>
            ) : null}
            {t >= c16.subscribe ? (
              <g transform={`translate(0 ${pressed ? 2 : 0})`}>
                <R x={146} y={132} w={104} h={22} c={P.redDark} />
                <R x={146} y={132} w={104} h={pressed ? 22 : 20} c={P.red} />
                <Txt x={198} y={146} s={7} a="middle">
                  SUBSCRIBE
                </Txt>
              </g>
            ) : null}
            {t >= c16.subscribe + 0.4 ? <Sparkles cx={198} cy={142} t={t} r={60} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c16.people} s="click-8bit" />
      <Sfx at={c16.chose + 1} s="glitch-004" v={0.4} />
      <Sfx at={c16.playing} s="confirmation-001" v={0.4} />
      <Sfx at={c16.so} s="confirmation-002" v={0.35} />
      <Sfx at={c16.comments} s="click-8bit" />
      <Sfx at={c16.subscribe} s="confirmation-001" v={0.42} />
    </>
  );
};

