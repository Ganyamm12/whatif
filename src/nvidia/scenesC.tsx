import React from 'react';
import {bob, count, Emote, hop, LOOKS, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {BoardroomSet} from '../video/sets';
import {ClockBox, Paper} from '../luck/kit';
import {at, CeoOffice, Chip, Desk, DinerBooth, DinerOutside, Menu, OfficeFloor, Phone, StockBox, Sticky, TVFrame} from './kit';
import {AppleLogo, Huang, Jobs, MARCUS, NEWCEO, RECRUITER} from './people';
import {Glitch} from './scenesA';

const TEAM = [LOOKS.man, LOOKS.woman, LOOKS.stranger1, LOOKS.painter, LOOKS.couple1, LOOKS.read];

// ═════════════════════ 9 · Quick question ═════════════════════
const c9 = {quick: at('Quick question'), stay: at('would you stay or go'), comments: at('Tell me in the comments')};

export const QuestionScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={16} text="QUICK QUESTION" s={8} />
        <Sprite x={160} y={86 + bob(t)} look={LOOKS.you} eye="open" mouth="flat" />
        <Emote x={166} y={40} ch="?" />
        {t >= c9.stay ? <Menu cy={98} a="STAY" b="GO" choice={step % 12 < 6 ? 0 : 1} t={t} /> : null}
        {t >= c9.comments ? (
          <g transform={`translate(0 ${hop(t, c9.comments, 3)})`}>
            <R x={70} y={146} w={30} h={20} c={P.outline} />
            <R x={72} y={148} w={26} h={16} c={P.white} />
            {[76, 83, 90].map((x) => (
              <R key={x} x={x} y={155} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c9.quick} s="confirmation-002" v={0.4} />
      <Sfx at={c9.stay} s="click-8bit" />
      <Sfx at={c9.comments} s="click-8bit" />
    </>
  );
};

// ═════════════════════ 10 · Wednesday ═════════════════════
const c10 = {
  wed: at('Wednesday'),
  half: at('Half your team has'),
  nobody: at('Nobody talks about it'),
  debug: at('debugging Kestrel'),
  changed: at('like nothing has changed'),
  never: at('It was never about being scared'),
  phone: at('checks their phone'),
  marcus: at('Marcus is the only one'),
  ask: at('You ask him why'),
  points: at('He points at the sticky note'),
  get: at('You finally get it'),
  small: at('small teams can save'),
  already: at('Because one already did'),
};

export const WednesdayScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage
        vb={
          t >= c10.points && t < c10.get
            ? [180, 60, 160, 90]
            : t >= c10.nobody && t < c10.phone
              ? [40, 70, 160, 90]
              : t >= c10.debug && t < c10.ask
                ? [220, 100, 80, 45]
                : t >= c10.changed && t < c10.debug
                  ? [180, 70, 160, 90]
                : t >= c10.never && t < c10.small
                  ? [70, 105, 80, 45]
                  : [0, 0, 320, 180]
        }
      >
        {t < c10.half ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={50} text="WED" s={14} />
            <Plate cx={160} y={100} text="2 DAYS LEFT" s={8} rim={P.red} />
          </>
        ) : t < c10.marcus ? (
          <>
            <OfficeFloor t={t} />
            {TEAM.map((look, i) => (
              <g key={i}>
                <Sprite x={40 + i * 48} y={150} flip={i >= 3} look={look} eye="sleepy" mouth="flat" arm={t >= c10.phone ? 'phone' : 'down'} />
                {i % 2 === 0 ? (
                  <g>
                    <R x={30 + i * 48} y={96} w={20} h={10} c={P.red} />
                    <Txt x={40 + i * 48} y={104} s={6} a="middle">
                      C
                    </Txt>
                  </g>
                ) : null}
                {t >= c10.phone && (step + i) % 3 === 0 ? <R x={44 + i * 48 + (i >= 3 ? -8 : 0)} y={118} w={3} h={3} c={P.sky} /> : null}
              </g>
            ))}
          </>
        ) : t < c10.small ? (
          <>
            <OfficeFloor t={t} night lights={1} />
            <Desk x={220} y={150} note lamp screen={P.green} />
            <Sprite x={270} y={150} flip look={MARCUS} eye="open" mouth="flat" arm={t >= c10.points ? 'up' : 'out'} />
            {t < c10.points ? [0, 1, 2].map((i) => <R key={i} x={238} y={117 + i * 3} w={4 + ((step + i * 3) % 9)} h={1} c={P.outline} />) : null}
            <Plate cx={70} y={20} text="11:00 PM" s={8} />
            <Sprite x={110} y={150 + (t >= c10.get ? hop(t, c10.get, 3) : 0)} look={LOOKS.you} eye={t >= c10.get ? 'wide' : 'open'} mouth={t >= c10.get ? 'open' : 'flat'} />
            {t >= c10.ask && t < c10.points ? <Emote x={114} y={104} ch="?" /> : null}
            {t >= c10.points && t < c10.get ? <Sticky cx={250} cy={100} k={1} /> : null}
            {t >= c10.get ? <Emote x={114} y={104} ch="!" /> : null}
            {t >= c10.get ? <Sparkles cx={110} cy={124} t={t} r={22} /> : null}
          </>
        ) : (
          <>
            <UIBack t={t} />
            <R x={14} y={30} w={140} h={110} c={P.gold} />
            <R x={16} y={32} w={136} h={106} c={P.night} />
            <R x={166} y={30} w={140} h={110} c={P.gold} />
            <R x={168} y={32} w={136} h={106} c={P.night} />
            <Plate cx={84} y={14} text="1997" s={8} />
            <Plate cx={236} y={14} text="NOW" s={8} />
            {[0, 1, 2].map((i) => (
              <Sprite key={i} x={44 + i * 40} y={130 + (t >= c10.already ? hop(t, c10.already + i * 0.15, 2) : 0)} look={TEAM[i]} eye="open" mouth="smile" />
            ))}
            {[0, 1, 2].map((i) => (
              <Sprite key={i} x={196 + i * 40} y={130 + (t >= c10.already ? hop(t, c10.already + 0.5 + i * 0.15, 2) : 0)} look={i === 0 ? LOOKS.you : i === 1 ? MARCUS : TEAM[3]} eye="open" mouth="smile" />
            ))}
            <Plate cx={160} y={150} text="SMALL TEAMS" s={8} rim={P.green} />
          </>
        )}
      </Stage>
      <Sfx at={c10.wed} s="click-8bit" />
      <Sfx at={c10.half} s="pep-sound-3" v={0.35} />
      <Sfx at={c10.phone} s="notification-pop" v={0.3} />
      <Sfx at={c10.marcus} s="click-8bit" />
      <Sfx at={c10.changed} s="click-8bit" />
      <Sfx at={c10.debug} s="click-8bit" r={1.1} />
      <Sfx at={c10.points} s="jump-8bit" />
      <Sfx at={c10.get} s="high-up" v={0.3} />
      <Sfx at={c10.small} s="phase-jump-2" v={0.3} />
    </>
  );
};

// ═════════════════════ 11 · Thursday: the meeting ═════════════════════
const c11 = {
  thu: at('Thursday, you do something'),
  meeting: at('You call a meeting'),
  truth: at('You tell everyone the truth'),
  notChip: at('Not about the chip'),
  turning: at("You're turning it down"),
  schedule: at('You show them the Kestrel schedule'),
  finish: at('The finish line'),
  promise: at('you make one promise'),
  ship: at('If you all ship it on time'),
};

export const ThursdayScene: React.FC = () => {
  const t = useT();
  const days = Math.min(26, Math.max(0, Math.floor((t - c11.finish) * 20)));
  return (
    <>
      <Stage vb={(t >= c11.promise && t < c11.ship) || (t >= c11.notChip && t < c11.truth) ? [20, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c11.meeting ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={70} text="THU" s={14} />
          </>
        ) : t < c11.schedule ? (
          <>
            <BoardroomSet t={t} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth={t >= c11.truth ? 'open' : 'flat'} arm={t >= c11.turning ? 'out' : 'down'} />
            {TEAM.slice(0, 4).map((look, i) => (
              <Sprite key={i} x={150 + i * 40 + Math.max(0, 140 - Math.floor((t - c11.meeting) * 90))} y={150} flip look={look} eye={t >= c11.turning ? 'wide' : 'open'} mouth="flat" />
            ))}
            {t >= c11.turning ? (
              <g>
                <g transform={`translate(${-Math.min(10, Math.floor((t - c11.turning) * 14))} 0)`}>
                  <R x={74} y={110} w={10} h={18} c={P.white} />
                </g>
                <g transform={`translate(${Math.min(10, Math.floor((t - c11.turning) * 14))} 0)`}>
                  <R x={84} y={110} w={10} h={18} c={P.white} />
                </g>
                <Plate cx={84} y={80} text="NO." s={10} rim={P.red} />
              </g>
            ) : null}
          </>
        ) : t < c11.promise ? (
          <>
            <BoardroomSet t={t} />
            <R x={60} y={20} w={200} h={100} c={P.outline} />
            <R x={62} y={22} w={196} h={96} c="#2E3A2A" />
            <Chip cx={100} cy={60} progress={0.6} />
            {Array.from({length: 26}).map((_, i) => (
              <R key={i} x={140 + (i % 9) * 12} y={36 + Math.floor(i / 9) * 14} w={10} h={10} c={i < days ? P.green : '#54405A'} />
            ))}
            {t >= c11.finish ? <Plate cx={196} y={92} text="26 DAYS" s={7} /> : null}
            <Sprite x={40} y={160} look={LOOKS.you} eye="open" mouth="smile" arm="up" />
          </>
        ) : (
          <>
            <BoardroomSet t={t} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="wide" mouth="smile" arm="up" />
            {TEAM.slice(0, 4).map((look, i) => (
              <Sprite key={i} x={150 + i * 40} y={150 + (t >= c11.ship ? hop(t, c11.ship + 1 + i * 0.35, 3) : 0) - (t >= c11.ship + 1 + i * 0.35 ? (stepOf(t) + i) % 2 : 0)} flip look={look} eye="wide" mouth="smile" arm={t >= c11.ship + 1 + i * 0.35 ? 'up' : 'down'} />
            ))}
            {t >= c11.ship + 2.4 ? <Sparkles cx={210} cy={120} t={t} r={70} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c11.thu} s="click-8bit" />
      <Sfx at={c11.meeting} s="door-close-4" />
      <Sfx at={c11.notChip} s="click-8bit" />
      <Sfx at={c11.truth} s="click-8bit" r={0.9} />
      <Sfx at={c11.turning} s="card-slide-2" />
      <Sfx at={c11.schedule} s="click-8bit" />
      <Ticks t0={c11.finish} t1={c11.finish + 1.3} n={8} />
      <Sfx at={c11.promise} s="jump-8bit" />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={c11.ship + 1 + i * 0.35} s="jump-8bit" v={0.35} r={1 + i * 0.08} />
      ))}
    </>
  );
};

// ═════════════════════ 12 · Friday 5 PM ═════════════════════
const c12 = {
  fri: at('Friday, five p.m', 370),
  f59: at('Four fifty-nine'),
  buzz: at('Your phone buzzes'),
  last: at('Last chance'),
  dont: at("You don't pick up"),
  five: at("Five o'clock"),
  nobody: at('Nobody on your team has left'),
};

export const FridayScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  return (
    <>
      <Stage>
        {t < c12.buzz ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <ClockBox cx={160} y={60} text={t >= c12.f59 ? '4:59' : step % 10 < 5 ? '4:58' : '4 58'} s={24} />
          </>
        ) : t < c12.five ? (
          <>
            <UIBack t={t} c="#2A1018" />
            <g transform="translate(160 90) scale(3)">
              <Phone t={t} cx={0} cy={0} caller="C" lit={t < c12.dont + 0.4} shake={t < c12.dont} />
            </g>
            {t >= c12.last && t < c12.dont && step % 2 ? <Plate cx={160} y={10} text="LAST CHANCE" s={8} rim={P.red} /> : null}
            {t >= c12.buzz && t < c12.last ? <Plate cx={160} y={10} text="CORVANE" s={8} rim={P.red} /> : null}
          </>
        ) : t < c12.nobody ? (
          <>
            <UIBack t={t} c="#1E3A2A" />
            <ClockBox cx={160} y={60} text="5:00" s={24} />
          </>
        ) : (
          <>
            <OfficeFloor t={t} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <Desk x={10 + i * 78} y={150} />
                <Sprite x={20 + i * 78} y={150} look={i === 0 ? LOOKS.you : i === 1 ? MARCUS : TEAM[i]} eye="open" mouth="smile" arm="out" />
              </g>
            ))}
            <Sparkles cx={160} cy={110} t={t} r={100} />
          </>
        )}
      </Stage>
      <Sfx at={c12.fri} s="hover-tick" />
      <Sfx at={c12.f59} s="hover-tick" r={1.1} />
      <Sfx at={c12.buzz} s="notification-pop" />
      <Sfx at={c12.last} s="error-buzz" v={0.3} />
      <Sfx at={c12.dont} s="switch-off" v={0.45} />
      <Sfx at={c12.five} s="confirmation-002" v={0.45} />
      <Sfx at={c12.nobody} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 13 · Ship day and aftermath ═════════════════════
const c13 = {
  later: at('Twenty-six days later'),
  test: at('passes its final test'),
  ships: at('It ships on time'),
  headlines: at("The headlines don't mention you"),
  praise: at('They praise the new'),
  footing: at('found its footing'),
  climbs: at('The stock climbs back'),
  not31: at('Not thirty-one percent'),
  few: at('More like a few percent'),
  cost: at("That's the real cost"),
  noBonus: at('No signing bonus'),
  house: at('No bigger house'),
  hires: at('Corvane hires someone else'),
  party: at('at the launch party'),
  laptop: at('sticks it to your laptop'),
  turn: at('Your turn'),
};

export const ShipScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const inv = t < c13.noBonus ? 3 : t < c13.house ? 2 : t < c13.hires ? 1 : 0;
  return (
    <>
      <Stage vb={t >= c13.laptop && t < c13.turn ? [20, 70, 160, 90] : t >= c13.praise && t < c13.footing ? [80, 50, 160, 90] : [0, 0, 320, 180]}>
        {t < c13.ships ? (
          <>
            <OfficeFloor t={t} night lights={2} logo={false} />
            <Plate cx={160} y={10} text="2:00 AM" s={8} />
            <Chip cx={160} cy={84} k={2} progress={t < c13.test ? 0.9 : count(t, c13.test, c13.test + 1, 0.9, 1)} glow={t >= c13.test + 1} />
          </>
        ) : t < c13.headlines ? (
          <>
            <UIBack t={t} />
            <R x={110} y={70} w={100} h={70} c="#7E4A34" />
            <R x={114} y={74} w={92} h={62} c="#9B4A32" />
            <Plate cx={160} y={96} text="SHIPPED" s={10} rim={P.green} />
          </>
        ) : t < c13.footing ? (
          <>
            <UIBack t={t} />
            <Paper x={60} y={20} w={200} h={140}>
              <Txt x={160} y={44} s={6} a="middle" c={P.outline}>
                THE DAILY CHIP
              </Txt>
              <R x={70} y={50} w={180} h={2} c={P.outline} />
              <Txt x={160} y={72} s={9} a="middle" c={P.outline}>
                STEADY HANDS
              </Txt>
            </Paper>
            <Sprite x={160} y={140 - (t >= c13.praise && step % 6 < 3 ? 1 : 0)} look={NEWCEO} eye="open" mouth="smile" arm={t >= c13.praise && step % 6 < 3 ? 'up' : 'down'} />
            {t >= c13.praise ? <Sparkles cx={160} cy={118} t={t} r={26} /> : null}
          </>
        ) : t < c13.climbs ? (
          <>
            <OfficeFloor t={t} />
            <Sprite x={160} y={150 + hop(t, c13.footing, 2) - (step % 4 < 2 ? 1 : 0)} look={LOOKS.sales} eye="open" mouth="smile" arm={step % 4 < 2 ? 'up' : 'out'} />
            {step % 6 < 4 ? <Emote x={164} y={102} ch="OK" /> : null}
            <Sparkles cx={160} cy={120} t={t} r={50} />
          </>
        ) : t < c13.cost ? (
          <>
            <UIBack t={t} />
            <g transform="translate(160 60) scale(2)">
              <StockBox cx={0} y={0} text={t >= c13.few ? '+2%/MO' : 'NVDA'} up />
            </g>
            {t >= c13.not31 && t < c13.few ? (
              <g>
                <StockBox cx={160} y={120} text="31%" up />
                <R x={130} y={128} w={60} h={3} c={P.red} />
              </g>
            ) : null}
          </>
        ) : t < c13.party ? (
          <>
            <UIBack t={t} />
            <Plate cx={160} y={20} text="THE REAL COST" s={8} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <R x={70 + i * 64} y={60} w={52} h={52} c={P.gold} />
                <R x={72 + i * 64} y={62} w={48} h={48} c={P.outline} />
                {i < inv ? (
                  i === 0 ? (
                    <R x={86} y={80} w={20} h={12} c={P.gold} />
                  ) : i === 1 ? (
                    <g>
                      <R x={148} y={78} w={24} h={20} c="#C77D52" />
                      <R x={146} y={72} w={28} h={8} c={P.redDark} />
                    </g>
                  ) : (
                    <R x={214} y={74} w={16} h={22} c={P.red} />
                  )
                ) : (
                  <Txt x={96 + i * 64} y={92} s={10} a="middle" c="#54405A">
                    X
                  </Txt>
                )}
              </g>
            ))}
            {t >= c13.hires ? <Sprite x={160} y={170} look={RECRUITER} eye="open" mouth="smile" flip /> : null}
          </>
        ) : (
          <>
            <OfficeFloor t={t} />
            {Array.from({length: 16}).map((_, i) => (
              <R key={i} x={(i * 41 + step * 3) % 320} y={(i * 23 + step * 6) % 140} w={3} h={3} c={[P.gold, P.red, P.green, P.sky][i % 4]} />
            ))}
            <Desk x={70} y={150} />
            <Sprite x={60} y={150} look={LOOKS.you} eye="open" mouth="smile" />
            {t >= c13.laptop ? <Sticky cx={98} cy={110} k={1} /> : null}
            <Sprite x={Math.max(120, 220 - Math.floor((t - c13.party) * 50))} y={150} flip look={MARCUS} eye="open" mouth="smile" arm={t >= c13.party + 1.5 ? 'out' : 'down'} />
            {t >= c13.party + 1.5 && t < c13.laptop ? <Sticky cx={110} cy={116} k={1} /> : null}
            {t >= c13.turn ? <Speech cx={150} y={84} text="YOUR TURN." tx={124} s={6} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c13.later} s="click-8bit" />
      <Ticks t0={c13.test} t1={c13.test + 0.9} n={5} />
      <Sfx at={c13.test + 1} s="confirmation-001" v={0.45} />
      <Sfx at={c13.ships} s="metal-latch" />
      <Sfx at={c13.headlines} s="notification-pop" v={0.3} />
      <Sfx at={c13.praise} s="click-8bit" v={0.3} />
      <Sfx at={c13.footing} s="click-8bit" />
      <Sfx at={c13.climbs} s="click-8bit" />
      <Sfx at={c13.not31} s="glitch-004" v={0.4} />
      <Sfx at={c13.cost} s="phaser-down-1" v={0.35} />
      <Sfx at={c13.noBonus} s="click-8bit" r={0.9} />
      <Sfx at={c13.house} s="click-8bit" r={0.85} />
      <Sfx at={c13.hires} s="click-8bit" r={0.8} />
      <Sfx at={c13.party} s="confirmation-002" v={0.22} />
      <Sfx at={c13.laptop} s="card-place-1" />
      <Sfx at={c13.turn} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 14 · The lesson ═════════════════════
const c14 = {
  teaches: at("Here's what this timeline teaches"),
  jobs: at('Steve Jobs was pushed out'),
  back: at('He came back in nineteen ninety-seven'),
  argue: at('People still argue'),
  eleven: at('came back after eleven days'),
  never: at("we'll never know"),
  founder: at("a founder doesn't only leave"),
  people: at('He leaves behind people'),
};

const AppleDoor: React.FC<{t: number; jobsX: number; flip: boolean}> = ({jobsX, flip}) => (
  <g>
    <R x={-20} y={-20} w={360} h={220} c="#4A4A5A" />
    <R x={-20} y={150} w={360} h={40} c="#3A3548" />
    <R x={130} y={60} w={60} h={90} c={P.outline} />
    <R x={133} y={63} w={54} h={87} c="#D9D9E3" />
    <AppleLogo x={155} y={40} c={P.white} />
    <Jobs x={jobsX} y={150} flip={flip} eye="open" mouth="flat" />
  </g>
);

export const LessonScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const outX = Math.min(330, 160 + Math.floor((t - c14.jobs - 0.6) * 80));
  const inX = Math.max(160, 330 - Math.floor((t - c14.back - 0.2) * 100));
  return (
    <>
      <Stage>
        {t < c14.jobs ? (
          <>
            <UIBack t={t} />
            <R x={100} y={30} w={120} h={120} c={'#C9A27A'} />
            <R x={102} y={32} w={116} h={116} c={P.white} />
            <Txt x={160} y={94} s={10} a="middle" c={P.outline}>
              LESSON
            </Txt>
          </>
        ) : t < c14.back ? (
          <>
            <AppleDoor t={t} jobsX={t < c14.jobs + 0.6 ? 160 : outX} flip={false} />
            <Plate cx={60} y={20} text="1985" s={10} />
          </>
        ) : t < c14.argue ? (
          <>
            <AppleDoor t={t} jobsX={inX} flip />
            <Plate cx={60} y={20} text="1997" s={10} />
          </>
        ) : t < c14.eleven ? (
          <>
            <UIBack t={t} />
            <Sprite x={110} y={140 + hop(t, c14.argue, 2)} look={LOOKS.man} eye="open" mouth="open" arm="out" />
            <Sprite x={210} y={140 + hop(t, c14.argue + 0.6, 2)} flip look={LOOKS.woman} eye="open" mouth="open" arm="out" />
            <Emote x={114} y={94} ch="?" />
            <Emote x={214} y={94} ch="!" />
          </>
        ) : t < c14.founder ? (
          <>
            <CeoOffice t={t} />
            <Huang x={200} y={144} flip eye="open" mouth="smile" />
            {t >= c14.never
              ? Array.from({length: 40}).map((_, i) => (
                  <R key={i} x={8 + ((i * 53 + step * 17) % 300)} y={8 + ((i * 31 + step * 11) % 138)} w={6} h={3} c={i % 2 ? '#BDBDBD' : '#54405A'} />
                ))
              : null}
            <TVFrame t={t} label="HUANG IS BACK" />
            <Plate cx={160} y={20} text="11 DAYS" s={8} />
          </>
        ) : (
          <>
            <OfficeFloor t={t} />
            {[0, 1, 2, 3, 4].map((i) => (
              <Sprite key={i} x={60 + i * 50} y={150 + (t >= c14.people ? hop(t, c14.people + i * 0.15, 2) : 0)} look={i === 0 ? LOOKS.you : i === 1 ? MARCUS : TEAM[i]} eye="open" mouth="smile" />
            ))}
            {t >= c14.people ? <Sparkles cx={160} cy={110} t={t} r={110} /> : null}
          </>
        )}
      </Stage>
      <Sfx at={c14.teaches} s="book-flip-1" />
      <Sfx at={c14.jobs + 0.6} s="door-close-4" />
      <Sfx at={c14.back} s="door-open-1" v={0.4} />
      <Sfx at={c14.argue} s="pep-sound-3" v={0.35} />
      <Sfx at={c14.eleven} s="glitch-004" v={0.45} />
      <Sfx at={c14.never} s="switch-off" v={0.4} />
      <Sfx at={c14.founder} s="click-8bit" />
      <Sfx at={c14.people} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 15 · Denny's again ═════════════════════
const c15 = {
  year: at('One year later'),
  booth: at('sit in a booth'),
  napkin: at('He slides a napkin'),
  sketched: at("he's sketched a chip"),
  thirty: at('Thirty days', 463),
  pen: at('You pick up a pen'),
  question: at('The question was never whether'),
  stay: at('whether everyone else would stay'),
};

export const DinerAgainScene: React.FC = () => {
  const t = useT();
  const napX = t < c15.napkin ? 196 : Math.max(140, 196 - Math.floor((t - c15.napkin) * 60));
  return (
    <>
      <Stage vb={t >= c15.sketched && t < c15.thirty ? [110, 80, 80, 45] : [0, 0, 320, 180]}>
        {t < c15.booth ? (
          <>
            <DinerOutside t={t} />
            <Plate cx={200} y={20} text="1 YEAR LATER" s={8} />
          </>
        ) : t < c15.question ? (
          <>
            <DinerBooth />
            <Sprite x={110} y={150} look={LOOKS.you} eye="open" mouth="smile" arm={t >= c15.pen ? 'out' : 'down'} />
            <Sprite x={210} y={150 + (t >= c15.thirty ? hop(t, c15.thirty, 2) : 0)} flip look={MARCUS} eye="open" mouth="smile" arm="out" />
            <R x={napX} y={112} w={24} h={6} c={P.white} />
            {t >= c15.sketched ? (
              <g>
                <R x={napX + 8} y={113} w={8} h={4} c="#76B900" />
                <R x={napX + 6} y={114} w={1} h={2} c={P.outline} />
                <R x={napX + 17} y={114} w={1} h={2} c={P.outline} />
              </g>
            ) : null}
            {t >= c15.pen ? <R x={124} y={108} w={2} h={8} c={P.blue} /> : null}
            {t >= c15.thirty && t < c15.pen ? <Speech cx={220} y={84} text="30 DAYS?" tx={212} s={6} /> : null}
          </>
        ) : t < c15.stay ? (
          <CeoOffice t={t} chair />
        ) : (
          <>
            <OfficeFloor t={t} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Sprite key={i} x={40 + i * 48} y={150} flip={i >= 3} look={i === 0 ? LOOKS.you : i === 1 ? MARCUS : TEAM[i]} eye="open" mouth="smile" arm="up" />
            ))}
            <Sparkles cx={160} cy={110} t={t} r={120} />
          </>
        )}
      </Stage>
      <Sfx at={c15.year} s="phase-jump-2" v={0.35} />
      <Sfx at={c15.booth} s="click-8bit" />
      <Sfx at={c15.napkin} s="card-slide-2" />
      <Sfx at={c15.sketched} s="high-up" v={0.3} />
      <Sfx at={c15.thirty} s="pep-sound-3" v={0.2} />
      <Sfx at={c15.pen} s="jump-8bit" v={0.3} />
      <Sfx at={c15.question} s="click-8bit" />
      <Sfx at={c15.stay} s="confirmation-002" v={0.4} />
    </>
  );
};

// ═════════════════════ 16 · Outro ═════════════════════
const c16 = {so: at('would you have wanted the board'), comments: at('Tell me in the comments', 470), subscribe: at('subscribe')};

export const OutroScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const pressed = t >= c16.subscribe && t < c16.subscribe + 0.3;
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={14} text="SHOULD IT SAY NO?" s={8} />
        <Sprite x={160} y={76 + bob(t)} look={LOOKS.you} eye="open" mouth="smile" />
        <Emote x={166} y={34} ch="?" />
        <Menu cy={84} a="YES" b="NO" choice={step % 12 < 6 ? 0 : 1} t={t} />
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
      </Stage>
      <Sfx at={c16.so} s="confirmation-002" v={0.4} />
      <Sfx at={c16.comments} s="click-8bit" />
      <Sfx at={c16.subscribe} s="confirmation-001" v={0.42} />
    </>
  );
};

export {Glitch};
