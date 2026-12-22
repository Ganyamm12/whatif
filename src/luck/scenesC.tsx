import React from 'react';
import {bob, Emote, Heart, hop, ItemBox, LOOKS, P, Plate, R, rise, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Txt, UIBack, useT} from '../video/engine';
import {StreetSet} from '../video/sets';
import {at, endOf, Bed, BedroomSet, Bus, BusInterior, BUSMAN, ClockBox, CoinSpin, DEV, GIRL, KitchenSet, Paper, Rain, Stream} from './kit';
import {Bill} from './scenesA';

// ═════════════════════════ 13 · The flip ═════════════════════════
const c13 = {
  e58: at('Eleven fifty-eight'),
  balance: at('balance the coin'),
  cast: at("Dev's cast"),
  bank: at('The man at the bank'),
  dark: at('A whole city in the dark'),
  dont: at("you don't want to win"),
  wantTails: at('You want tails'),
  flip: at('You flip'),
  spins: at('It spins'),
  bounces: at('bounces off'),
  tails: at('Tails.', 356),
  lights: at('lights come back'),
  leave: at('You feel the luck leave'),
  midnight: at('Midnight comes'),
  nothing: at('Nothing doubles'),
};

export const FlipScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const lit = t < c13.lights ? 0 : Math.min(1, Math.floor((t - c13.lights) / 0.4) / 7 + 1 / 7);
  // coin flight: up during "flip/spins", down + bounce during "bounces"
  const coinY = t < c13.flip ? 130 : t < c13.spins ? 130 - Math.floor((t - c13.flip) * 120) : t < c13.bounces ? 60 : t < c13.tails ? 116 - (step % 4 < 2 ? 8 : 0) : 120;
  return (
    <>
      <Stage vb={t >= c13.balance && t < c13.cast ? [170, 100, 80, 45] : t >= c13.tails && t < c13.lights ? [180, 88, 80, 45] : [0, 0, 320, 180]}>
        {t < c13.cast || t >= c13.dont ? (
          <>
            <KitchenSet dark={t < c13.lights} lit={lit} />
            <ClockBox cx={220} y={20} text={t >= c13.midnight ? '12:00' : '11:58'} s={8} />
            <Sprite x={200} y={156} look={LOOKS.you} eye={t >= c13.lights ? 'open' : 'wide'} mouth={t >= c13.lights ? 'smile' : 'flat'} arm={t < c13.flip ? 'out' : 'up'} />
            {t >= c13.dont && t < c13.flip ? (
              <g transform={`translate(${step % 6 < 3 ? 190 : 189} ${t >= c13.wantTails ? 84 : 86}) scale(${step % 6 < 3 ? 3 : 4})`}>
                <Heart x={0} y={0} c={t >= c13.wantTails ? P.gold : P.white} />
              </g>
            ) : null}
            {t >= c13.wantTails && t < c13.flip ? <Plate cx={260} y={96} text="TAILS" s={8} /> : null}
            {t < c13.flip ? <CoinSpin cx={212} cy={132} t={t} spinning={false} r={4} /> : null}
            {t >= c13.flip && t < c13.tails ? <CoinSpin cx={214} cy={coinY} t={t} spinning r={5} /> : null}
            {t >= c13.tails && t < c13.lights ? (
              <>
                <CoinSpin cx={220} cy={114} t={t} spinning={false} face="T" r={9} />
                <Plate cx={220} y={92} text="TAILS" s={6} rim={P.green} />
              </>
            ) : null}
            {t >= c13.leave
              ? Array.from({length: 10}).map((_, i) => {
                  const p = ((t - c13.leave) * 0.8 + i / 10) % 1;
                  return <R key={i} x={190 + ((i * 7) % 22)} y={130 - p * 110} w={2} h={2} c={i % 2 ? P.gold : P.white} o={1 - p} />;
                })
              : null}
          </>
        ) : t < c13.bank ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c="#CFE6D8" />
            <Bed x={110} y={118} who={DEV} eyes="closed" />
            <R x={150} y={124} w={10} h={6} c={P.white} />
            <R x={0} y={0} w={320} h={180} c={P.white} o={step % 2 ? 0.3 : 0.1} />
          </>
        ) : t < c13.dark ? (
          <>
            <R x={-20} y={-20} w={360} h={220} c="#D9CDB4" />
            <Sprite x={160} y={150} look={BUSMAN} eye="sleepy" mouth="frown" />
            <ItemBox cx={160} y={96} text="-$212" neg />
            <R x={0} y={0} w={320} h={180} c={P.white} o={step % 2 ? 0.3 : 0.1} />
          </>
        ) : (
          <>
            <StreetSet t={t} night />
            <R x={-20} y={0} w={360} h={140} c={P.night} o={0.85} />
            <R x={0} y={0} w={320} h={180} c={P.white} o={step % 2 ? 0.2 : 0.05} />
          </>
        )}
      </Stage>
      <Sfx at={c13.e58} s="hover-tick" />
      <Sfx at={c13.cast} s="glitch-004" v={0.5} />
      <Sfx at={c13.bank} s="glitch-004" v={0.5} r={0.9} />
      <Sfx at={c13.dark} s="glitch-004" v={0.5} r={0.8} />
      <Sfx at={c13.dont} s="pep-sound-2" v={0.4} />
      <Sfx at={c13.wantTails} s="high-up" v={0.3} />
      <Sfx at={c13.flip} s="jump-8bit" />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c13.spins + i * 0.12} s="click-8bit" v={0.25} r={1.2 + i * 0.05} />
      ))}
      <Sfx at={c13.bounces} s="impact-wood-light-002" v={0.5} />
      <Sfx at={c13.bounces + 0.35} s="impact-wood-light-002" v={0.4} r={1.15} />
      <Sfx at={c13.tails} s="confirmation-002" v={0.5} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c13.lights + i * 0.4} s="switch-on" v={0.4} r={1 + i * 0.05} />
      ))}
      <Sfx at={c13.midnight} s="hover-tick" v={0.25} />
    </>
  );
};

// ═════════════════════════ 14 · Forty million, given away ═════════════════════════
const c14 = {
  next: at('The next week'),
  man: at('The man from the bus opens'),
  floor: at('kitchen floor'),
  girl: at('A girl gets'),
  tickets: at('concert tickets for life'),
  bill: at("Dev's hospital bill"),
  paid: at('paid in full'),
  news: at('The news calls it a random'),
  nobody: at('Nobody knows where'),
  exceptDev: at('Except Dev'),
};

export const GivingScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage vb={t >= c14.exceptDev ? [80, 90, 160, 90] : [0, 0, 320, 180]}>
        {t < c14.man ? (
          <>
            <StreetSet t={t} />
            {Array.from({length: 7}).map((_, i) => {
              const p = ((t - c14.next) * 0.5 + i / 7) % 1;
              return (
                <g key={i}>
                  <R x={-10 + p * 340} y={30 + ((i * 37) % 80) - Math.sin(p * Math.PI) * 14} w={12} h={8} c={P.white} />
                  <R x={-10 + p * 340} y={30 + ((i * 37) % 80) - Math.sin(p * Math.PI) * 14} w={12} h={2} c={P.red} />
                </g>
              );
            })}
            <Plate cx={160} y={140} text="1 WEEK LATER" s={7} />
          </>
        ) : t < c14.girl ? (
          <>
            <KitchenSet lit={1} />
            <Sprite x={180} y={t >= c14.floor ? 160 : 156} look={BUSMAN} eye="wide" mouth="open" arm="out" squash={t >= c14.floor ? 4 : 0} />
            <R x={190} y={t >= c14.floor ? 138 : 134} w={12} h={8} c={P.white} />
            {t >= c14.floor ? <ItemBox cx={180} y={96} text="+$$$" /> : null}
            {t >= c14.floor ? <Sparkles cx={180} cy={104} t={t} r={28} /> : null}
          </>
        ) : t < c14.bill ? (
          <>
            <StreetSet t={t} />
            <Sprite x={160} y={168 + hop(t, c14.tickets, 4)} look={GIRL} eye="wide" mouth="smile" arm="up" />
            <R x={164} y={126 + hop(t, c14.tickets, 4)} w={14} h={7} c={P.gold} />
            {t >= c14.tickets ? <Plate cx={160} y={100} text="FOR LIFE" s={7} /> : null}
            <Sparkles cx={160} cy={128} t={t} r={24} />
          </>
        ) : t < c14.news ? (
          <>
            <UIBack t={t} />
            <Paper x={110} y={30} w={100} h={120}>
              <Txt x={160} y={48} s={6} a="middle" c={P.outline}>
                HOSPITAL
              </Txt>
              {[0, 1, 2, 3].map((i) => (
                <R key={i} x={120} y={60 + i * 12} w={80 - i * 8} h={3} c={P.grey} />
              ))}
              {t >= c14.paid ? (
                <g>
                  <R x={124} y={110} w={72} h={22} c={P.green} />
                  <R x={126} y={112} w={68} h={18} c={P.white} />
                  <Txt x={160} y={125} s={8} a="middle" c={P.green}>
                    PAID
                  </Txt>
                </g>
              ) : null}
            </Paper>
          </>
        ) : t < c14.nobody ? (
          <>
            <UIBack t={t} />
            <R x={90} y={30} w={140} h={100} c={P.outline} />
            <R x={94} y={34} w={132} h={84} c={P.sky} />
            <R x={140} y={60} w={10} h={12} c={P.red} />
            <R x={146} y={72} w={2} h={20} c={P.white} />
            <Plate cx={160} y={140} text="KINDNESS" s={8} rim={P.green} />
            {step % 4 < 2 ? <R x={98} y={38} w={8} h={8} c={P.red} /> : null}
          </>
        ) : t < c14.exceptDev ? (
          <>
            <StreetSet t={t} />
            <Sprite x={60 + Math.floor((t - c14.nobody) * 30)} y={168 - (step % 2)} look={LOOKS.you} eye="sleepy" mouth="smile" />
            <Emote x={66 + Math.floor((t - c14.nobody) * 30)} y={124} ch="..." />
          </>
        ) : (
          <>
            <StreetSet t={t} />
            <Sprite x={160} y={168 + bob(t)} flip look={DEV} eye={step % 10 < 2 ? 'closed' : 'open'} mouth="smile" arm="out" />
            <R x={150} y={152} w={8} h={5} c={P.white} />
            <Sparkles cx={160} cy={140} t={t} r={22} />
          </>
        )}
      </Stage>
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={c14.next + i * 0.5} s="card-slide-2" v={0.4} r={1 + i * 0.1} />
      ))}
      <Sfx at={c14.man} s="click-8bit" />
      <Sfx at={c14.floor} s="coin-collect" v={0.45} />
      <Sfx at={c14.tickets} s="confirmation-001" v={0.45} />
      <Sfx at={c14.paid} s="metal-latch" />
      <Sfx at={c14.news} s="notification-pop" />
      <Sfx at={c14.nobody} s="click-8bit" />
      <Sfx at={c14.exceptDev} s="pep-sound-2" v={0.4} />
    </>
  );
};

// ═════════════════════════ 15 · The bus again ═════════════════════════
const c15 = {
  month: at('A month later'),
  miss: at('You miss it, of course'),
  wait: at('You wait twenty minutes'),
  comes: at('When it finally comes'),
  twenty: at('twenty dollar bill on it'),
  odds: at('What are the odds', 400),
  fifty: at('About fifty-fifty'),
  finally: at('Finally.', 410),
  luckiest: at('Thirty days of winning'),
  lose: at('ever did was lose'),
};

export const BusAgainScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const running = t < c15.miss;
  return (
    <>
      <Stage vb={t >= c15.odds && t < c15.luckiest ? [70, 50, 160, 90] : t >= c15.lose ? [20, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c15.comes ? (
          <>
            <StreetSet t={t} />
            {t < c15.wait ? <Bus x={t < c15.miss ? 200 : 200 + Math.floor((t - c15.miss) * 120)} y={100} /> : null}
            {t >= c15.wait ? <Rain t={t} /> : null}
            <Sprite x={running ? 60 + Math.floor((t - c15.month) * 30) : 150} y={168 - (running ? step % 2 : 0)} look={LOOKS.you} eye="open" mouth={running ? 'open' : 'frown'} />
            <Sprite x={running ? 40 + Math.floor((t - c15.month) * 30) : 130} y={168 - (running ? (step + 1) % 2 : 0)} look={DEV} eye="open" mouth={running ? 'open' : 'frown'} arm="down" />
            {t < c15.miss ? <Plate cx={160} y={20} text="1 MONTH LATER" s={7} /> : null}
            {t >= c15.wait ? <Plate cx={250} y={30} text={`${Math.min(20, 1 + Math.floor((t - c15.wait) * 12))} MIN`} s={8} /> : null}
          </>
        ) : t < c15.luckiest ? (
          <>
            <BusInterior t={t} moving />
            <Sprite x={110} y={132} look={DEV} eye={t >= c15.twenty ? 'wide' : 'open'} mouth={t >= c15.twenty ? 'open' : 'flat'} arm={t >= c15.twenty ? 'out' : 'down'} />
            <Sprite x={180} y={132} flip look={LOOKS.you} eye="open" mouth={t >= c15.fifty ? 'smile' : 'flat'} />
            {t >= c15.twenty ? <Bill x={116} y={112} /> : null}
            <Stream x1={240} y1={60} x2={118} y2={110} t={t} from={c15.twenty - 0.6} to={c15.odds} n={5} />
            {t >= c15.odds && t < c15.fifty ? <Speech cx={120} y={82} text="WHAT ARE THE ODDS?" tx={112} s={5} /> : null}
            {t >= c15.fifty && t < c15.finally ? <Speech cx={176} y={82} text="ABOUT 50/50." tx={178} s={5} /> : null}
            {t >= c15.finally ? (
              <>
                <Speech cx={176} y={82} text="FINALLY." tx={178} s={6} />
                <Sparkles cx={146} cy={110} t={t} r={44} />
              </>
            ) : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <R x={90} y={120} w={140} h={6} c={P.wainscot} />
            <Sprite x={100} y={140} look={LOOKS.you} eye={step % 6 < 3 ? 'closed' : 'open'} mouth="open" />
            <Sprite x={220} y={140} flip look={DEV} eye="open" mouth="smile" arm="up" />
            {[0, 1, 2].map((i) => (
              <R key={i} x={140 + i * 14} y={108} w={10} h={14} c={P.white} />
            ))}
            <Plate cx={220} y={62} text="DEV WINS" s={6} />
            <Emote x={104} y={86} ch="HA" />
          </>
        )}
      </Stage>
      <Sfx at={c15.month} s="click-8bit" />
      <Sfx at={c15.miss} s="phaser-down-2" v={0.4} />
      <Sfx at={c15.wait} s="hover-tick" />
      <Sfx at={c15.comes} s="click-8bit" />
      <Sfx at={c15.twenty} s="coin-collect" />
      <Sfx at={c15.odds} s="pep-sound-3" />
      <Sfx at={c15.fifty} s="click-8bit" />
      <Sfx at={c15.finally} s="confirmation-001" v={0.5} />
      <Sfx at={c15.luckiest} s="card-place-1" v={0.4} />
      <Sfx at={c15.lose} s="click-8bit" />
    </>
  );
};

// ═════════════════════════ 16 · Day one ═════════════════════════
const c16 = {night: at('That night, at exactly midnight'), buzz: at('your phone buzzes'), message: at('A message from'), dayOne: at('Day one')};

export const DayOneScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const buzzing = t >= c16.buzz && t < c16.message;
  return (
    <>
      <Stage>
        {t < c16.message ? (
          <>
            <BedroomSet t={t} />
            <ClockBox cx={160} y={20} text="12:00" s={8} />
            <Bed x={60} y={118} who={LOOKS.you} eyes={t >= c16.buzz ? 'wide' : 'closed'} />
            <R x={158} y={124} w={20} h={20} c={P.wainscot} />
            <R x={162 + (buzzing && step % 2 ? 1 : 0)} y={116} w={10} h={8} c={P.outline} />
            <R x={163 + (buzzing && step % 2 ? 1 : 0)} y={117} w={8} h={6} c={t >= c16.buzz ? P.sky : '#3A4660'} />
          </>
        ) : (
          <>
            <UIBack t={t} c="#1E1636" />
            <R x={108} y={8} w={104} h={166} c={P.outline} />
            <R x={112} y={16} w={96} h={150} c="#2A2238" />
            <Txt x={118} y={28} s={6} c={P.grey}>
              UNKNOWN
            </Txt>
            {t >= c16.dayOne ? (
              <g>
                <R x={118} y={60} w={80} h={20} c={P.white} />
                <Txt x={124} y={73} s={7} c={P.outline}>
                  DAY ONE.
                </Txt>
              </g>
            ) : (
              <R x={124 + (step % 3) * 6} y={68} w={4} h={4} c={P.grey} />
            )}
          </>
        )}
      </Stage>
      <Sfx at={c16.night} s="hover-tick" />
      <Sfx at={c16.buzz} s="notification-pop" />
      <Sfx at={c16.buzz + 0.5} s="notification-pop" />
      <Sfx at={c16.dayOne} s="glitch-004" v={0.5} />
    </>
  );
};

// ═════════════════════════ 17 · Outro ═════════════════════════
const c17 = {
  so: at('So, would you want luck'),
  never: at('luck that never stops'),
  lose: at('lose sometimes'),
  comments: at('Tell me in the comments', 430),
  subscribe: at('subscribe'),
  end: endOf('What If stories.'),
};

export const OutroScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const choice = t >= c17.lose ? 1 : 0;
  const pressed = t >= c17.subscribe && t < c17.subscribe + 0.3;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={rise(t, c17.so, -20, 14, 0.3)} text="WOULD YOU WANT IT?" s={7} />
        <Sprite x={160} y={74 + bob(t)} look={LOOKS.you} eye="open" mouth="smile" />
        <Emote x={168} y={32} ch="?" />
        <R x={60} y={78} w={200} h={40} c={P.gold} />
        <R x={62} y={80} w={196} h={36} c={P.outline} />
        {t >= c17.never ? (
          <>
            {step % 4 < 3 ? (
              <g>
                <R x={80} y={89 + choice * 14} w={2} h={7} c={P.gold} />
                <R x={82} y={90 + choice * 14} w={2} h={5} c={P.gold} />
                <R x={84} y={91 + choice * 14} w={2} h={3} c={P.gold} />
                <R x={86} y={92 + choice * 14} w={1} h={1} c={P.gold} />
              </g>
            ) : null}
            <Txt x={92} y={96} s={7}>
              NEVER STOP
            </Txt>
            <Txt x={92} y={110} s={7}>
              LOSE SOMETIMES
            </Txt>
          </>
        ) : null}
        {t >= c17.comments ? (
          <g transform={`translate(0 ${hop(t, c17.comments, 3)})`}>
            <R x={60} y={124} w={30} h={20} c={P.outline} />
            <R x={62} y={126} w={26} h={16} c={P.white} />
            {[66, 73, 80].map((x) => (
              <R key={x} x={x} y={133} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
        {t >= c17.subscribe ? (
          <g transform={`translate(0 ${pressed ? 2 : 0})`}>
            <R x={156} y={124} w={104} h={22} c={P.redDark} />
            <R x={156} y={124} w={104} h={pressed ? 22 : 20} c={P.red} />
            <Txt x={208} y={138} s={7} a="middle">
              SUBSCRIBE
            </Txt>
          </g>
        ) : null}
        {t >= c17.subscribe + 0.4 ? <Sparkles cx={208} cy={134} t={t} r={60} /> : null}
      </Stage>
      <Sfx at={c17.so} s="confirmation-002" v={0.4} />
      <Sfx at={c17.never} s="click-8bit" />
      <Sfx at={c17.lose} s="click-8bit" r={1.1} />
      <Sfx at={c17.comments} s="click-8bit" />
      <Sfx at={c17.subscribe} s="confirmation-001" v={0.42} />
    </>
  );
};
