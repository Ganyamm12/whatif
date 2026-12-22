import React from 'react';
import {bob, count, Emote, hop, ItemBox, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {CalPage} from '../nvidia/kit';
import {AIChip, at, Bank, C, Check, Chest, Cross, Mia, Padlock, Page, PageStack, Perelman, Room} from './kit';

/** Pages flying out of a point. */
export const PageBurst: React.FC<{t: number; from: number; cx: number; cy: number; n?: number}> = ({t, from, cx, cy, n = 10}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const p = ((t - from) * 0.9 + i / n) % 1;
      const ang = (i / n) * Math.PI * 2;
      return <Page key={i} x={Math.round(cx + Math.cos(ang) * p * 150 - 6)} y={Math.round(cy + Math.sin(ang) * p * 90 - 7)} />;
    })}
  </g>
);

// ═════════════════════ 1 · The whiteboard ═════════════════════
const c1 = {years: at('six years of your life'), one: at('One maths problem'), close: at("You're close"), buzz: at('Then your phone buzzes'), stop: at("And it doesn't stop")};

export const BoardScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const notes = t < c1.buzz ? 0 : Math.min(6, Math.floor((t - c1.buzz) / 0.5) + 1);
  return (
    <>
      <Stage vb={t >= c1.one && t < c1.close ? [196, 60, 80, 45] : t >= c1.buzz ? [40, 70, 160, 90] : [0, 0, 320, 180]}>
        <Room t={t} />
        <R x={136} y={96} w={Math.min(64, Math.floor(t * 9))} h={2} c={C.ink} />
        <Sprite x={110} y={150 + (t >= c1.close ? hop(t, c1.close, 2) : bob(t))} look={LOOKS.you} eye={t >= c1.buzz ? 'wide' : 'open'} mouth="flat" arm={(t >= c1.close && t < c1.buzz) || (t < c1.close && step % 8 < 4) ? 'up' : 'down'} />
        {t >= c1.close && t < c1.buzz ? <Sparkles cx={120} cy={100} t={t} r={12} /> : null}
        <ItemBox cx={46} y={8} text="6:14 AM" icon="none" />
        {t >= c1.years ? <ItemBox cx={240} y={112} text="6 YEARS" icon="none" /> : null}
        {t >= c1.buzz ? (
          <g>
            <g transform={`translate(${step % 2 ? 1 : 0} 0)`}>
              <R x={74} y={130} w={12} h={18} c={P.outline} />
              <R x={75} y={131} w={10} h={14} c={P.sky} />
            </g>
            {Array.from({length: notes}).map((_, i) => (
              <g key={i}>
                <R x={60} y={118 - i * 9} w={46} h={8} c={P.outline} />
                <R x={61} y={119 - i * 9} w={44} h={6} c={P.white} />
                <R x={63} y={120 - i * 9} w={4} h={4} c={C.cyan} />
                <R x={70} y={121 - i * 9} w={30} h={2} c={P.grey} />
              </g>
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={0.1} s="click-8bit" />
      <Ticks t0={c1.years} t1={c1.years + 0.6} n={4} v={0.2} />
      <Sfx at={c1.one} s="click-8bit" />
      <Sfx at={c1.close} s="high-up" v={0.25} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c1.buzz + i * 0.5} s="notification-pop" v={0.3} r={1 + i * 0.08} />
      ))}
    </>
  );
};

// ═════════════════════ 2 · The list ═════════════════════
const c2 = {ai: at('an AI posted proofs'), once: at('All at once'), scroll: at('You scroll down'), num: at('number four thousand and twelve'), solved: at('Solved.'), pt3: at('In point three seconds')};

export const ListScene: React.FC = () => {
  const t = useT();

  const scrollY = t < c2.scroll ? 0 : Math.min(60, Math.floor((t - c2.scroll) * 40));
  return (
    <>
      <Stage vb={t >= c2.pt3 ? [80, 50, 160, 90] : [0, 0, 320, 180]}>
        {t < c2.scroll ? (
          <>
            <UIBack t={t} c="#1E1636" />
            <PageBurst t={t} from={c2.ai} cx={160} cy={90} n={14} />
            <AIChip cx={160} cy={90} k={2} t={t} mood="zap" />
            {t >= c2.once ? (
              <g transform="translate(160 140) scale(2)">
                <ItemBox cx={0} y={0} text={`SOLVED: ${Math.round(count(t, c2.once, c2.once + 1.2, 0, 12480)).toLocaleString('en-US')}`} icon="none" />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <UIBack t={t} c="#1E1636" />
            <R x={90} y={6} w={140} h={170} c={P.outline} />
            <R x={94} y={14} w={132} h={156} c="#2A2238" />
            <g>
              {Array.from({length: 14}).map((_, i) => {
                const n = 3998 + i;
                const y = 20 + i * 14 - scrollY;
                if (y < 14 || y > 160) return null;
                const mine = n === 4012;
                return (
                  <g key={i}>
                    <R x={98} y={y} w={124} h={11} c={mine && t >= c2.num ? P.gold : '#3A3050'} />
                    <Txt x={102} y={y + 8} s={5} c={mine && t >= c2.num ? P.outline : P.white}>
                      {`#${n.toLocaleString('en-US')}`}
                    </Txt>
                    {!mine || t >= c2.solved ? <Check x={208} y={y} k={mine ? 1 : 0.9} /> : null}
                  </g>
                );
              })}
            </g>
            {t >= c2.solved ? <Plate cx={160} y={78} text="SOLVED" s={10} rim={C.ok} /> : null}
            {t >= c2.pt3 ? <ItemBox cx={160} y={106} text="0.3 SEC" neg icon="none" /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c2.ai} s="phase-jump-2" v={0.35} />
      <Ticks t0={c2.once} t1={c2.once + 1.1} n={7} />
      <Sfx at={c2.once + 1.2} s="coin-collect" v={0.4} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c2.scroll + i * 0.4} s="click-8bit" v={0.3} />
      ))}
      <Sfx at={c2.num} s="pep-sound-3" v={0.35} />
      <Sfx at={c2.solved} s="metal-latch" v={0.4} />
      <Sfx at={c2.pt3} s="error-buzz" v={0.25} />
    </>
  );
};

// ═════════════════════ 3 · Mia + open loop ═════════════════════
const c3 = {mia: at('Your little sister Mia'), why: at('Why does that one say'), noAns: at("You don't have an answer"), notYet: at('Not yet.'), bank: at('every bank on Earth'), you: at('that person is going to be you')};

export const MiaScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c3.notYet && t < c3.bank ? [76, 100, 80, 45] : t < c3.bank ? [60, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c3.bank ? (
          <>
            <Room t={t} solved />
            <Sprite x={110} y={150} look={LOOKS.you} eye="open" mouth="flat" flip={t >= c3.mia + 1} />
            <Mia x={Math.max(80, 20 + Math.floor((t - c3.mia) * 40))} y={150 - (step % 2)} eye="open" mouth="flat" arm="out" />
            <R x={Math.max(80, 20 + Math.floor((t - c3.mia) * 40)) + 4} y={128 + (step % 4 < 2 ? 0 : 1)} w={10} h={5} c={P.white} />
            {t >= c3.why && t < c3.noAns ? <Speech cx={110} y={96} text={'WHY "SOLVED"?'} tx={88} s={6} /> : null}
            {t >= c3.noAns ? <Emote x={114} y={102} ch="..." /> : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <Bank x={20 + i * 58} y={50} />
                <Emote x={36 + i * 58} y={20 + (step + i) % 2} ch="?" />
              </g>
            ))}
            <Sprite x={160} y={170} look={LOOKS.you} eye="wide" mouth="open" />
            {t >= c3.you ? (
              <g>
                <R x={158} y={112} w={4} h={10} c={P.gold} />
                <R x={154} y={120} w={12} h={2} c={P.gold} />
                <R x={156} y={122} w={8} h={2} c={P.gold} />
                <Plate cx={160} y={96} text="YOU" s={8} />
                <Sparkles cx={160} cy={150} t={t} r={26} />
              </g>
            ) : null}
          </>
        )}
      </Stage>
      <Sfx at={c3.mia} s="click-8bit" />
      <Sfx at={c3.bank} s="pep-sound-3" v={0.35} />
      <Sfx at={c3.you} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 4 · Million-dollar problems ═════════════════════
const c4 = {bigger: at('bigger than it sounds'), seven: at('named seven problems'), y26: at('In twenty-six years'), per: at('Grigori Perelman'), six: at('the other six before breakfast')};

export const MillionScene: React.FC = () => {
  const t = useT();

  const shown = t < c4.seven ? 0 : Math.min(7, Math.floor((t - c4.seven) / 0.25) + 1);
  const opened6 = t < c4.six + 0.6 ? 0 : Math.min(6, Math.floor((t - c4.six - 0.6) / 0.25) + 1);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {t < c4.seven ? <Plate cx={160} y={70} text="FACT" s={14} /> : null}
        {t >= c4.seven && t < c4.per ? (
          <>
            {Array.from({length: shown}).map((_, i) => (
              <g key={i}>
                <Chest x={14 + i * 43} y={90} open={i === 0 && t >= c4.y26 + 1.5} />
              </g>
            ))}
            {t >= c4.y26 ? <CalPage cx={160} y={10} top="YEAR" big={`${Math.round(count(t, c4.y26, c4.y26 + 1.4, 2000, 2026))}`} k={1} /> : null}
            {t >= c4.y26 + 1.5 ? <Plate cx={160} y={140} text="1 OF 7" s={8} /> : <ItemBox cx={160} y={140} text="$1,000,000 EACH" />}
          </>
        ) : null}
        {t >= c4.per && t < c4.six ? (
          <>
            <Perelman x={110} y={140} eye="open" mouth="flat" arm="out" />
            {[0, 1, 2, 3, 4].map((i) => (
              <R key={i} x={140 + i * 8 + Math.min(40, Math.floor((t - c4.per - 1) * 20) > 0 ? Math.min(40, Math.floor((t - c4.per - 1) * 20)) : 0)} y={130 - (i % 2) * 4} w={6} h={4} c={P.gold} />
            ))}
            <Plate cx={110} y={60} text="PERELMAN" s={8} />
            {t >= c4.per + 2 ? <Speech cx={110} y={84} text="NO THANKS." tx={110} s={6} /> : null}
          </>
        ) : null}
        {t >= c4.six ? (
          <>
            <AIChip cx={160} cy={40} k={1} t={t} mood="zap" />
            {Array.from({length: 7}).map((_, i) => (
              <Chest key={i} x={14 + i * 43} y={110} open={i === 0 || i <= opened6} check={i === 0 || i <= opened6} />
            ))}
            {opened6 >= 6 ? <Plate cx={160} y={150} text="6 / 6 SOLVED" s={8} rim={C.ok} /> : null}
          </>
        ) : null}
      </Stage>
      <Sfx at={c4.bigger} s="book-flip-1" />
      {Array.from({length: 7}).map((_, i) => (
        <Sfx key={i} at={c4.seven + i * 0.25} s="click-8bit" v={0.22} r={1 + i * 0.04} />
      ))}
      <Ticks t0={c4.y26} t1={c4.y26 + 1.4} n={8} v={0.2} />
      <Sfx at={c4.y26 + 1.5} s="coin-collect" v={0.35} />
      <Sfx at={c4.per} s="click-8bit" />
      <Sfx at={c4.per + 1} s="card-slide-2" v={0.35} />
      <Sfx at={c4.six} s="phase-jump-2" v={0.3} />
      {Array.from({length: 6}).map((_, i) => (
        <Sfx key={i} at={c4.six + 0.6 + i * 0.25} s="click-8bit" v={0.25} r={1.1 + i * 0.05} />
      ))}
      <Sfx at={c4.six + 2.2} s="confirmation-001" v={0.35} />
    </>
  );
};

// ═════════════════════ 5 · Not out of nowhere ═════════════════════
const c5 = {
  nowhere: at("didn't come out of nowhere"),
  july: at('In July twenty twenty-five'),
  hardest: at('the hardest maths contest'),
  may: at('In May twenty twenty-six'),
  erdos: at('first made by Paul'),
  checked: at('Outside mathematicians checked'),
  autumn: at('By that autumn'),
  machines: at('Too many were coming'),
};

export const HistoryScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const envelopes = t < c5.autumn ? 0 : Math.min(30, Math.floor((t - c5.autumn) * 8));
  return (
    <>
      <Stage>
        <UIBack t={t} c="#1E1636" />
        {t < c5.july ? (
          <>
            <R x={30} y={90} w={260} h={4} c={P.grey} />
            {['2025', '2026', 'NOW'].map((l, i) => (
              <g key={i}>
                <R x={70 + i * 90} y={84} w={6} h={16} c={P.gold} />
                <Txt x={73 + i * 90} y={116} s={7} a="middle">
                  {l}
                </Txt>
              </g>
            ))}
          </>
        ) : t < c5.may ? (
          <>
            {t < c5.hardest ? (
              <>
                <AIChip cx={160} cy={110} k={2} t={t} />
                <g transform={`translate(0 ${Math.min(0, -60 + Math.floor((t - c5.july) * 120))})`}>
                  <R x={150} y={30} w={20} h={20} c={P.gold} />
                  <R x={154} y={34} w={12} h={12} c="#F5E07A" />
                  <R x={156} y={14} w={8} h={16} c={P.red} />
                </g>
                <Plate cx={160} y={160} text="2025 GOLD" s={8} />
              </>
            ) : (
              <>
                <R x={130} y={120} w={60} h={40} c={P.gold} />
                <R x={70} y={135} w={60} h={25} c="#BDBDBD" />
                <R x={190} y={140} w={60} h={20} c="#C9752E" />
                <AIChip cx={160} cy={100} k={1} t={t} />
                <Sprite x={100} y={135} look={LOOKS.man} eye="wide" mouth="open" />
                <Sprite x={220} y={140} flip look={LOOKS.woman} eye="wide" mouth="open" />
                <Plate cx={160} y={20} text="MATHS OLYMPIAD" s={8} />
              </>
            )}
          </>
        ) : t < c5.autumn ? (
          <>
            {Array.from({length: 16}).map((_, i) => (
              <R key={i} x={60 + (i % 4) * 30} y={40 + Math.floor(i / 4) * 28} w={4} h={4} c={P.white} />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <R key={i} x={62 + i * 30} y={42} w={30} h={1} c={C.cyan} />
            ))}
            <Plate cx={240} y={30} text={t >= c5.erdos ? '1946' : '2026'} s={10} />
            {t >= c5.erdos + 0.8 ? (
              <g>
                <Cross x={220} y={70} k={3} />
                <Plate cx={240} y={120} text="DISPROVED" s={7} rim={P.red} />
              </g>
            ) : null}
            {t >= c5.checked
              ? [0, 1, 2].map((i) => (
                  <g key={i}>
                    <Sprite x={90 + i * 40} y={170} look={[LOOKS.read, LOOKS.exec, LOOKS.hollis][i]} eye="open" mouth="smile" />
                    <Check x={84 + i * 40} y={120} />
                  </g>
                ))
              : null}
          </>
        ) : (
          <>
            <R x={100} y={40} w={120} h={100} c={P.outline} />
            <R x={104} y={50} w={112} h={86} c={P.white} />
            <R x={104} y={44} w={112} h={6} c="#54405A" />
            <Txt x={160} y={66} s={5} a="middle" c={P.outline}>
              OPEN PROBLEMS
            </Txt>
            {Array.from({length: envelopes}).map((_, i) => (
              <R key={i} x={20 + ((i * 47) % 280)} y={20 + ((i * 29 + step * 3) % 140)} w={10} h={7} c={i % 3 ? P.white : C.cyan} />
            ))}
            {t >= c5.machines ? <Plate cx={160} y={100} text="PAUSED" s={10} rim={P.red} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c5.nowhere} s="click-8bit" />
      <Sfx at={c5.july + 0.5} s="coin-collect" v={0.4} />
      <Sfx at={c5.hardest} s="high-up" v={0.3} />
      <Sfx at={c5.may} s="click-8bit" />
      <Sfx at={c5.erdos + 0.8} s="metal-latch" v={0.35} />
      <Sfx at={c5.checked} s="confirmation-002" v={0.35} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c5.autumn + i * 0.4} s="notification-pop" v={0.15} r={1 + i * 0.1} />
      ))}
      <Sfx at={c5.machines} s="error-buzz" v={0.3} />
    </>
  );
};

// ═════════════════════ 6 · The rules ═════════════════════
const c6 = {
  rules: at('three rules, fast'),
  r1: at('Rule one'),
  r2: at('Rule two'),
  never: at('It never explains why'),
  r3: at('Rule three'),
  pw: at('Your passwords'),
  bank: at('Your bank.'),
  msg: at('Your messages'),
  too: at('just solved that one too'),
};

export const RulesScene: React.FC = () => {
  const t = useT();

  const cur = t >= c6.r3 ? 3 : t >= c6.r2 ? 2 : t >= c6.r1 ? 1 : 0;
  const items = ['ALL CORRECT', '40,000 PAGES', 'P VS NP'];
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
        <R x={138} y={16} w={170} h={148} c={P.night} />
        {cur === 0 ? (
          <AIChip cx={222} cy={90} k={2} t={t} />
        ) : cur === 1 ? (
          <>
            <R x={170} y={40} w={104} h={80} c={P.outline} />
            <R x={174} y={44} w={96} h={68} c="#1E3A2A" />
            {Array.from({length: Math.min(5, Math.floor((t - c6.r1) * 3))}).map((_, i) => (
              <g key={i}>
                <R x={180} y={50 + i * 12} w={60} h={3} c={C.ok} />
                <Check x={250} y={46 + i * 12} k={0.8} />
              </g>
            ))}
          </>
        ) : cur === 2 ? (
          <>
            <PageStack x={200} y={150} h={Math.min(130, Math.floor((t - c6.r2) * 60))} />
            {t >= c6.never ? (
              <>
                <AIChip cx={260} cy={60} t={t} mood="blank" />
                <Emote x={252} y={24 + bob(t)} ch="WHY?" />
              </>
            ) : null}
          </>
        ) : (
          <>
            <Padlock cx={222} cy={96 + bob(t) * 2} k={2} broken={t >= c6.too} t={t} />
            {t < c6.too ? <Plate cx={222} y={150} text="P VS NP" s={7} /> : null}
            {t >= c6.pw ? <R x={150} y={30} w={20} h={8} c={P.gold} /> : null}
            {t >= c6.bank ? <Bank x={250} y={30} /> : null}
            {t >= c6.msg ? (
              <g>
                <R x={150} y={130} w={20} h={14} c={P.white} />
                <R x={150} y={130} w={20} h={2} c={P.red} />
              </g>
            ) : null}
            {t >= c6.too ? <Plate cx={222} y={150} text="SOLVED" s={7} rim={P.red} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c6.rules} s="book-flip-1" />
      <Sfx at={c6.r1} s="click-8bit" />
      <Sfx at={c6.r2} s="click-8bit" r={1.08} />
      <Ticks t0={c6.r2 + 0.3} t1={c6.r2 + 2} n={6} v={0.18} />
      <Sfx at={c6.never} s="pep-sound-3" v={0.3} />
      <Sfx at={c6.r3} s="click-8bit" r={1.16} />
      <Sfx at={c6.pw} s="click-8bit" v={0.3} />
      <Sfx at={c6.bank} s="click-8bit" v={0.3} r={1.1} />
      <Sfx at={c6.msg} s="click-8bit" v={0.3} r={1.2} />
      <Sfx at={c6.too} s="glitch-004" v={0.45} />
    </>
  );
};

