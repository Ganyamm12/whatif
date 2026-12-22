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
import {BoardroomSet, LobbySet, TowerSet} from './sets';

const Lock: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = P.gold}) => (
  <g>
    <R x={x + 2} y={y} w={8} h={2} c={c} />
    <R x={x + 1} y={y + 1} w={2} h={6} c={c} />
    <R x={x + 9} y={y + 1} w={2} h={6} c={c} />
    <R x={x} y={y + 6} w={12} h={10} c={c} />
    <R x={x + 5} y={y + 9} w={2} h={4} c={P.outline} />
  </g>
);

const Eye: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x + 2} y={y - 1} w={12} h={12} c={P.outline} />
    <R x={x - 1} y={y + 1} w={18} h={8} c={P.outline} />
    <R x={x + 3} y={y} w={10} h={2} c={P.white} />
    <R x={x} y={y + 2} w={16} h={6} c={P.white} />
    <R x={x + 3} y={y + 8} w={10} h={2} c={P.white} />
    <R x={x + 6} y={y + 2} w={4} h={6} c={P.blue} />
  </g>
);

const Laptop: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>
    <R x={x} y={y} w={26} h={18} c={P.outline} />
    <R x={x + 2} y={y + 2} w={22} h={14} c={stepOf(t) % 6 < 3 ? '#6FB7D8' : '#62A8C8'} />
    <R x={x - 4} y={y + 18} w={34} h={3} c={P.metalDark} />
  </g>
);

// ═════════════════════════ 13 · Norway ═════════════════════════
const c13 = {
  norway: at('In Norway'),
  real: at('your power is real'),
  publishes: at('publishes'),
  anyone: at('anyone can look'),
  since: at('since 2014'),
  look: at('Look someone up'),
  see: at('they can see that'),
  love: at('People love'),
  caught: at('caught'),
};

export const Norway: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const typed = 'A. HANSEN'.slice(0, Math.max(0, Math.floor((t - c13.anyone) * 8)));
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {t < c13.publishes ? (
          <>
            {/* simplified Norway coastline, stacked pixel blocks */}
            {[
              [150, 20, 26],
              [140, 34, 30],
              [130, 48, 30],
              [118, 62, 34],
              [104, 76, 40],
              [96, 90, 44],
              [88, 104, 50],
              [86, 118, 58],
              [92, 132, 48],
              [100, 146, 30],
            ].map(([x, y, w], i) => (
              <R key={i} x={x} y={y} w={w} h={14} c={P.green} />
            ))}
            <R x={176} y={14} w={60} h={10} c={P.green} />
            {t >= c13.norway ? (
              <g transform={`translate(0 ${rise(t, c13.norway, -60, 0, 0.4)})`}>
                <R x={118} y={100} w={2} h={30} c={P.outline} />
                <R x={120} y={100} w={24} h={16} c={P.red} />
                <R x={126} y={100} w={4} h={16} c={P.white} />
                <R x={120} y={106} w={24} h={4} c={P.white} />
                <R x={127} y={100} w={2} h={16} c={P.blue} />
                <R x={120} y={107} w={24} h={2} c={P.blue} />
              </g>
            ) : null}
            <Plate cx={240} y={120} text="NORWAY" s={8} />
            {t >= c13.real ? <Sparkles cx={130} cy={96} t={t} r={50} /> : null}
          </>
        ) : t < c13.look ? (
          <>
            <R x={30} y={20} w={260} h={140} c={P.outline} />
            <R x={32} y={32} w={256} h={126} c="#EDE6F2" />
            <R x={32} y={22} w={256} h={10} c={P.blueDark} />
            <Txt x={40} y={30} s={6} c={P.white}>
              TAX LIST
            </Txt>
            {t < c13.anyone
              ? Array.from({length: 8}).map((_, i) => {
                  const off = (step * 2) % 16;
                  return (
                    <g key={i}>
                      <R x={44} y={40 + i * 16 - off} w={70} h={6} c={P.grey} />
                      <R x={130} y={40 + i * 16 - off} w={40 + ((i * 37) % 90)} h={6} c={P.goldDark} />
                    </g>
                  );
                })
              : (
                <g>
                  <R x={60} y={70} w={200} h={20} c={P.outline} />
                  <R x={62} y={72} w={196} h={16} c={P.white} />
                  <Txt x={68} y={84} s={8} c={P.outline}>
                    {typed + (step % 4 < 2 ? '_' : '')}
                  </Txt>
                  <Plate cx={160} y={40} text="SEARCH" s={7} />
                  {t >= c13.since ? (
                    <g>
                      <Eye x={120} y={112} />
                      <Lock x={148} y={108} />
                      <Plate cx={200} y={110} text="SINCE 2014" s={6} />
                    </g>
                  ) : null}
                </g>
              )}
          </>
        ) : (
          <>
            <R x={159} y={10} w={2} h={160} c={P.goldDark} />
            <Sprite x={70} y={150 + hop(t, c13.caught, 4)} look={LOOKS.stranger3} eye={t >= c13.caught ? 'wide' : 'open'} mouth={t >= c13.caught ? 'open' : 'smile'} />
            <Laptop x={84} y={118} t={t} />
            <Sprite x={240} y={150} flip look={LOOKS.stranger2} eye="open" arm="phone" mouth={t >= c13.see ? 'frown' : 'flat'} />
            {t >= c13.see ? <Speech cx={240} y={88} text="YOU WERE VIEWED" tx={236} dark /> : null}
            {t >= c13.love && t < c13.caught
              ? [0, 1].map((i) => <Emote key={i} x={i ? 100 : 40} y={96 - (step % 4 < 2 ? 0 : 1)} ch="$" />)
              : null}
            {t >= c13.caught ? <Emote x={74} y={100} ch="!" /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c13.norway} s="click-8bit" />
      <Sfx at={c13.norway + 0.3} s="card-place-1" v={0.5} />
      <Sfx at={c13.real} s="pep-sound-3" v={0.4} />
      <Sfx at={c13.publishes} s="book-flip-3" />
      {Array.from({length: 9}).map((_, i) => (
        <Sfx key={i} at={c13.anyone + i / 8} s="click-8bit" v={0.2} r={1 + (i % 3) * 0.1} />
      ))}
      <Sfx at={c13.since} s="metal-latch" />
      <Sfx at={c13.look} s="click-8bit" />
      <Sfx at={c13.see} s="notification-pop" />
      <Sfx at={c13.love} s="pep-sound-3" v={0.35} />
      <Sfx at={c13.caught} s="jump-8bit" />
    </>
  );
};

// ═════════════════════════ 14 · Quick question ═════════════════════════
const c14 = {
  quick: at('Quick question'),
  check: at('If you could check'),
  whose: at('whose would'),
  comments: at('Tell me in the comments'),
};

export const Question: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={rise(t, c14.quick, 0, 16, 0.3)} text="QUICK QUESTION" s={8} />
        <Sprite x={160} y={96 + bob(t)} look={LOOKS.you} eye="open" mouth="smile" />
        {t >= c14.check ? <Emote x={166} y={48} ch="?" /> : null}
        <R x={20} y={rise(t, c14.quick, 200, 104, 0.4)} w={280} h={40} c={P.gold} />
        <R x={22} y={rise(t, c14.quick, 200, 104, 0.4) + 2} w={276} h={36} c={P.outline} />
        {t >= c14.whose ? (
          <Txt x={160} y={128} s={8} a="middle">
            {'WHOSE NUMBER?' + (step % 4 < 2 ? '_' : ' ')}
          </Txt>
        ) : null}
        {t >= c14.comments ? (
          <g transform={`translate(0 ${hop(t, c14.comments, 3) + (step % 6 < 3 ? 0 : -1)})`}>
            <R x={250} y={44} w={40} h={26} c={P.outline} />
            <R x={252} y={46} w={36} h={22} c={P.white} />
            <R x={258} y={68} w={6} h={6} c={P.white} />
            {[258, 268, 278].map((x) => (
              <R key={x} x={x} y={55} w={4} h={4} c={P.outline} />
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c14.quick} s="confirmation-002" v={0.4} />
      <Sfx at={c14.whose} s="pep-sound-3" />
      <Sfx at={c14.comments} s="click-8bit" />
    </>
  );
};

// ═════════════════════════ 15 · Viral → the firm ═════════════════════════
const c15 = {
  viral: at('goes viral'),
  seller: at('The car seller'),
  calls: at('investment firm calls'),
  care: at("They don't care"),
  negotiations: at('negotiations'),
  claims: at('claims'),
  lying: at("who's lying"),
};

export const Viral: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const views = count(t, c15.viral, c15.seller + 1.5, 0, 1200000);
  const claims = [
    ['$90M', 0],
    ['$75M', 0.3],
    ['$120M', 0.6],
  ] as const;
  return (
    <>
      <Stage vb={t >= c15.care && t < c15.negotiations ? [80, 50, 160, 90] : [0, 0, 320, 180]}>
        {t < c15.care ? (
          <>
            <UIBack t={t} />
            <g transform={`translate(${t >= c15.calls && step % 2 ? 2 : 0} 0)`}>
              <R x={70} y={30} w={180} h={110} c={P.outline} />
              <R x={74} y={34} w={172} h={84} c={P.sky} />
              <R x={74} y={100} w={172} h={18} c="#7A7A8A" />
              <Sprite x={140} y={112} look={LOOKS.you} eye="open" mouth="smile" />
              <ItemBox cx={200} y={60 + bob(t)} text="$310K" />
              <R x={74} y={122} w={Math.round(172 * Math.min(1, (t - c15.viral) / 4))} h={3} c={P.red} />
              <Txt x={78} y={134} s={6}>
                {`${Math.round(views).toLocaleString('en-US')} VIEWS`}
              </Txt>
            </g>
            {t >= c15.seller ? <Plate cx={160} y={rise(t, c15.seller, 0, 8, 0.3)} text="NEVER WRONG" s={8} /> : null}
            {t >= c15.calls ? <Plate cx={160} y={150} text="INCOMING CALL" s={7} rim={P.green} /> : null}
          </>
        ) : (
          <>
            <BoardroomSet t={t} />
            <Sprite x={50} y={140} look={LOOKS.you} eye="open" />
            <Sprite x={160} y={140 + (t < c15.negotiations ? hop(t, c15.care, 2) : 0)} flip look={LOOKS.exec} eye="open" mouth="smile" arm={t < c15.negotiations ? 'up' : 'down'} />
            {t >= c15.negotiations ? (
              <>
                <Sprite x={210} y={140} flip look={LOOKS.sales} eye="open" />
                <Sprite x={260} y={140} flip look={LOOKS.shiny} eye="open" mouth="smile" />
              </>
            ) : null}
            {t >= c15.claims
              ? claims.map(([txt, d], i) => {
                  const a = c15.claims + d;
                  if (t < a) return null;
                  const liar = i === 2 && t >= c15.lying;
                  const glitch = i === 2 && t >= c15.lying && t < c15.lying + 0.4 && step % 2;
                  return <ItemBox key={i} cx={[160, 210, 260][i]} y={rise(t, a, 110, i % 2 ? 66 : 82, 0.3)} text={liar && !glitch ? '-$4M' : txt} neg={liar && !glitch} shake={glitch ? 2 : 0} />;
                })
              : null}
            {t >= c15.lying + 0.3 ? <Plate cx={260} y={40} text="LIAR" s={8} rim={P.red} /> : null}
          </>
        )}
      </Stage>
      <Ticks t0={c15.viral} t1={c15.seller + 1.4} n={10} v={0.2} />
      <Sfx at={c15.seller} s="confirmation-001" v={0.5} />
      <Sfx at={c15.calls} s="notification-pop" />
      <Sfx at={c15.calls + 0.5} s="notification-pop" />
      <Sfx at={c15.care} s="click-8bit" />
      <Sfx at={c15.negotiations} s="click-8bit" r={1.1} />
      {claims.map(([, d], i) => (
        <Sfx key={i} at={c15.claims + d} s="pep-sound-3" v={0.35} r={1 + i * 0.08} />
      ))}
      <Sfx at={c15.lying} s="glitch-004" v={0.6} />
      <Sfx at={c15.lying + 0.3} s="error-buzz" v={0.45} />
    </>
  );
};

// ═════════════════════════ 16 · The big deal ═════════════════════════
const c16 = {
  big: at('Then the big one'),
  four: at('four hundred million'),
  fourEnd: endOf('four hundred million dollars'),
  swears: at('swears'),
  friday: at('Friday, three'),
  floor: at('top floor'),
  bonus: at('your bonus'),
  two: at('two million', 280),
  twoEnd: endOf('two million dollars', 280),
  miss: at('Miss it'),
  done: at("And you're done"),
};

export const Deal: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const tilt = Math.round(count(t, c16.floor, c16.floor + 2.2, 40, -300));
  return (
    <>
      {t < c16.friday ? (
        <Stage>
          <BoardroomSet t={t} />
          <Sprite x={50} y={140} look={LOOKS.you} eye="open" />
          <Sprite x={210} y={140} flip look={LOOKS.sales} eye="open" />
          <Sprite x={260} y={140} flip look={LOOKS.shiny} eye="open" mouth="smile" />
          <ItemBox cx={140} y={rise(t, c16.big, -20, 100, 0.4)} text={t >= c16.four ? money(count(t, c16.four, c16.fourEnd, 0, 400000000)) : '$???'} />
          {t >= c16.fourEnd ? <Sparkles cx={140} cy={108} t={t} r={56} /> : null}
          {t >= c16.swears ? <ItemBox cx={236} y={60 + (step % 4 < 2 ? 0 : -1)} text="???" /> : null}
        </Stage>
      ) : t < c16.floor ? (
        <Stage>
          <UIBack t={t} />
          <R x={70} y={40} w={80} h={80} c={P.white} />
          <R x={70} y={40} w={80} h={18} c={P.red} />
          <Txt x={110} y={98} s={12} a="middle" c={P.outline}>
            FRI
          </Txt>
          <Plate cx={220} y={66} text="3:00" s={16} />
        </Stage>
      ) : t < c16.bonus ? (
        <Stage vb={[60, tilt, 200, 112]}>
          <TowerSet t={t} />
          {tilt < -200 ? (
            <g>
              <R x={210} y={-292 + (step % 4 < 2 ? 0 : 2)} w={14} h={4} c={P.red} />
              <R x={210} y={-296 + (step % 4 < 2 ? 0 : 2)} w={4} h={12} c={P.red} />
              <Plate cx={222} y={-250} text="TOP FLOOR" s={6} />
            </g>
          ) : null}
        </Stage>
      ) : (
        <Stage>
          <UIBack t={t} />
          <Plate cx={160} y={30} text="YOUR BONUS" s={8} />
          <g transform={`translate(${t >= c16.miss && step % 2 ? 1 : 0} 0)`}>
            <ItemBox cx={160} y={70} text={t >= c16.two ? money(count(t, c16.two, c16.twoEnd, 0, 2000000)) : '$???'} />
            {t >= c16.miss ? (
              <g>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <R key={i} x={136 + i * 8} y={70 + (i % 2 ? 4 : 0)} w={8} h={2} c={P.outline} />
                ))}
              </g>
            ) : null}
          </g>
          {t >= c16.miss ? <Plate cx={160} y={110} text="MISS = OUT" s={8} rim={P.red} /> : null}
          {t >= c16.done ? <R x={0} y={0} w={320} h={180} c={P.outline} /> : null}
        </Stage>
      )}
      <Sfx at={c16.big} s="card-place-1" v={0.6} />
      <Ticks t0={c16.four} t1={c16.fourEnd - 0.2} n={10} />
      <Sfx at={c16.fourEnd - 0.2} s="coin-collect" />
      <Sfx at={c16.swears} s="pep-sound-3" v={0.4} />
      <Sfx at={c16.friday} s="book-flip-3" />
      <Sfx at={c16.friday + 0.6} s="hover-tick" />
      <Sfx at={c16.floor} s="whoosh-soft.wav" v={0.3} />
      <Sfx at={c16.floor + 2.2} s="click-8bit" />
      <Sfx at={c16.bonus} s="click-8bit" />
      <Ticks t0={c16.two} t1={c16.twoEnd - 0.2} n={8} />
      <Sfx at={c16.twoEnd - 0.2} s="coin-collect" />
      <Sfx at={c16.miss} s="glitch-004" v={0.6} />
      <Sfx at={c16.done} s="phaser-down-1" v={0.4} />
    </>
  );
};

// ═════════════════════════ 17 · The lobby (climax) ═════════════════════════
const c17 = {
  start: at('Friday.', 288),
  two52: at('Two fifty-two'),
  lobby: at('step into the lobby'),
  hollis: at('Hollis by the elevators'),
  gray: at('face gray'),
  above: at('Above his head:', 298),
  three1: at('three point one', 298),
  three0: at('Three point zero'),
  two8: at('Two point eight'),
  two5: at('Two point five'),
  chunks: at('Falling in chunks'),
  yes: at('Yes,'),
  understand: at('I understand'),
  wont: at("I won't tell"),
  y2024: at('In 2024'),
  five: at('five billion'),
  fbi: at('FBI'),
  only: at("And that's only"),
  doors: at('The elevator doors open'),
  eight: at('Eight minutes', 320),
  up: at('Up there'),
  down: at('Down here'),
  disappearing: at('disappearing'),
  prove: at("You can't prove"),
  two1: at('Two point one'),
  close: at('You let the doors close'),
  end: at('Mr. Hollis. Hang'),
};

const hollisVal = (t: number) => {
  if (t < c17.three0) return 3.1;
  if (t < c17.two8) return 3.0;
  if (t < c17.two5) return 2.8;
  if (t < c17.up) return 2.5;
  if (t < c17.two1) return count(t, c17.down, c17.two1, 2.5, 2.2);
  return 2.1;
};

export const Lobby: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const val = hollisVal(t);
  const shake = t >= c17.three0 && t < c17.yes ? (step % 2) * (t >= c17.two5 ? 2 : 1) : 0;
  const youX = t < c17.lobby ? 10 : Math.min(110, 10 + Math.floor((t - c17.lobby) * 80));
  const open = t < c17.doors ? 0 : t < c17.close ? Math.min(1, (t - c17.doors) / 0.6) : Math.max(0, 1 - (t - c17.close - 0.4) / 0.6);
  const hollisBoxY = rise(t, c17.above, 110, 86, 0.4) + bob(t);
  const lobbyCam = cam(t, [
    [c17.lobby, [0, 0, 320, 180]],
    [c17.hollis, [100, 66, 160, 90]],
    [c17.yes, [130, 78, 120, 68]],
  ]);
  const inLobby = t >= c17.lobby && t < c17.y2024;
  const afterStats = t >= c17.doors;
  const split = t >= c17.up && t < c17.prove;
  const LobbyScene = ({faceGrey = true}: {faceGrey?: boolean}) => (
    <>
      <LobbySet t={t} open={open} />
      <Sprite x={youX} y={160 - (t >= c17.lobby && youX < 110 ? step % 2 : 0)} look={LOOKS.you} eye="open" flip={t >= c17.prove && t < c17.two1 ? step % 10 < 5 : false} />
      <Sprite x={200} y={160} look={LOOKS.hollis} flip eye="open" mouth={t >= c17.yes ? 'open' : 'frown'} arm="phone" />
      {faceGrey && t >= c17.gray ? <R x={194} y={130} w={12} h={11} c={P.grey} o={0.45} /> : null}
      {t >= c17.above ? (
        <>
          <Tether x={200} y1={hollisBoxY + 16} y2={126} t={t} from={c17.above + 0.2} />
          <ItemBox cx={200} y={hollisBoxY} text={millions(val)} shake={shake} neg={val < 2.6 && t >= c17.two5} />
        </>
      ) : null}
      {t >= c17.chunks && t < c17.yes
        ? Array.from({length: 4}).map((_, i) => {
            const p = ((t - c17.chunks) * 1.6 + i / 4) % 1;
            return <Coin key={i} x={190 + i * 6} y={hollisBoxY + 18 + p * 36} />;
          })
        : null}
    </>
  );
  return (
    <>
      {t < c17.lobby ? (
        <Stage>
          <R x={0} y={0} w={320} h={180} c={P.outline} />
          <Plate cx={160} y={70} text={t >= c17.two52 ? '2:52' : 'FRI'} s={20} />
        </Stage>
      ) : inLobby ? (
        <Stage vb={lobbyCam}>
          <LobbyScene />
          {t >= c17.yes ? <Speech cx={188} y={104} text={t >= c17.wont ? "WON'T TELL" : t >= c17.understand ? 'I UNDERSTAND' : 'YES...'} tx={204} s={5} /> : null}
        </Stage>
      ) : !afterStats ? (
        <Stage>
          <UIBack t={t} />
          {t < c17.only ? (
            <>
              <Sprite x={90} y={140} look={LOOKS.hollis} eye="open" mouth="frown" />
              <Plate cx={90} y={60} text="60+" s={12} />
              <ItemBox cx={210} y={70} text={t >= c17.five ? `$${count(t, c17.five, c17.five + 1, 0, 4.9).toFixed(1)}B` : '$???'} neg />
              <Txt x={210} y={104} s={6} a="middle">
                LOST TO FRAUD
              </Txt>
              {t >= c17.fbi ? <Plate cx={210} y={124} text="FBI, 2024" s={6} /> : null}
            </>
          ) : (
            <>
              <R x={10} y={70} w={300} h={100} c="#2A3F73" />
              {Array.from({length: 6}).map((_, i) => (
                <R key={i} x={20 + ((step * 3 + i * 53) % 280)} y={74 + i * 14} w={14} h={1} c={P.sky} o={0.6} />
              ))}
              <R x={140} y={56} w={40} h={14} c={P.white} />
              <R x={100} y={70} w={120} h={90} c={P.ice} o={0.6} />
              <Plate cx={160} y={28} text="REPORTED" s={7} />
            </>
          )}
        </Stage>
      ) : split ? (
        <Stage>
          <svg x={0} y={0} width={320} height={89} viewBox="40 40 240 67">
            <BoardroomSet t={t} />
            <ItemBox cx={160} y={70 + bob(t)} text="$2,000,000" />
          </svg>
          <R x={0} y={89} w={320} h={2} c={P.gold} />
          <svg x={0} y={91} width={320} height={89} viewBox="100 86 240 67">
            <LobbyScene faceGrey={false} />
          </svg>
          <Plate cx={40} y={8} text="UP" s={7} />
          <Plate cx={40} y={96} text="DOWN" s={7} rim={t >= c17.down ? P.red : P.gold} />
          {t >= c17.eight ? <Plate cx={280} y={8} text="8:00" s={8} /> : null}
        </Stage>
      ) : (
        <Stage vb={t >= c17.close ? [0, 0, 320, 180] : t >= c17.two1 ? [100, 66, 160, 90] : [40, 40, 200, 112]}>
          <LobbyScene />
          {t >= c17.prove && t < c17.two1 ? <Emote x={youX + 4} y={110} ch="?" /> : null}
          {t >= c17.eight && t < c17.close ? <Plate cx={170} y={22} text="8:00" s={8} /> : null}
        </Stage>
      )}
      <Sfx at={c17.start} s="hover-tick" />
      <Sfx at={c17.two52} s="click-8bit" />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c17.lobby + i * 0.3} s="click-8bit" v={0.15} r={0.7} />
      ))}
      <Sfx at={c17.hollis} s="click-8bit" />
      <Sfx at={c17.above} s="high-up" v={0.3} />
      <Sfx at={c17.three0} s="phaser-down-2" v={0.45} />
      <Sfx at={c17.two8} s="phaser-down-2" v={0.45} r={0.92} />
      <Sfx at={c17.two5} s="phaser-down-2" v={0.45} r={0.85} />
      <Sfx at={c17.chunks} s="handle-coins-2" v={0.5} />
      <Sfx at={c17.understand} s="pep-sound-3" v={0.25} r={0.8} />
      <Sfx at={c17.y2024} s="click-8bit" />
      <Ticks t0={c17.five} t1={c17.five + 0.9} n={6} />
      <Sfx at={c17.fbi} s="click-8bit" r={1.2} />
      <Sfx at={c17.only} s="phaser-down-1" v={0.4} />
      <Sfx at={c17.doors} s="confirmation-001" v={0.6} />
      <Sfx at={c17.eight} s="hover-tick" />
      <Sfx at={c17.up} s="coin-collect" v={0.4} />
      <Sfx at={c17.down} s="phaser-down-1" v={0.4} />
      <Sfx at={c17.prove} s="click-8bit" v={0.3} />
      <Sfx at={c17.two1} s="phaser-down-2" v={0.5} r={0.8} />
      <Sfx at={c17.close + 0.4} s="door-close-4" v={0.35} />
    </>
  );
};

// ═════════════════════════ 18 · Hang up ═════════════════════════
const c18 = {
  start: at('Mr. Hollis. Hang'),
  waves: at('He waves'),
  fraud: at("The bank's fraud"),
  hacked: at('hacked'),
  move: at('move everything'),
  tell: at('tell no one'),
  real: at('A real bank'),
  call: at('Call them yourself'),
  back: at('back of your card'),
  wrong: at("If I'm wrong"),
};

export const HangUp: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const cardFlip = t >= c18.call ? Math.min(1, (t - c18.call) / 0.4) : 0;
  const cardW = Math.round(120 * Math.abs(1 - 2 * cardFlip));
  const lobby = t < c18.move || (t >= c18.real && t < c18.call) || t >= c18.wrong;
  return (
    <>
      <Stage vb={lobby ? [100, 66, 160, 90] : [0, 0, 320, 180]}>
        {lobby ? (
          <>
            <LobbySet t={t} />
            <Sprite x={170 + hop(t, c18.start, 0)} y={160 + hop(t, c18.start, 2)} look={LOOKS.you} eye="wide" mouth="open" arm={t >= c18.real ? 'out' : 'down'} />
            <Sprite x={210} y={160} flip look={LOOKS.hollis} eye="open" mouth="frown" arm={t >= c18.waves && t < c18.fraud ? (step % 2 ? 'out' : 'up') : 'phone'} />
            <ItemBox cx={210} y={92 + bob(t)} text="$2.1M" neg shake={step % 2} />
            {t < c18.waves ? <Speech cx={168} y={110} text="HANG UP." tx={170} /> : null}
            {t >= c18.fraud && t < c18.hacked ? <Plate cx={230} y={76} text='"BANK"' s={6} rim={P.green} /> : null}
            {t >= c18.hacked && t < c18.move ? <Plate cx={230} y={76} text="HACKED!" s={6} rim={P.red} /> : null}
            {t >= c18.real && t < c18.call ? <Speech cx={160} y={108} text="BANKS NEVER ASK" tx={172} s={5} /> : null}
            {t >= c18.wrong ? <Speech cx={164} y={108} text="I'LL PAY IT" tx={172} s={5} /> : null}
          </>
        ) : t < c18.real ? (
          <>
            <UIBack t={t} />
            <ItemBox cx={80} y={70} text="$2.1M" />
            <R x={150} y={60} w={80} h={40} c={P.red} />
            <R x={152} y={62} w={76} h={36} c={P.outline} />
            <Txt x={190} y={78} s={6} a="middle" c={P.redText}>
              SAFE
            </Txt>
            <Txt x={190} y={90} s={6} a="middle" c={P.redText}>
              ACCOUNT
            </Txt>
            {Array.from({length: 4}).map((_, i) => {
              const p = ((t - c18.move) * 1.4 + i / 4) % 1;
              return <Coin key={i} x={110 + p * 50} y={76 + Math.round(Math.sin(p * Math.PI) * -10)} />;
            })}
            {t >= c18.tell ? <Plate cx={160} y={124} text="TELL NO ONE" s={7} rim={P.red} /> : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <R x={160 - cardW / 2} y={50} w={cardW} h={76} c={cardFlip < 0.5 ? P.blue : P.metal} />
            {cardFlip >= 1 ? (
              <>
                <R x={100} y={62} w={120} h={14} c={P.outline} />
                <R x={110} y={96} w={100} h={12} c={t >= c18.back ? P.gold : P.white} />
                <Txt x={160} y={106} s={6} a="middle" c={P.outline}>
                  1-800-000-0000
                </Txt>
              </>
            ) : cardFlip < 0.5 ? (
              <R x={110} y={66} w={16} h={12} c={P.gold} />
            ) : null}
            {t >= c18.back ? <Plate cx={160} y={130} text="CALL THIS #" s={8} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c18.start} s="jump-8bit" v={0.25} />
      <Sfx at={c18.waves} s="cloth-2" v={0.6} />
      <Sfx at={c18.fraud} s="notification-pop" />
      <Sfx at={c18.hacked} s="error-buzz" />
      <Sfx at={c18.move} s="phaser-down-1" v={0.4} />
      <Sfx at={c18.tell} s="error-buzz" v={0.35} />
      <Sfx at={c18.real} s="pep-sound-3" />
      <Sfx at={c18.call} s="book-flip-3" />
      <Sfx at={c18.back} s="click-8bit" />
      <Sfx at={c18.wrong} s="click-8bit" />
    </>
  );
};

// ═════════════════════════ 19 · Saved ═════════════════════════
const c19 = {
  one9: at('One point nine'),
  hes: at('He hesitates'),
  hangs: at('hangs up'),
  dials: at('dials'),
  voice: at("You hear the bank's"),
  frozen: at('Transfers frozen'),
  locked: at('Accounts locked'),
  stops: at('the number stops'),
  climbing: at('Then it starts climbing'),
  two4: at('Two point four'),
  two9: at('Two point nine'),
  three1: at('Three point one million', 370),
  buzz: at('Your phone buzzes'),
  three11: at('Three eleven'),
  closed: at('We closed'),
  back: at("Don't come back"),
};

export const Saved: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const val = t < c19.two4 ? 1.9 : t < c19.two9 ? 2.4 : t < c19.three1 ? 2.9 : 3.1;
  const frozen = t >= c19.frozen && t < c19.climbing;
  const onYou = t >= c19.buzz;
  const shatter = t >= c19.back + 0.8;
  return (
    <>
      <Stage vb={onYou ? (shatter ? [60, 40, 200, 112] : [100, 66, 160, 90]) : [130, 66, 160, 90]}>
        <LobbySet t={t} />
        <Sprite x={170} y={160} look={LOOKS.you} eye={t >= c19.closed ? 'wide' : 'open'} mouth={t >= c19.closed ? 'frown' : 'flat'} arm={onYou ? 'phone' : 'down'} />
        <Sprite
          x={210}
          y={160}
          flip
          look={LOOKS.hollis}
          eye={t >= c19.climbing ? 'wide' : 'open'}
          mouth={t >= c19.climbing ? 'smile' : 'frown'}
          arm={t < c19.hangs || (t >= c19.dials && t < c19.three1) ? 'phone' : 'down'}
        />
        {t >= c19.hes && t < c19.hangs ? <Emote x={212} y={110} ch="..." /> : null}
        {t < c19.closed || shatter ? <ItemBox cx={210} y={92 + (frozen ? 0 : bob(t))} text={millions(val)} neg={val < 2.6} frozen={frozen} shake={t < c19.hes ? step % 2 : 0} /> : null}
        {frozen ? (
          <g>
            {step % 4 < 2 ? (
              <>
                <R x={183} y={91} w={54} h={1} c={P.white} />
                <R x={183} y={108} w={54} h={1} c={P.white} />
              </>
            ) : null}
            {[0, 1, 2, 3].map((i) => (
              <R key={i} x={186 + ((step * 7 + i * 13) % 48)} y={88 - ((step + i * 2) % 6) * 2} w={2} h={2} c={P.ice} />
            ))}
          </g>
        ) : null}
        {t >= c19.voice && t < c19.frozen ? <Plate cx={246} y={76} text="REAL BANK" s={5} rim={P.green} /> : null}
        {t >= c19.frozen && t < c19.climbing ? <Plate cx={250} y={76} text={t >= c19.locked ? 'LOCKED' : 'FROZEN'} s={6} rim={P.ice} /> : null}
        {t >= c19.locked && t < c19.climbing ? <Lock x={226} y={112 + (step % 4 < 2 ? 0 : 1)} c={P.ice} /> : null}
        {t >= c19.three1 ? <Sparkles cx={210} cy={100} t={t} r={30} /> : null}
        {onYou && t < c19.closed ? <Plate cx={150} y={86} text={t >= c19.three11 ? '3:11' : 'BZZT'} s={6} /> : null}
        {t >= c19.closed && !shatter ? (
          <Speech cx={160} y={92} text={t >= c19.back ? "DON'T COME BACK" : 'WE CLOSED WITHOUT YOU'} tx={172} s={5} dark />
        ) : null}
        {t >= c19.closed ? (
          !shatter ? (
            <ItemBox cx={160} y={70} text="$2,000,000" />
          ) : (
            Array.from({length: 12}).map((_, i) => {
              const d = (t - c19.back - 0.8) * 10;
              return <R key={i} x={130 + i * 5 + (i - 6) * d * 0.8} y={72 + d * d * 0.5 + (i % 3) * 3} w={3} h={3} c={i % 2 ? P.gold : P.outline} />;
            })
          )
        ) : null}
      </Stage>
      <Sfx at={c19.one9} s="phaser-down-2" v={0.45} r={0.75} />
      <Sfx at={c19.hangs} s="click-8bit" />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c19.dials + i * 0.15} s="click-8bit" v={0.3} r={1.3 + i * 0.1} />
      ))}
      <Sfx at={c19.voice} s="switch-on" v={0.6} />
      <Sfx at={c19.frozen} s="metal-latch" />
      <Sfx at={c19.locked} s="metal-latch" r={0.9} />
      <Sfx at={c19.two4} s="coin-collect" v={0.35} />
      <Sfx at={c19.two9} s="coin-collect" v={0.35} r={1.1} />
      <Sfx at={c19.three1} s="coin-collect" v={0.5} r={1.2} />
      <Sfx at={c19.buzz} s="notification-pop" />
      <Sfx at={c19.buzz + 0.4} s="notification-pop" />
      <Sfx at={c19.three11} s="click-8bit" />
      <Sfx at={c19.closed} s="error-buzz" />
      <Sfx at={c19.back + 0.8} s="explosion-crunch-000" v={0.25} r={1.4} />
    </>
  );
};

