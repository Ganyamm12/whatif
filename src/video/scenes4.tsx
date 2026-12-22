import React from 'react';
import {
  at,
  bob,
  count,
  Emote,
  endOf,
  hop,
  ItemBox,
  LOOKS,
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
  Ticks,
  Txt,
  UIBack,
  useT,
} from './engine';
import {BathroomSet, DoorSet, LobbySet, OfficeSet, Steam, StreetSet} from './sets';

const Cup: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>
    <R x={x} y={y} w={5} h={6} c={P.white} />
    <R x={x} y={y + 1} w={5} h={1} c={P.wainscot} />
    <Steam x={x + 2} y={y - 2} t={t} />
  </g>
);

// ═════════════════════════ 20 · Aftermath ═════════════════════════
const c20 = {
  monday: at('By Monday'),
  everyone: at('everyone online'),
  opinion: at('opinion'),
  choked: at('choked'),
  nerve: at('Lost their nerve'),
  threw: at('Threw away'),
  nobody: at('Nobody saw'),
  only: at('Only you and'),
};

const Comment: React.FC<{y: number; text: string; red?: boolean; avatar: string}> = ({y, text, red, avatar}) => (
  <g>
    <R x={70} y={y} w={180} h={20} c={red ? P.red : P.goldDark} />
    <R x={71} y={y + 1} w={178} h={18} c={P.outline} />
    <R x={76} y={y + 5} w={10} h={10} c={avatar} />
    <Txt x={92} y={y + 14} s={7} c={red ? P.redText : P.white}>
      {text}
    </Txt>
  </g>
);

export const Aftermath: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const cards = [
    [c20.everyone, 'LOL', P.teal],
    [c20.opinion, 'FAKE?', P.purple],
    [c20.opinion + 0.4, 'SO DUMB', P.orange],
    [c20.choked, 'CHOKED', P.red],
    [c20.nerve, 'LOST NERVE', P.blue],
  ] as const;
  const shown = cards.filter(([a]) => t >= a);
  return (
    <>
      <Stage>
        {t < c20.nobody ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={12} text="MONDAY" s={8} />
            {shown.map(([a, txt, av], i) => (
              <g key={i} transform={`translate(0 ${rise(t, a, 30, 0, 0.25)})`}>
                <Comment y={38 + i * 21} text={txt} red={txt === 'CHOKED'} avatar={av} />
              </g>
            ))}
            {t >= c20.threw ? (
              <g transform={`translate(${step % 2} 0)`}>
                <ItemBox cx={250} y={rise(t, c20.threw, -20, 12, 0.3)} text="-$2,000,000" neg />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <LobbySet t={t} dim />
            <Sprite x={140} y={160} look={LOOKS.you} eye="open" />
            <Sprite x={190} y={160} flip look={LOOKS.hollis} eye="open" mouth="smile" />
            {t < c20.only ? (
              <R x={0} y={0} w={320} h={180} c={P.night} o={step % 6 < 3 ? 0.35 : 0.45} />
            ) : (
              <>
                <R x={0} y={0} w={320} h={180} c={P.outline} o={0.7} />
                <R x={126} y={120} w={28} h={44} c={P.gold} o={0.18} />
                <R x={176} y={120} w={28} h={44} c={P.gold} o={0.18} />
                <Sprite x={140} y={160} look={LOOKS.you} eye="open" mouth="smile" />
                <Sprite x={190} y={160} flip look={LOOKS.hollis} eye="open" mouth="smile" />
                <Sparkles cx={165} cy={130} t={t} r={44} />
              </>
            )}
          </>
        )}
      </Stage>
      {cards.map(([a, txt], i) => (
        <Sfx key={i} at={a} s={txt === 'CHOKED' ? 'error-buzz' : 'notification-pop'} v={0.35} r={1 + i * 0.05} />
      ))}
      <Sfx at={c20.monday} s="click-8bit" />
      <Sfx at={c20.threw} s="phaser-down-1" v={0.4} />
      <Sfx at={c20.nobody} s="glitch-004" v={0.5} />
      <Sfx at={c20.only} s="confirmation-001" v={0.4} />
    </>
  );
};

// ═════════════════════════ 21 · Theo comes back ═════════════════════════
const c21 = {
  knock: at('knock at your door'),
  theo: at("It's Theo"),
  holds: at('holds out'),
  told: at('Told you'),
  red: at("His number's still red"),
  smaller: at('smaller'),
  paying: at('paying it down'),
  truth: at('tell him the truth'),
  all: at('All of it', 400),
  quiet: at("He's quiet"),
  asks: at('Then he asks'),
  groans: at('groans'),
};

export const TheoBack: React.FC = () => {
  const t = useT();
  const open = Math.min(1, Math.max(0, (t - c21.theo + 0.2) / 0.5));
  const knockShake = [0, 0.3, 0.6].some((d) => t >= c21.knock + d && t < c21.knock + d + 0.1) ? 1 : 0;
  const theoVal = t < c21.smaller ? -38000 : count(t, c21.smaller, c21.smaller + 1, -38000, -31000);
  const close = t >= c21.red && t < c21.truth;
  return (
    <>
      <Stage vb={close ? [100, 60, 160, 90] : [0, 0, 320, 180]}>
        <g transform={`translate(${knockShake} 0)`}>
          <DoorSet t={t} open={open} />
        </g>
        {t >= c21.theo ? (
          <Sprite
            x={176}
            y={140 + (t >= c21.groans ? 2 : 0)}
            flip
            look={LOOKS.theo}
            eye={t >= c21.quiet && t < c21.asks ? 'sleepy' : 'open'}
            mouth={t >= c21.groans ? 'frown' : t >= c21.told && t < c21.truth ? 'smile' : 'flat'}
            arm={t >= c21.holds && t < c21.red ? 'out' : 'down'}
          />
        ) : null}
        <Sprite x={120} y={160} look={LOOKS.you} eye={t >= c21.theo && t < c21.told ? 'wide' : 'open'} mouth={t >= c21.told && t < c21.truth ? 'smile' : 'flat'} />
        {t >= c21.holds && t < c21.red ? (
          <g>
            <R x={160} y={124} w={12} h={7} c={P.greenDark} />
            <R x={161} y={125} w={10} h={5} c={P.green} />
            <Txt x={162} y={130} s={4} c={P.white}>
              $5
            </Txt>
          </g>
        ) : null}
        {t >= c21.told && t < c21.red ? <Speech cx={176} y={88} text="GOOD FOR IT" tx={178} /> : null}
        {t >= c21.red && t < c21.truth ? (
          <>
            <ItemBox cx={176} y={84 + bob(t)} text={money(theoVal)} neg />
            {t >= c21.paying
              ? [0, 1, 2].map((i) => {
                  const p = ((t - c21.paying) * 2 + i / 3) % 1;
                  return <R key={i} x={166 + i * 9} y={124 - p * 20} w={3} h={3} c={P.green} />;
                })
              : null}
          </>
        ) : null}
        {t >= c21.truth && t < c21.quiet ? <Speech cx={124} y={96} text={t >= c21.all ? 'ALL OF IT' : 'I SEE $'} tx={124} /> : null}
        {t >= c21.quiet && t < c21.asks ? <Emote x={178} y={78} ch="..." /> : null}
        {t >= c21.asks && t < c21.groans ? <Speech cx={176} y={78} text="AND NOW?" tx={178} /> : null}
        {t >= c21.groans ? (
          <>
            <ItemBox cx={176} y={66} text="-$31,000" neg />
            <Emote x={186} y={90} ch="UGH" />
          </>
        ) : null}
      </Stage>
      {[0, 0.3, 0.6].map((d, i) => (
        <Sfx key={i} at={c21.knock + d} s="impact-wood-medium-000" v={0.7} />
      ))}
      <Sfx at={c21.theo - 0.2} s="door-open-1" v={0.6} />
      <Sfx at={c21.holds} s="card-slide-2" v={0.6} />
      <Sfx at={c21.told} s="coin-collect" v={0.45} />
      <Sfx at={c21.red} s="click-8bit" />
      <Ticks t0={c21.smaller} t1={c21.smaller + 0.9} n={6} />
      <Sfx at={c21.paying} s="pep-sound-3" v={0.4} />
      <Sfx at={c21.truth} s="click-8bit" />
      <Sfx at={c21.asks} s="pep-sound-3" v={0.4} />
      <Sfx at={c21.groans} s="phaser-down-1" v={0.4} />
    </>
  );
};

// ═════════════════════════ 22 · Two coffees ═════════════════════════
const c22 = {
  week: at('A week later'),
  finds: at('finds you'),
  coffees: at('two coffees'),
  knew: at('He asks how you knew'),
  tellToo: at('You tell him that too'),
  nods: at('He just nods'),
  fifty: at('Fifty years', 420),
  room: at('every room'),
  talked: at('You talked to me'),
  reason: at('reason to'),
};

export const Coffees: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const hx = t < c22.finds ? 330 : Math.max(196, 330 - Math.floor((t - c22.finds) * 160));
  const handed = t >= c22.coffees + 0.6;
  const flash = t >= c22.talked && t < c22.reason;
  return (
    <>
      <Stage vb={t >= c22.knew && !flash ? [80, 66, 160, 90] : [0, 0, 320, 180]}>
        {!flash ? (
          <>
            <LobbySet t={t} />
            <Sprite x={140} y={160} look={LOOKS.you} eye="open" mouth="smile" arm={handed ? 'out' : 'down'} />
            <Sprite x={hx} y={160 + (t >= c22.nods && t < c22.fifty && step % 4 < 2 ? 1 : 0)} flip look={LOOKS.hollis} eye="open" mouth="smile" arm="out" />
            <Cup x={hx - 14} y={138} t={t} />
            <Cup x={handed ? 148 : hx - 8} y={handed ? 140 : 138} t={t} />
            {hx < 290 ? <ItemBox cx={hx} y={98 + bob(t)} text="$3.1M" /> : null}
            {t >= c22.knew && t < c22.tellToo ? <Speech cx={190} y={84} text="HOW DID YOU KNOW?" tx={194} s={5} /> : null}
            {t >= c22.tellToo && t < c22.nods ? <Speech cx={140} y={96} text="I SEE IT" tx={142} s={5} /> : null}
            {t >= c22.fifty && t < c22.talked ? <Speech cx={186} y={84} text={t >= c22.room ? 'IN EVERY ROOM' : '50 YEARS...'} tx={194} s={5} /> : null}
            {t >= c22.reason ? <Sparkles cx={168} cy={130} t={t} r={40} /> : null}
          </>
        ) : (
          <>
            <OfficeSet t={t} />
            <Sprite x={90} y={150} look={LOOKS.you} eye="open" mouth="smile" arm={step % 4 < 2 ? 'up' : 'down'} />
            <Sprite x={180} y={150} flip look={LOOKS.hollis} eye="open" mouth="smile" />
            <Speech cx={90} y={96} text="HI MR. HOLLIS" tx={92} s={5} />
            <Plate cx={240} y={20} text={`NIGHT ${Math.round(count(t, c22.talked, c22.reason - 0.3, 1, 730))}`} s={7} />
            <R x={0} y={0} w={320} h={180} c={P.white} o={step % 8 < 1 ? 0.15 : 0} />
          </>
        )}
        {t >= c22.week && t < c22.knew ? <Plate cx={160} y={14} text="1 WEEK LATER" s={7} /> : null}
      </Stage>
      <Sfx at={c22.week} s="click-8bit" />
      <Sfx at={c22.finds} s="cloth-2" v={0.5} />
      <Sfx at={c22.coffees + 0.6} s="card-place-1" v={0.2} />
      <Sfx at={c22.knew} s="pep-sound-3" v={0.25} />
      <Sfx at={c22.tellToo} s="click-8bit" />
      <Sfx at={c22.fifty} s="pep-sound-3" v={0.4} />
      <Sfx at={c22.talked} s="phase-jump-2" v={0.3} />
      <Ticks t0={c22.talked + 0.3} t1={c22.reason - 0.4} n={8} v={0.18} />
      <Sfx at={c22.reason} s="confirmation-002" v={0.45} />
    </>
  );
};

// ═════════════════════════ 23 · The point ═════════════════════════
const c23 = {
  everyone: at('You can see what everyone has'),
  losing: at('But it took losing'),
  owns: at('owns'),
  worth: at('worth', 440),
};
const CROWD = [LOOKS.stranger1, LOOKS.stranger2, LOOKS.stranger3, LOOKS.stranger4, LOOKS.nurse, LOOKS.waiter, LOOKS.painter, LOOKS.theo];

export const Point: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage>
        <StreetSet t={t} />
        {CROWD.map((lk, i) => {
          const x = 20 + i * 40;
          const gone = t >= c23.losing + i * 0.45;
          return (
            <g key={i}>
              <Sprite x={x} y={170 + (gone ? 0 : bob(t, i))} look={lk} eye="open" mouth={gone ? 'smile' : 'flat'} flip={i % 2 === 1} />
              {t >= c23.everyone + i * 0.12 && !gone ? <ItemBox cx={x} y={i % 2 ? 108 : 124} text={['$38', '$9K', '$120', '$2', '$51', '$112', '$2.6M', '-$31K'][i]} neg={i === 7} /> : null}
            </g>
          );
        })}
        <Sprite x={160} y={170} look={LOOKS.you} eye="open" mouth="smile" />
        {t >= c23.owns ? <Plate cx={160} y={30} text={t >= c23.worth ? 'WORTH' : 'OWNS'} s={16} c={t >= c23.worth ? P.gold : P.white} /> : null}
        {t >= c23.worth ? <Sparkles cx={160} cy={42} t={t} r={60} /> : null}
      </Stage>
      {CROWD.map((_, i) => (
        <Sfx key={i} at={c23.everyone + i * 0.12} s="coin-collect" v={0.15} r={1 + i * 0.04} />
      ))}
      {CROWD.map((_, i) => (
        <Sfx key={`m${i}`} at={c23.losing + i * 0.45} s="minimize-006" v={0.2} r={1 - i * 0.03} />
      ))}
      <Sfx at={c23.owns} s="click-8bit" />
      <Sfx at={c23.worth} s="confirmation-001" v={0.6} />
    </>
  );
};

// ═════════════════════════ 24 · The mirror ═════════════════════════
const c24 = {
  morning: at('The next morning'),
  brushing: at('brushing'),
  freeze: at('freeze'),
  mirror: at('In the mirror'),
  number: at('a number above your own'),
  noDollar: at('no dollar sign'),
  up: at("And it's going up"),
  end: endOf("And it's going up."),
};

export const Mirror: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const frozen = t >= c24.freeze;
  const brush = !frozen && step % 2 === 0;
  const hearts = t < c24.up ? 1 : Math.round(count(t, c24.up, c24.end + 0.6, 1, 9));
  return (
    <>
      <Stage vb={t >= c24.mirror ? [110, 12, 100, 56] : [0, 0, 320, 180]}>
        <BathroomSet t={t} />
        {/* reflection inside the mirror */}
        <svg x={123} y={23} width={74} height={64} viewBox="123 23 74 64" overflow="hidden">
          <Sprite x={160} y={84} flip look={LOOKS.you} eye={frozen ? 'wide' : 'sleepy'} mouth={frozen ? 'open' : 'flat'} arm={frozen ? 'down' : 'up'} />
          {t >= c24.number ? (
            <g>
              <ItemBox cx={160} y={rise(t, c24.number, 60, 26, 0.5) + bob(t)} text={t >= c24.noDollar ? String(hearts) : '?'} icon="heart" />
              {t >= c24.up ? <Sparkles cx={160} cy={34} t={t} r={24} /> : null}
            </g>
          ) : null}
        </svg>
        <Sprite x={160} y={170} look={LOOKS.you} eye={frozen ? 'wide' : 'sleepy'} mouth={frozen ? 'open' : 'flat'} arm={brush ? 'up' : frozen ? 'down' : 'out'} />
        {!frozen ? <R x={164} y={brush ? 144 : 146} w={6} h={1} c={P.teal} /> : null}
        {frozen && t < c24.mirror ? <Emote x={164} y={122} ch="!" /> : null}
      </Stage>
      <Sfx at={c24.morning} s="click-8bit" />
      {Array.from({length: 6}).map((_, i) => (
        <Sfx key={i} at={c24.brushing + i * 0.2} s="cloth-2" v={0.12} r={1.6} />
      ))}
      <Sfx at={c24.freeze} s="glitch-004" v={0.6} />
      <Sfx at={c24.mirror} s="click-8bit" />
      <Sfx at={c24.number} s="high-up" v={0.3} />
      <Sfx at={c24.noDollar} s="pep-sound-3" />
      <Ticks t0={c24.up} t1={c24.end + 0.5} n={8} />
      <Sfx at={c24.end + 0.6} s="coin-collect" />
    </>
  );
};

// ═════════════════════════ 25 · Outro ═════════════════════════
const c25 = {
  so: at('So, would'),
  balance: at('bank balance', 456),
  never: at('never know'),
  comments: at('Tell me in the comments', 460),
  subscribe: at('subscribe'),
};

export const Outro: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const choice = t >= c25.never ? 1 : 0;
  const pressed = t >= c25.subscribe && t < c25.subscribe + 0.3;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={rise(t, c25.so, -20, 14, 0.3)} text="WOULD YOU WANT TO SEE?" s={6} />
        <Sprite x={160} y={74 + bob(t)} look={LOOKS.you} eye="open" mouth="smile" />
        <Emote x={168} y={32} ch="?" />
        <R x={60} y={78} w={200} h={40} c={P.gold} />
        <R x={62} y={80} w={196} h={36} c={P.outline} />
        {t >= c25.balance ? (
          <>
            <Txt x={90} y={96} s={7}>
              {`${choice === 0 && step % 4 < 3 ? '>' : ' '} YES, SHOW ME`}
            </Txt>
            <Txt x={90} y={110} s={7}>
              {`${choice === 1 && step % 4 < 3 ? '>' : ' '} NO, NEVER`}
            </Txt>
          </>
        ) : null}
        {t >= c25.comments ? (
          <g transform={`translate(0 ${hop(t, c25.comments, 3)})`}>
            <R x={60} y={124} w={30} h={20} c={P.outline} />
            <R x={62} y={126} w={26} h={16} c={P.white} />
            {[66, 73, 80].map((x) => (
              <R key={x} x={x} y={133} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
        {t >= c25.subscribe ? (
          <g transform={`translate(0 ${pressed ? 2 : 0})`}>
            <R x={156} y={124} w={104} h={22} c={P.redDark} />
            <R x={156} y={124} w={104} h={pressed ? 22 : 20} c={P.red} />
            <Txt x={208} y={138} s={7} a="middle">
              SUBSCRIBE
            </Txt>
          </g>
        ) : null}
        {t >= c25.subscribe + 0.4 ? <Sparkles cx={208} cy={134} t={t} r={60} /> : null}
      </Stage>
      <Sfx at={c25.so} s="confirmation-002" v={0.4} />
      <Sfx at={c25.balance} s="click-8bit" />
      <Sfx at={c25.never} s="click-8bit" r={1.1} />
      <Sfx at={c25.comments} s="click-8bit" />
      <Sfx at={c25.subscribe} s="confirmation-001" v={0.6} />
    </>
  );
};
