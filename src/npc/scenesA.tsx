import React from 'react';
import {bob, Coin, count, Emote, hop, ItemBox, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {CalPage} from '../nvidia/kit';
import {at, BeachStreet, BigEye, C, Cart, ClockHUD, Dot, GlitchBars, NPC_A, NPC_B, Palm, Player, PLAYER2, RED_PLAYER, ResetWipe, Rooftop, SportsCar, You} from './kit';

/** Flying coins from (x,y) for `dur` seconds after `from`. */
export const CoinBurst: React.FC<{t: number; from: number; x: number; y: number}> = ({t, from, x, y}) => {
  const k = Math.floor((t - from) * 10);
  if (k < 0 || k > 8) return null;
  return (
    <g>
      {[-3, -1, 1, 3].map((dx, i) => (
        <Coin key={i} x={x + dx * k * 2} y={y - k * 3 + Math.floor((k * k) / 3) + i} />
      ))}
    </g>
  );
};

// ═════════════════════ 1 · Robbed ═════════════════════
const c1 = {
  fourth: at('fourth time'),
  red: at('A man in a red shirt'),
  car: at('jumps in a sports car'),
  palm: at('crashes straight into'),
};

export const RobbedScene: React.FC = () => {
  const t = useT();
  const carX = t < c1.car ? 70 : Math.max(-60, 70 - Math.floor((t - c1.car) * 140));
  const crashed = t >= c1.palm;
  return (
    <>
      <Stage vb={t >= c1.red && t < c1.car ? [60, 70, 160, 90] : [0, 0, 320, 180]}>
        <BeachStreet t={t} />
        <Palm x={40} y={140} shake={crashed} t={t} />
        <Cart x={150} y={150} />
        {t < c1.red ? <Sprite x={330 - Math.floor(t * 22)} y={150 - (stepOf(t) % 2)} flip look={NPC_A} eye="open" mouth="smile" /> : null}
        {t < c1.red ? <Sprite x={-10 + Math.floor(t * 16)} y={150 - ((stepOf(t) + 1) % 2)} look={NPC_B} eye="open" mouth="smile" /> : null}
        <You x={176} y={150 + bob(t)} flip eye={t >= c1.red ? 'wide' : 'open'} mouth={t >= c1.red ? 'open' : 'smile'} arm={t < c1.red && stepOf(t) % 12 < 3 ? 'up' : 'down'} />
        {t < c1.car ? <SportsCar x={70} y={170} /> : <SportsCar x={crashed ? 28 : carX} y={170} />}
        {t >= c1.red && t < c1.car ? <Player x={126} y={150} look={RED_PLAYER} t={t} eye="open" mouth="smile" arm="out" /> : null}
        <CoinBurst t={t} from={c1.red + 0.6} x={140} y={118} />
        {t >= c1.fourth && t < c1.red ? <ItemBox cx={160} y={20} text={`ROBBED x${Math.round(count(t, c1.fourth, c1.fourth + 0.6, 1, 4))}`} neg icon="none" /> : null}
        {crashed ? <Emote x={52} y={112 + hop(t, c1.palm, 2)} ch="!" /> : null}
      </Stage>
      <Sfx at={0.1} s="click-8bit" />
      <Ticks t0={c1.fourth} t1={c1.fourth + 0.6} n={4} />
      <Sfx at={c1.fourth + 0.7} s="error-buzz" v={0.35} />
      <Sfx at={c1.red} s="click-8bit" />
      <Sfx at={c1.red + 0.6} s="handle-coins-2" v={0.45} />
      <Sfx at={c1.car} s="whoosh-fast.wav" v={0.4} />
      <Sfx at={c1.palm} s="impact-wood-medium-000" v={0.45} />
    </>
  );
};

// ═════════════════════ 2 · Déjà vu ═════════════════════
const c2 = {
  blink: at('You blink'),
  remember: at('You remember this'),
  yesterday: at('Yesterday.'),
  before: at('And the day before'),
  jogger: at('A jogger in a pink'),
  beautiful: at('Beautiful day in Vice City'),
  wave: at('Same wave'),
  smile: at('Same smile'),
  second: at('Same second'),
  falls: at('falls out of the sky'),
  nobody: at('Nobody even looks'),
};

export const DejaVuScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const lid = t < c2.blink + 0.4 ? [0, 2, 4, 2][Math.min(3, Math.max(0, Math.floor((t - c2.blink) / 0.1)))] : 0;
  const dotX = Math.min(150, 20 + Math.floor((t - c2.jogger) * 60));
  const same = t >= c2.wave && t < c2.falls;
  const carY = t < c2.falls ? -40 : Math.min(150, -40 + Math.floor((t - c2.falls) * 300));
  return (
    <>
      <Stage vb={t >= c2.jogger && t < c2.falls ? [40, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c2.remember ? (
          <BigEye lid={lid} />
        ) : t < c2.jogger ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            {/* ghost robberies: yesterday, the day before */}
            <g opacity={0.35}>
              <Player x={126} y={150} look={RED_PLAYER} t={t} arm="out" />
            </g>
            {t >= c2.yesterday ? (
              <g opacity={0.2}>
                <Player x={100} y={150} look={RED_PLAYER} t={t} arm="out" />
              </g>
            ) : null}
            <You x={176} y={150} flip eye="wide" mouth="open" />
            {t >= c2.yesterday ? <Plate cx={110} y={30} text={t >= c2.before ? 'DAY 2' : 'DAY 1'} s={8} /> : null}
          </>
        ) : t < c2.falls ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <You x={176} y={150} flip eye="open" mouth="flat" />
            <Dot x={same ? 110 : dotX} y={150 - (step % 2)} eye="open" mouth="smile" arm={t >= c2.beautiful ? 'up' : 'down'} />
            {same ? (
              <g opacity={0.35}>
                <Dot x={124} y={150} eye="open" mouth="smile" arm="up" />
              </g>
            ) : null}
            {t >= c2.beautiful && t < c2.wave ? <Speech cx={120} y={86} text="BEAUTIFUL DAY IN VICE CITY!" tx={110} s={5} /> : null}
            {same ? <Plate cx={120} y={78} text={t >= c2.second ? 'SAME SECOND' : t >= c2.smile ? 'SAME SMILE' : 'SAME WAVE'} s={7} /> : null}
          </>
        ) : (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <SportsCar x={210} y={carY + 14} c={P.blue} upside={carY >= 150} />
            {[NPC_A, NPC_B].map((look, i) => (
              <Player key={i} x={60 + i * 40 + (step % 20)} y={150 - (step % 2)} look={look} t={t} eye="open" mouth="smile" />
            ))}
            <You x={176} y={150 + hop(t, c2.nobody, 2)} flip eye={t >= c2.nobody ? 'wide' : 'open'} mouth="open" />
            {t >= c2.nobody ? <Emote x={180} y={104} ch="!" /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c2.blink} s="glitch-004" v={0.3} />
      <Sfx at={c2.remember} s="phase-jump-2" v={0.3} />
      <Sfx at={c2.before} s="click-8bit" />
      <Sfx at={c2.jogger} s="click-8bit" />
      <Sfx at={c2.beautiful} s="pep-sound-2" v={0.35} />
      <Sfx at={c2.wave} s="click-8bit" />
      <Sfx at={c2.smile} s="click-8bit" r={1.1} />
      <Sfx at={c2.second} s="click-8bit" r={1.2} />
      <Sfx at={c2.falls + 0.6} s="explosion-crunch-000" v={0.18} r={0.8} />
      <Sfx at={c2.nobody} s="pep-sound-3" v={0.35} />
    </>
  );
};

// ═════════════════════ 3 · You're an NPC ═════════════════════
const c3 = {
  npc: at("You're an NPC"),
  bg: at('A background character'),
  sell: at('You sell hot dogs'),
  eight: at('You say eight lines'),
  robbed: at('You get robbed'),
  six: at('every morning at six'),
  awake: at("you're awake"),
  choose: at('before this is over'),
};

export const NpcScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t < c3.bg ? [136, 100, 80, 45] : [0, 0, 320, 180]}>
        {t < c3.sell ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <You x={176} y={150} flip eye="wide" mouth="flat" />
            {t < c3.bg ? <Plate cx={176} y={104} text="NPC" s={8} /> : null}
            {t >= c3.bg
              ? [20, 60, 100, 220, 260, 300].map((x, i) => (
                  <Player key={i} x={x + ((step + i * 3) % 12)} y={150 - ((step + i) % 2)} look={[RED_PLAYER, PLAYER2, NPC_A][i % 3]} t={t} eye="open" mouth="smile" />
                ))
              : null}
          </>
        ) : t < c3.six ? (
          <>
            <UIBack t={t} />
            {t < c3.eight ? (
              <g>
                <R x={130} y={80} w={60} h={16} c="#C9752E" />
                <R x={126} y={84} w={68} h={8} c={P.red} />
                <Plate cx={160} y={120} text="HOT DOGS" s={8} />
              </g>
            ) : t < c3.robbed ? (
              <g>
                <R x={70} y={70} w={180} h={40} c={P.gold} />
                <R x={72} y={72} w={176} h={36} c={P.outline} />
                <Txt x={84} y={94} s={7}>
                  HOT DOGS, TWO DOLLARS!
                </Txt>
                <Txt x={236} y={104} s={5} a="end" c={P.grey}>
                  1/8
                </Txt>
              </g>
            ) : (
              <g>
                <CoinBurst t={t} from={c3.robbed} x={160} y={110} />
                <Plate cx={160} y={130} text="ROBBED" s={8} rim={P.red} />
              </g>
            )}
          </>
        ) : t < c3.choose ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <Sprite x={-10 + Math.floor((t - c3.six) * 30)} y={150 - (step % 2)} look={NPC_A} eye="open" mouth="smile" />
            <You x={176} y={150 + (t >= c3.awake ? hop(t, c3.awake, 3) : bob(t))} flip eye={t >= c3.awake ? 'wide' : 'sleepy'} mouth="open" />
            {t < c3.awake + 0.8 ? <ClockHUD text="6:00 AM" /> : null}
            <ResetWipe t={t} from={c3.six} />
            {t >= c3.awake ? <Sparkles cx={176} cy={126} t={t} r={24} /> : null}
            {t >= c3.awake ? <Plate cx={176} y={92} text="AWAKE" s={8} rim={P.green} /> : null}
          </>
        ) : (
          <>
            <Rooftop t={t} />
            <You x={130} y={140} eye="open" mouth="flat" />
            <Dot x={190} y={140} flip o={0.5} eye="open" mouth="flat" />
            <Emote x={156} y={96 + bob(t)} ch="?" />
          </>
        )}
      </Stage>
      <Sfx at={c3.npc} s="high-up" v={0.3} />
      <Sfx at={c3.bg} s="click-8bit" />
      <Sfx at={c3.sell} s="click-8bit" />
      <Sfx at={c3.eight} s="click-8bit" r={1.1} />
      <Sfx at={c3.robbed} s="handle-coins-2" v={0.4} />
      <Sfx at={c3.six} s="glitch-004" v={0.4} />
      <Sfx at={c3.six + 0.4} s="phase-jump-2" v={0.3} />
      <Sfx at={c3.awake} s="high-up" v={0.3} />
      <Sfx at={c3.choose} s="pep-sound-3" v={0.4} />
    </>
  );
};

// ═════════════════════ 4 · Launch facts ═════════════════════
const c4 = {
  nov: at('November nineteenth'),
  money: at('three point seven nine'),
  millions: at('Millions of players'),
  think: at('none of them know'),
};

export const FactsScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const billions = count(t, c4.money + 0.5, c4.money + 2.2, 0, 3.79);
  const drops = Math.min(16, Math.floor((t - c4.millions) * 8));
  return (
    <>
      <Stage vb={t >= c4.think ? [96, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c4.money ? (
          <>
            <UIBack t={t} />
            <CalPage cx={160} y={30} top="NOV 19" big="2026" k={2} />
          </>
        ) : t < c4.millions ? (
          <>
            <UIBack t={t} />
            <Txt x={160} y={50} s={8} a="middle">
              GTA 6 · DAY ONE
            </Txt>
            <g transform="translate(160 70) scale(2)">
              <ItemBox cx={0} y={0} text={`$${billions.toFixed(2)} BILLION`} />
            </g>
            {t >= c4.money + 2.2 ? <Sparkles cx={160} cy={86} t={t} r={90} /> : null}
          </>
        ) : (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            {Array.from({length: Math.max(0, drops)}).map((_, i) => {
              const x = 16 + ((i * 53) % 290);
              const land = c4.millions + i / 8 + 0.4;
              const y = t < land ? 150 - Math.floor((land - t) * 300) : 150 - ((step + i) % 2);
              return x > 130 && x < 196 ? null : <Player key={i} x={x} y={y} look={[RED_PLAYER, PLAYER2, NPC_A, NPC_B][i % 4]} t={t} eye="open" mouth="smile" />;
            })}
            <You x={176} y={150} flip eye="open" mouth="flat" />
            {t >= c4.think ? <Emote x={180} y={104 + bob(t)} ch="..." /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c4.nov} s="click-8bit" />
      <Sfx at={c4.money} s="click-8bit" />
      <Ticks t0={c4.money + 0.5} t1={c4.money + 2.1} n={10} />
      <Sfx at={c4.money + 2.2} s="coin-collect" />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c4.millions + i * 0.5} s="notification-pop" v={0.3} r={1 + i * 0.1} />
      ))}
      <Sfx at={c4.think} s="pep-sound-3" v={0.35} />
    </>
  );
};

// ═════════════════════ 5 · The rules ═════════════════════
const c5 = {rules: at('learn the rules'), r1: at('Rule one'), r2: at('Rule two'), r3: at('Rule three'), fifty: at('Fifty steps')};

export const RulesScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const cur = t >= c5.r3 ? 3 : t >= c5.r2 ? 2 : t >= c5.r1 ? 1 : 0;
  const items = ['6AM RESET', 'NO FIGHTING', 'STAY ON PATH'];
  const steps = Math.round(count(t, c5.fifty, c5.fifty + 1.5, 0, 50));
  const snapped = t >= c5.fifty + 1.6;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <R x={12} y={14} w={112} h={152} c="#C9A27A" />
        <R x={14} y={16} w={108} h={148} c={P.white} />
        <R x={8} y={10} w={120} h={8} c="#7E4A34" />
        <R x={8} y={162} w={120} h={8} c="#7E4A34" />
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
        <R x={136} y={14} w={174} h={152} c={P.gold} />
        <R x={138} y={16} w={170} h={148} c={P.sky} />
        <R x={138} y={136} w={170} h={28} c={C.walk} />
        {cur === 0 ? (
          <>
            <You x={222} y={140 + hop(t, c5.rules + 0.8, 3)} eye="wide" mouth="flat" />
            {step % 4 < 3 ? <Emote x={228} y={92} ch="?" /> : null}
          </>
        ) : cur === 1 ? (
          <>
            <Cart x={200} y={140} broken={step % 10 < 5} />
            <You x={240} y={140} flip eye={step % 10 < 5 ? 'sleepy' : 'open'} mouth="flat" />
            <ItemBox cx={222} y={24} text={step % 10 < 5 ? '5:59 AM' : '6:00 AM'} icon="none" />
          </>
        ) : cur === 2 ? (
          <>
            <Player x={190} y={140} look={RED_PLAYER} t={t} eye="open" mouth="smile" arm="out" />
            <You x={234 + (step % 4 < 2 ? 2 : 0)} y={140} flip eye="wide" mouth="open" />
            <R x={252} y={100} w={14} h={2} c={P.red} />
            <R x={258} y={94} w={2} h={14} c={P.red} />
          </>
        ) : (
          <>
            {Array.from({length: 12}).map((_, i) => (
              <R key={i} x={150 + i * 13} y={150} w={6} h={2} c={i < 6 ? P.outline : '#8A8494'} />
            ))}
            <Cart x={170} y={140} />
            <You x={snapped || t < c5.fifty ? 196 : 196 + Math.min(90, Math.floor((t - c5.fifty) * 60))} y={140 - (step % 2)} eye="open" mouth="flat" />
            {t >= c5.fifty ? <ItemBox cx={270} y={24} text={`${steps}`} icon="none" /> : null}
            {t >= c5.fifty + 1.3 && t < c5.fifty + 1.8 ? <GlitchBars t={t} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c5.rules} s="book-flip-1" />
      <Sfx at={c5.r1} s="click-8bit" />
      <Sfx at={c5.r2} s="click-8bit" r={1.08} />
      <Sfx at={c5.r3} s="click-8bit" r={1.16} />
      <Ticks t0={c5.fifty} t1={c5.fifty + 1.4} n={8} />
      <Sfx at={c5.fifty + 1.4} s="glitch-004" v={0.45} />
    </>
  );
};

// ═════════════════════ 6 · Small tests ═════════════════════
const c6 = {small: at('So you start small'), line: at('You change one line'), please: at("please don't rob me"), stares: at('A player stares'), anyway: at('Then robs you anyway')};

export const TestsScene: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage vb={t >= c6.line && t < c6.stares ? [96, 70, 160, 90] : [0, 0, 320, 180]}>
        <BeachStreet t={t} />
        <Cart x={150} y={150} />
        <You x={176} y={150 + hop(t, c6.small, 2)} flip eye="open" mouth={t >= c6.line && t < c6.stares ? 'open' : 'flat'} />
        {t >= c6.line && t < c6.stares ? <Speech cx={176} y={92} text={t >= c6.please - 0.8 ? "PLEASE DON'T ROB ME" : 'HOT DOGS, $2'} tx={176} s={5} /> : null}
        {t >= c6.stares ? <Player x={110} y={150} look={PLAYER2} t={t} eye="open" mouth="flat" arm={t >= c6.anyway ? 'out' : 'down'} /> : null}
        {t >= c6.stares && t < c6.anyway ? <ItemBox cx={110} y={30} text={`0:${String(Math.min(59, Math.floor((t - c6.stares) * 24))).padStart(2, '0')}`} icon="none" /> : null}
        <CoinBurst t={t} from={c6.anyway} x={140} y={118} />
        {t >= c6.anyway ? <Plate cx={160} y={30} text="ROBBED" s={8} rim={P.red} /> : null}
      </Stage>
      <Sfx at={c6.small} s="click-8bit" />
      <Sfx at={c6.line} s="click-8bit" />
      <Ticks t0={c6.stares} t1={c6.stares + 2.4} n={8} v={0.2} />
      <Sfx at={c6.anyway} s="handle-coins-2" v={0.4} />
      <Sfx at={c6.anyway + 0.3} s="error-buzz" v={0.3} />
    </>
  );
};
