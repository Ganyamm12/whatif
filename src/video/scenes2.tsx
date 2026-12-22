import React from 'react';
import {
  at,
  bob,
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
import {Car, CarLotSet, GasSet, LobbySet, OfficeSet, RestaurantSet, StoopSet, StreetSet, TowerSet} from './sets';

export const Note: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = P.white}) => (
  <g>
    <R x={x + 3} y={y} w={1} h={6} c={c} />
    <R x={x + 4} y={y} w={3} h={1} c={c} />
    <R x={x} y={y + 5} w={4} h={3} c={c} />
  </g>
);

const Mop: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y - 30} w={1} h={28} c={P.wainscot} />
    <R x={x - 3} y={y - 3} w={7} h={3} c={P.white} />
  </g>
);

const Bucket: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y - 12} w={14} h={12} c={P.outline} />
    <R x={x + 1} y={y - 11} w={12} h={11} c={P.gold} />
    <R x={x + 1} y={y - 11} w={12} h={2} c={P.ice} />
    <Mop x={x + 7} y={y - 6} />
  </g>
);

// ═════════════════════════ 6 · The wealth guess ═════════════════════════
const c6 = {
  guess: at('guess wrong'),
  study: at('2011'),
  americans: at('Americans guessed'),
  richest: at('richest fifth'),
  fifty: at('fifty-nine'),
  figure: at('The figure'),
  eighty: at('eighty-four'),
  anymore: at("You don't have to guess"),
};

export const Chart: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const bar = (from: number, pct: number) => Math.round(Math.min(1, Math.max(0, (t - from) / 0.8)) * pct);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        {t < c6.anymore ? (
          <>
            {t < c6.study ? (
              <>
                <Sprite x={160} y={120 + bob(t)} look={LOOKS.you} eye="open" mouth="frown" />
                <Emote x={166} y={68} ch="?" />
              </>
            ) : (
              <>
                <Plate cx={160} y={14} text="2011 STUDY" s={8} />
                {/* five people = five fifths */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    {t >= c6.richest && i === 0 ? <R x={24 + i * 22} y={92} w={18} h={44} c={P.gold} o={step % 4 < 2 ? 1 : 0.6} /> : null}
                    <Sprite x={33 + i * 22} y={134} look={i === 0 ? LOOKS.shiny : LOOKS.stranger3} eye="open" />
                  </g>
                ))}
                {t >= c6.richest ? <Plate cx={66} y={40} text="TOP 1/5" s={7} /> : null}
                {t >= c6.americans ? (
                  <>
                    <R x={150} y={132} w={150} h={2} c={P.white} />
                    <R x={150} y={36} w={2} h={96} c={P.white} />
                    {t >= c6.fifty ? (
                      <>
                        <R x={170} y={132 - bar(c6.fifty, 59)} w={40} h={bar(c6.fifty, 59)} c={P.grey} />
                        <Txt x={190} y={124 - bar(c6.fifty, 59)} s={7} a="middle">
                          59%
                        </Txt>
                        <Txt x={190} y={146} s={6} a="middle">
                          GUESS
                        </Txt>
                      </>
                    ) : null}
                    {t >= c6.eighty ? (
                      <>
                        <R x={240} y={132 - bar(c6.eighty, 84)} w={40} h={bar(c6.eighty, 84)} c={P.gold} />
                        <Txt x={260} y={124 - bar(c6.eighty, 84)} s={7} a="middle" c={P.gold}>
                          84%
                        </Txt>
                        <Txt x={260} y={146} s={6} a="middle" c={P.gold}>
                          REAL
                        </Txt>
                      </>
                    ) : null}
                  </>
                ) : null}
              </>
            )}
          </>
        ) : (
          <>
            {[70, 120, 200, 250].map((x, i) => (
              <g key={x}>
                <Sprite x={x} y={150} look={[LOOKS.stranger1, LOOKS.stranger2, LOOKS.stranger4, LOOKS.couple1][i]} eye="open" flip={i > 1} />
                <ItemBox cx={x} y={rise(t, c6.anymore + 0.2 + i * 0.25, 120, 90 + (i % 2) * 14, 0.3)} text={['$310', '$9K', '$47', '$2K'][i]} />
              </g>
            ))}
            <Sprite x={160} y={150 + hop(t, c6.anymore, 2)} look={LOOKS.you} eye="wide" mouth="smile" />
            <Sparkles cx={160} cy={110} t={t} r={18} />
          </>
        )}
      </Stage>
      <Sfx at={c6.guess} s="pep-sound-3" />
      <Sfx at={c6.study} s="click-8bit" />
      <Sfx at={c6.richest} s="click-8bit" r={1.1} />
      <Ticks t0={c6.fifty} t1={c6.fifty + 0.7} n={5} />
      <Ticks t0={c6.eighty} t1={c6.eighty + 0.7} n={6} />
      <Sfx at={c6.eighty + 0.8} s="coin-collect" />
      <Sfx at={c6.anymore} s="high-up" v={0.3} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c6.anymore + 0.2 + i * 0.25} s="coin-collect" v={0.22} r={1 + i * 0.06} />
      ))}
    </>
  );
};

// ═════════════════════════ 7 · Ronald Read (true story) ═════════════════════════
const c7 = {
  start: at('In 2014'),
  ronald: at('Ronald'),
  vermont: at('Vermont'),
  pumped: at('pumped'),
  years: at('twenty-five years'),
  janitor: at('janitor'),
  nobody: at('Almost nobody'),
  eightM: at('eight million'),
  stocks: at('stocks'),
  left: at('He left most'),
  hospital: at('hospital'),
  library: at('library'),
};

export const Read: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const years = Math.round(count(t, c7.pumped, c7.janitor - 0.2, 1, 25));
  return (
    <>
      <Stage>
        {t < c7.janitor ? (
          <>
            <GasSet t={t} />
            <Car x={Math.min(176, -90 + Math.floor((t - c7.start) * 140))} y={128} c={P.blue} />
            <Sprite x={160} y={150} look={LOOKS.read} eye="none" mouth="none" arm={step % 4 < 2 ? 'out' : 'down'} />
            {t >= c7.pumped ? <Plate cx={160} y={64} text={`${years} YEARS`} s={8} /> : null}
          </>
        ) : t < c7.left ? (
          <>
            <LobbySet t={t} />
            {t >= c7.nobody ? (
              // stock line climbing behind him
              <g>
                {Array.from({length: Math.min(30, Math.floor((t - c7.nobody) * 6))}).map((_, i) => (
                  <R key={i} x={40 + i * 8} y={120 - i * 2 - (i % 3) * 3} w={8} h={2} c={P.green} />
                ))}
              </g>
            ) : null}
            <Sprite x={120 + (step % 4 < 2 ? 0 : 2)} y={160} look={LOOKS.read} eye="none" mouth="none" arm="out" />
            <Mop x={134 + (step % 4 < 2 ? 0 : 2)} y={160} />
            {t >= c7.nobody ? (
              <ItemBox cx={120} y={rise(t, c7.nobody, 110, 94, 0.3) + bob(t)} text={t >= c7.eightM ? money(count(t, c7.eightM, c7.eightM + 1.4, 0, 8000000)) : '???'} />
            ) : null}
            {t >= c7.eightM + 1.4 ? <Sparkles cx={120} cy={100} t={t} r={44} /> : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            {/* hospital */}
            <g transform={`translate(0 ${t >= c7.hospital ? 0 : 200})`}>
              <R x={40} y={70} w={90} h={80} c={P.outline} />
              <R x={42} y={72} w={86} h={78} c={P.white} />
              <R x={79} y={84} w={12} h={30} c={P.red} />
              <R x={70} y={93} w={30} h={12} c={P.red} />
            </g>
            {/* library */}
            <g transform={`translate(0 ${t >= c7.library ? 0 : 200})`}>
              <R x={190} y={70} w={90} h={80} c={P.outline} />
              <R x={192} y={72} w={86} h={78} c={P.trim} />
              <R x={210} y={86} w={22} h={28} c={P.blue} />
              <R x={234} y={86} w={22} h={28} c={P.red} />
              <R x={232} y={86} w={2} h={28} c={P.outline} />
            </g>
            <ItemBox cx={160} y={20} text={money(count(t, c7.left, c7.left + 2.4, 8000000, 2000000))} />
            {Array.from({length: 6}).map((_, i) => {
              const p = ((t - c7.left) * 1.5 + i / 6) % 1;
              const toLeft = i % 2 === 0;
              return <Coin key={i} x={160 + (toLeft ? -1 : 1) * p * 75} y={36 + p * 60} />;
            })}
          </>
        )}
        <Plate cx={50} y={10} text="TRUE STORY" s={6} />
      </Stage>
      <Sfx at={c7.start} s="book-flip-3" />
      <Sfx at={c7.ronald} s="click-8bit" />
      <Ticks t0={c7.pumped} t1={c7.janitor - 0.3} n={8} v={0.2} />
      <Sfx at={c7.janitor} s="cloth-2" v={0.6} />
      <Sfx at={c7.nobody} s="pep-sound-3" />
      <Ticks t0={c7.eightM} t1={c7.eightM + 1.3} n={10} />
      <Sfx at={c7.eightM + 1.4} s="coin-collect" />
      <Sfx at={c7.hospital} s="confirmation-001" v={0.5} />
      <Sfx at={c7.library} s="confirmation-002" v={0.5} />
      <Sfx at={c7.left} s="handle-coins-2" v={0.5} />
    </>
  );
};

// ═════════════════════════ 8 · Mr. Hollis ═════════════════════════
const c8 = {
  start: at('You think about him'),
  office: at('office tower'),
  entry: at('data entry'),
  cleaner: at('The cleaner'),
  humming: at('humming'),
  asking: at('asking about'),
  every: at('every night for'),
  two: at('two years', 150),
  bucket: at('mop bucket'),
  three: at('three point one', 152),
  end: endOf('one million dollars', 152),
};

export const Hollis: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const hollisX = t < c8.cleaner ? 380 : Math.max(200, 380 - Math.floor((t - c8.cleaner) * 150));
  const nights = Math.round(count(t, c8.every, c8.two, 1, 730));
  return (
    <>
      {t < c8.office ? (
        <Stage vb={[60, -160, 200, 112]}>
          <TowerSet t={t} night />
        </Stage>
      ) : (
        <Stage vb={t >= c8.cleaner + 1.2 ? [110, 72, 160, 90] : [0, 0, 320, 180]}>
          <OfficeSet t={t} />
          <Sprite x={60} y={150} look={LOOKS.you} eye="open" arm={step % 2 ? 'out' : 'down'} />
          <Sprite x={hollisX} y={150 + (t >= c8.humming ? bob(t) : 0)} flip look={LOOKS.hollis} eye={t >= c8.humming && t < c8.asking ? 'closed' : 'open'} mouth="smile" />
          <Bucket x={hollisX - 34} y={150} />
          {t >= c8.humming && t < c8.asking
            ? [0, 1, 2].map((i) => {
                const s = (step + i * 4) % 12;
                return <Note key={i} x={hollisX - 4 + i * 6} y={104 - s * 2} />;
              })
            : null}
          {t >= c8.asking && t < c8.every ? <Speech cx={hollisX - 10} y={92} text="HOW'S YOUR DAY?" tx={hollisX - 4} /> : null}
          {t >= c8.every && t < c8.bucket ? (
            <g>
              <Plate cx={150} y={80} text={t >= c8.two ? '2 YEARS' : `NIGHT ${nights}`} s={7} />
            </g>
          ) : null}
          {t >= c8.bucket ? (
            <>
              <Tether x={hollisX - 27} y1={rise(t, c8.bucket, 120, 96, 0.5) + 16} y2={136} t={t} from={c8.bucket + 0.3} />
              <ItemBox cx={hollisX - 27} y={rise(t, c8.bucket, 120, 96, 0.5) + bob(t)} text={t >= c8.three ? millions(count(t, c8.three, c8.end, 0, 3.1)) : '???'} />
            </>
          ) : null}
          {t >= c8.end ? <Sparkles cx={hollisX - 27} cy={104} t={t} r={30} /> : null}
        </Stage>
      )}
      <Sfx at={c8.office} s="click-8bit" />
      <Sfx at={c8.cleaner} s="card-slide-2" v={0.6} />
      <Sfx at={c8.humming} s="pep-sound-2" v={0.35} />
      <Sfx at={c8.asking} s="pep-sound-3" />
      <Ticks t0={c8.every} t1={c8.two} n={8} v={0.2} />
      <Sfx at={c8.two} s="click-8bit" />
      <Sfx at={c8.bucket} s="high-up" v={0.3} />
      <Ticks t0={c8.three} t1={c8.end - 0.2} n={8} />
      <Sfx at={c8.end - 0.2} s="coin-collect" />
    </>
  );
};

// ═════════════════════════ 9 · Car lot ═════════════════════════
const c9 = {
  quit: at('quit'),
  cars: at('selling cars'),
  circle: at('circle'),
  rich: at('looks rich'),
  walk: at('You walk past'),
  tired: at('tired'),
  cash: at('pay cash'),
  month: at('By month two'),
  outsold: at('outsold'),
  combined: at('combined'),
};

export const CarLot: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const youX = t < c9.walk ? 40 : Math.min(152, 40 + Math.floor((t - c9.walk) * 50));
  const lb = (target: number, i: number) => Math.round(count(t, c9.outsold, c9.combined, [30, 40, 26, 34][i], target));
  return (
    <>
      <Stage>
        {t < c9.cars ? (
          <>
            <OfficeSet t={t} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="smile" arm="up" />
            <R x={70 + Math.floor((t - c9.quit) * 60)} y={110 - Math.floor((t - c9.quit) * 40)} w={6} h={8} c={P.white} />
          </>
        ) : t < c9.month ? (
          <>
            <CarLotSet t={t} />
            <Sprite x={250} y={162} look={LOOKS.shiny} eye="open" mouth="smile" />
            {[0, 1, 2].map((i) => {
              const a = (step / 4 + (i * Math.PI * 2) / 3) % (Math.PI * 2);
              return <Sprite key={i} x={250 + Math.round(Math.cos(a) * 26)} y={166 + Math.round(Math.sin(a) * 4)} flip={Math.cos(a) > 0} look={LOOKS.sales} eye="open" mouth="smile" />;
            })}
            {t >= c9.rich ? <ItemBox cx={250} y={rise(t, c9.rich, 130, 106, 0.3)} text="-$62,000" neg /> : null}
            <Sprite x={170} y={162} flip look={LOOKS.boots} eye="sleepy" />
            {t >= c9.cash ? <ItemBox cx={170} y={rise(t, c9.cash, 130, 102, 0.3)} text="$310,000" /> : null}
            {t >= c9.cash ? <Sparkles cx={170} cy={110} t={t} r={34} /> : null}
            <Sprite x={youX} y={164 - (t >= c9.walk && youX < 152 ? step % 2 : 0)} look={LOOKS.you} eye="open" mouth={t >= c9.cash ? 'smile' : 'flat'} />
          </>
        ) : (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={14} text="SALES" s={8} />
            {[
              ['YOU', 120, P.green],
              ['A', 40, P.grey],
              ['B', 32, P.grey],
              ['C', 36, P.grey],
            ].map(([label, target, c], i) => (
              <g key={i}>
                <Txt x={60} y={56 + i * 28} s={7}>
                  {label as string}
                </Txt>
                <R x={92} y={48 + i * 28} w={lb(target as number, i) * 1.6} h={12} c={c as string} />
              </g>
            ))}
            {t >= c9.combined ? <Plate cx={290} y={44} text="#1" s={10} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c9.quit} s="click-8bit" />
      <Sfx at={c9.cars} s="click-8bit" r={1.1} />
      <Sfx at={c9.circle} s="whoosh-fast.wav" v={0.3} />
      <Sfx at={c9.rich} s="error-buzz" v={0.4} />
      <Sfx at={c9.walk} s="click-8bit" v={0.3} />
      <Sfx at={c9.cash} s="coin-collect" />
      <Sfx at={c9.month} s="click-8bit" />
      <Ticks t0={c9.outsold} t1={c9.combined} n={10} />
      <Sfx at={c9.combined} s="confirmation-001" v={0.6} />
    </>
  );
};

// ═════════════════════════ 10 · Everywhere ═════════════════════════
const c10 = {
  start: at('But the numbers show'),
  more: at('more than you want'),
  third: at('a third'),
  bill: at('four hundred dollar bill'),
  cover: at("couldn't cover"),
  everywhere: at('everywhere'),
  waiter: at('waiter'),
  payday: at('two days'),
  nurse: at('nurse'),
  fifty: at('fifty-one'),
};

export const Everywhere: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const dim = t >= c10.more ? Math.min(0.5, Math.floor((t - c10.more) * 10) * 0.08) : 0;
  const vb: [number, number, number, number] = t >= c10.nurse ? [80, 64, 160, 90] : t >= c10.waiter ? [60, 40, 160, 90] : [0, 0, 320, 180];
  return (
    <>
      <Stage vb={vb}>
        {t < c10.third ? (
          <>
            <StreetSet t={t} />
            <Sprite x={160} y={168} look={LOOKS.you} eye={t >= c10.more ? 'open' : 'wide'} mouth={t >= c10.more ? 'frown' : 'smile'} />
            <R x={0} y={0} w={320} h={180} c={P.night} o={dim} />
          </>
        ) : t < c10.everywhere ? (
          <>
            <UIBack t={t} />
            {[110, 160, 210].map((x, i) => (
              <g key={x}>
                {i === 1 ? <R x={x - 12} y={76} w={24} h={78} c={P.red} o={step % 4 < 2 ? 0.9 : 0.6} /> : null}
                <Sprite x={x} y={150} look={[LOOKS.stranger1, LOOKS.stranger3, LOOKS.stranger4][i]} eye="open" mouth={i === 1 && t >= c10.cover ? 'frown' : 'flat'} />
              </g>
            ))}
            <Plate cx={160} y={20} text="1 IN 3" s={10} />
            {t >= c10.bill ? (
              <g transform={`translate(${t >= c10.cover && step % 2 ? 1 : 0} 0)`}>
                <R x={130} y={rise(t, c10.bill, 30, 56, 0.4)} w={60} h={24} c={P.greenDark} />
                <R x={132} y={rise(t, c10.bill, 30, 56, 0.4) + 2} w={56} h={20} c={P.green} />
                <Txt x={160} y={rise(t, c10.bill, 30, 56, 0.4) + 16} s={8} a="middle" c={P.white}>
                  $400
                </Txt>
              </g>
            ) : null}
          </>
        ) : t < c10.waiter ? (
          <>
            <StreetSet t={t} night />
            {[20, 60, 100, 140, 180, 220, 260, 300].map((x, i) => (
              <g key={x}>
                <Sprite x={x} y={170} look={[LOOKS.stranger1, LOOKS.stranger2, LOOKS.stranger3, LOOKS.stranger4][i % 4]} eye="open" flip={i % 2 === 1} />
                {t >= c10.everywhere + i * 0.12 ? <ItemBox cx={x} y={i % 2 ? 108 : 124} text={['$38', '$7', '$120', '$2', '$64', '$11', '$90', '$5'][i]} /> : null}
              </g>
            ))}
          </>
        ) : t < c10.nurse ? (
          <>
            <RestaurantSet t={t} />
            <Sprite x={140} y={130} look={LOOKS.waiter} eye="sleepy" mouth="flat" arm="out" />
            <R x={146} y={110} w={14} h={2} c={P.metal} />
            <ItemBox cx={140} y={70 + bob(t)} text="$112" />
            {t >= c10.payday ? (
              <g>
                <R x={180} y={58} w={34} h={34} c={P.white} />
                <R x={180} y={58} w={34} h={9} c={P.red} />
                <Txt x={197} y={84} s={8} a="middle" c={P.outline}>
                  2
                </Txt>
                <Plate cx={197} y={98} text="DAYS" s={6} />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <StreetSet t={t} night />
            <Sprite x={160} y={150} look={LOOKS.nurse} eye="sleepy" mouth="flat" />
            <ItemBox cx={160} y={rise(t, c10.nurse, 110, 92, 0.3) + bob(t)} text={t >= c10.fifty ? '$51' : '???'} />
          </>
        )}
      </Stage>
      <Sfx at={c10.more} s="phaser-down-1" v={0.35} />
      <Sfx at={c10.third} s="click-8bit" />
      <Sfx at={c10.bill} s="card-place-1" v={0.6} />
      <Sfx at={c10.cover} s="error-buzz" v={0.35} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c10.everywhere + i * 0.3} s="click-8bit" v={0.3} r={1 + i * 0.1} />
      ))}
      <Sfx at={c10.waiter} s="click-8bit" />
      <Sfx at={c10.payday} s="book-flip-3" />
      <Sfx at={c10.nurse} s="click-8bit" />
      <Sfx at={c10.fifty} s="pep-sound-3" v={0.4} />
    </>
  );
};

// ═════════════════════════ 11 · Theo's secret ═════════════════════════
const c11 = {
  start: at('Then it gets personal'),
  beach: at('beach'),
  sneakers: at('sneakers'),
  car: at('A car you know'),
  afford: at('afford'),
  night: at('One night'),
  ask: at('finally ask'),
  quiet: at('He goes quiet'),
  loans: at('Student loans'),
  cards: at('maxed-out'),
  hiding: at('hiding'),
  including: at('Including you'),
  know: at('How did you even know'),
  cant: at("You can't tell him"),
  mail: at('mail'),
  stops: at('He stops'),
  texts: at('texts'),
};

const PhoneFrame: React.FC<{children: React.ReactNode}> = ({children}) => (
  <g>
    <R x={108} y={8} w={104} h={166} c={P.outline} />
    <R x={112} y={16} w={96} h={150} c="#EDE6F2" />
    <R x={150} y={11} w={20} h={2} c={P.metalDark} />
    {children}
  </g>
);

export const TheoSecret: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const debts = [
    [c11.loans, 'LOANS'],
    [c11.cards, 'CARD'],
    [c11.cards + 0.5, 'CARD'],
  ] as const;
  return (
    <>
      <Stage>
        {t < c11.night ? (
          <>
            <UIBack t={t} />
            <PhoneFrame>
              <Txt x={118} y={28} s={6} c={P.outline}>
                @THEO
              </Txt>
              {t < c11.beach ? <R x={150 + ((step % 6) - 3) * 4} y={88} w={4} h={4} c={P.greyDark} /> : null}
              {t < c11.beach ? <R x={150 + ((step % 6) - 3) * 4 + 6} y={88} w={4} h={4} c={P.grey} /> : null}
              {t >= c11.beach ? (
                <g>
                  <R x={116} y={34} w={88} h={36} c={P.sky} />
                  <R x={116} y={60} w={88} h={10} c={P.trim} />
                  <R x={186} y={38} w={10} h={10} c={P.gold} />
                </g>
              ) : null}
              {t >= c11.sneakers ? (
                <g>
                  <R x={116} y={74} w={88} h={36} c={P.white} />
                  <R x={134} y={92} w={40} h={10} c={P.red} />
                  <R x={156} y={86} w={18} h={8} c={P.red} />
                  <R x={134} y={100} w={44} h={3} c={P.outline} />
                </g>
              ) : null}
              {t >= c11.car ? (
                <g>
                  <R x={116} y={114} w={88} h={46} c="#BFE0E0" />
                  <g transform="translate(126 124) scale(1)">
                    <Car x={0} y={0} c={P.gold} />
                  </g>
                </g>
              ) : null}
            </PhoneFrame>
            {t >= c11.afford ? <ItemBox cx={160} y={rise(t, c11.afford, 100, 74, 0.3)} text="-$38,000" neg /> : null}
          </>
        ) : t < c11.stops ? (
          <>
            <StoopSet t={t} />
            <Sprite x={136} y={148} look={LOOKS.you} eye="open" mouth={t >= c11.cant ? 'flat' : 'flat'} />
            <Sprite
              x={164}
              y={148 + (t >= c11.quiet ? 1 : 0)}
              flip={!(t >= c11.including && t < c11.know)}
              look={LOOKS.theo}
              eye={t >= c11.quiet && t < c11.know ? 'sleepy' : 'open'}
              mouth={t >= c11.know && t < c11.cant ? 'open' : 'frown'}
            />
            {t >= c11.ask && t < c11.quiet ? <Emote x={140} y={100} ch="?" /> : null}
            {t >= c11.quiet && t < c11.loans ? <Emote x={166} y={100} ch="..." /> : null}
            {t >= c11.loans && t < c11.know ? (
              <g>
                <ItemBox cx={164} y={60 + bob(t)} text="-$38,000" neg shake={step % 2} />
                {debts.map(([a, label], i) => (t >= a ? <Plate key={i} cx={220} y={rise(t, a, 40, 64 + i * 18, 0.3)} text={label} s={6} rim={P.red} /> : null))}
              </g>
            ) : null}
            {t >= c11.know && t < c11.cant ? <Speech cx={164} y={84} text="HOW DID YOU KNOW?" tx={168} /> : null}
            {t >= c11.cant && t < c11.mail ? <Emote x={140} y={100} ch="..." /> : null}
            {t >= c11.mail ? (
              <g>
                <R x={178} y={60} w={70} h={44} c={P.outline} />
                <R x={180} y={62} w={66} h={40} c={P.white} />
                <R x={176} y={108} w={4} h={4} c={P.white} />
                <R x={172} y={116} w={3} h={3} c={P.white} />
                <R x={214} y={74} w={16} h={14} c={P.metal} />
                <R x={220} y={88} w={2} h={10} c={P.metalDark} />
                <Sprite x={200} y={100} look={LOOKS.you} eye="open" arm="out" />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <PhoneFrame>
              <Txt x={118} y={28} s={6} c={P.outline}>
                THEO
              </Txt>
              {['HEY?', 'THEO?', 'YOU OK?'].map((m, i) =>
                t >= c11.stops + i * 0.45 ? (
                  <g key={m}>
                    <R x={140} y={40 + i * 24} w={64} h={16} c={P.green} />
                    <Txt x={146} y={52 + i * 24} s={6}>
                      {m}
                    </Txt>
                  </g>
                ) : null,
              )}
            </PhoneFrame>
            {t >= c11.texts ? <Plate cx={160} y={130} text="UNREAD" s={8} rim={P.red} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c11.start} s="click-8bit" />
      <Sfx at={c11.beach} s="pep-sound-3" v={0.35} />
      <Sfx at={c11.sneakers} s="pep-sound-3" v={0.35} r={1.1} />
      <Sfx at={c11.car} s="pep-sound-3" v={0.35} r={1.2} />
      <Sfx at={c11.afford} s="error-buzz" v={0.4} />
      <Sfx at={c11.night} s="click-8bit" />
      <Sfx at={c11.ask} s="pep-sound-3" v={0.4} />
      {debts.map(([a], i) => (
        <Sfx key={i} at={a} s="card-place-1" v={0.6} r={1 + i * 0.08} />
      ))}
      <Sfx at={c11.including} s="minimize-006" v={0.4} />
      <Sfx at={c11.know} s="pep-sound-3" />
      <Sfx at={c11.cant} s="click-8bit" v={0.3} />
      <Sfx at={c11.mail} s="metal-latch" v={0.5} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c11.stops + i * 0.45} s="notification-pop" v={0.4} r={1 - i * 0.08} />
      ))}
    </>
  );
};

// ═════════════════════════ 12 · The date ═════════════════════════
const c12 = {
  date: at('You go on a date'),
  funny: at('funny'),
  staring: at('staring'),
  head: at('above her head'),
  face: at('face'),
};

export const DateScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c12.staring ? [80, 50, 160, 90] : [0, 0, 320, 180]}>
        <RestaurantSet t={t} />
        <Sprite x={128} y={140} look={LOOKS.you} eye={t >= c12.staring ? 'wide' : 'open'} mouth="smile" />
        <Sprite x={192} y={140 + (t >= c12.funny && t < c12.staring ? -(step % 2) : 0)} flip look={LOOKS.date} eye={t >= c12.funny && t < c12.staring ? 'closed' : 'open'} mouth={t >= c12.funny ? 'open' : 'smile'} />
        {t >= c12.funny && t < c12.staring ? <Note x={180 + (step % 3)} y={92 - (step % 6)} /> : null}
        {t >= c12.staring ? <ItemBox cx={192} y={74 + (step % 4 < 2 ? 0 : -1)} text="$9,350" /> : null}
        {t >= c12.face ? <R x={185} y={106} w={14} h={14} c={P.outline} o={0.55} /> : null}
      </Stage>
      <Sfx at={c12.date} s="click-8bit" />
      <Sfx at={c12.funny} s="pep-sound-2" v={0.4} />
      <Sfx at={c12.head} s="hover-tick" />
      <Sfx at={c12.face} s="minimize-006" v={0.4} />
    </>
  );
};
