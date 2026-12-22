import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Coin, Emote, ItemBox, LOOKS, P, R, Sprite} from '../video/engine';
import {CafeCounter, CafeSet, LobbySet, StoopSet, StreetSet} from '../video/sets';
import {ClockBox, Clover, CoinSpin, DEV, HospitalSet, KitchenSet} from '../luck/kit';
import {Arrow, CeoOffice, Chair, Chip, OfficeFloor, Phone, Sticky} from '../nvidia/kit';
import {Huang, MARCUS, NvLogo, NvLogoHD} from '../nvidia/people';
import {AIChip, Mia, Padlock, Room as MRoom, SUIT as MSUIT, Whiteboard as MWhiteboard} from '../maths/kit';
import {BeachStreet, Cart, Dot, GlitchBars, Marker, Player, PLAYER2 as NPC_BLUE, RED_PLAYER as NPC_RED, Rooftop, SportsCar, You} from '../npc/kit';

/**
 * YouTube thumbnails (1280×720) in the Pixel Quest style.
 * Full 320×180 pixel grid (4 screen px per grid px). Hero sprites and boxes are scaled by
 * integer factors so pixels stay square. Max 3 words of caption text each.
 */

const Thumb: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: P.outline}}>
    <svg width={1280} height={720} viewBox="0 0 320 180" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      {children}
    </svg>
    <AbsoluteFill
      style={{
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) 1px, transparent 1px, transparent 4px)',
        boxShadow: 'inset 0 0 140px rgba(20,8,24,0.65)',
      }}
    />
  </AbsoluteFill>
);

/** Big pixel caption: thick dark outline + hard drop shadow. */
const BigText: React.FC<{x: number; y: number; s: number; lines: {text: string; c: string}[]}> = ({x, y, s, lines}) => (
  <g fontFamily="PressStart" fontSize={s}>
    {lines.map((l, i) => {
      const ly = y + i * (s + 6);
      return (
        <g key={i}>
          <text x={x + 3} y={ly + 3} fill={P.outline} stroke={P.outline} strokeWidth={4} strokeLinejoin="miter">
            {l.text}
          </text>
          <text x={x} y={ly} fill={l.c} stroke={P.outline} strokeWidth={4} strokeLinejoin="miter" paintOrder="stroke">
            {l.text}
          </text>
        </g>
      );
    })}
  </g>
);

const Big: React.FC<{x: number; y: number; k: number; children: React.ReactNode}> = ({x, y, k, children}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g>
);

const Sparkle: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y - 3} w={2} h={8} c={P.white} />
    <R x={x - 3} y={y} w={8} h={2} c={P.white} />
  </g>
);

/** 1 — "I SEE IT." The café: everyone's balance floats above them, and you know. */
export const ThumbISeeIt: React.FC = () => (
  <Thumb>
    <CafeSet t={0} />
    <Sprite x={290} y={106} flip look={LOOKS.barista} eye="wide" mouth="open" />
    <CafeCounter />
    <Big x={196} y={170} k={2}>
      <Sprite x={0} y={0} flip look={LOOKS.man} eye="wide" mouth="open" />
    </Big>
    <Big x={196} y={44} k={2}>
      <ItemBox cx={0} y={0} text="$4,212" />
    </Big>
    <Big x={278} y={176} k={2}>
      <Sprite x={0} y={0} flip look={LOOKS.woman} eye="wide" mouth="frown" />
    </Big>
    <ItemBox cx={272} y={92} text="-$19,000" neg />
    <Big x={84} y={182} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="sleepy" mouth="smile" arm="up" />
    </Big>
    <Sparkle x={126} y={96} />
    <Sparkle x={250} y={40} />
    <Sparkle x={302} y={84} />
    <BigText x={12} y={36} s={22} lines={[{text: 'I SEE', c: P.white}, {text: 'IT.', c: P.gold}]} />
  </Thumb>
);

/** 2 — "BEST FRIEND?" Theo's hidden debt over his head. */
export const ThumbBestFriend: React.FC = () => (
  <Thumb>
    <StoopSet t={0} />
    <Big x={226} y={180} k={3}>
      <Sprite x={0} y={0} flip look={LOOKS.theo} eye="wide" mouth="frown" />
    </Big>
    {/* sweat drops */}
    <R x={200} y={92} w={3} h={5} c={P.sky} />
    <R x={196} y={104} w={2} h={3} c={P.sky} />
    <Big x={226} y={36} k={2}>
      <ItemBox cx={0} y={0} text="-$38,000" neg />
    </Big>
    <Big x={104} y={180} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="sleepy" mouth="flat" />
    </Big>
    <BigText x={12} y={32} s={17} lines={[{text: 'BEST', c: P.white}, {text: 'FRIEND?', c: P.red}]} />
  </Thumb>
);

/** 3 — "$2M OR HIM?" The lobby choice: your $2M bonus upstairs vs. Mr. Hollis's draining savings. */
export const ThumbChoice: React.FC = () => (
  <Thumb>
    <LobbySet t={0} open={1} />
    {/* the elevator up = the $2M meeting */}
    <ItemBox cx={166} y={20} text="$2,000,000" />
    <R x={163} y={40} w={6} h={2} c={P.gold} />
    <R x={165} y={38} w={2} h={6} c={P.gold} />
    <R x={161} y={42} w={10} h={2} c={P.gold} />
    <Big x={258} y={180} k={3}>
      <Sprite x={0} y={0} flip look={LOOKS.hollis} eye="wide" mouth="frown" arm="phone" />
    </Big>
    <Big x={256} y={42} k={2}>
      <ItemBox cx={0} y={0} text="$2.1M" neg />
    </Big>
    {[
      [222, 82],
      [236, 96],
      [282, 88],
      [296, 104],
    ].map(([x, y], i) => (
      <Coin key={i} x={x} y={y} />
    ))}
    <Big x={96} y={180} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="wide" mouth="open" />
    </Big>
    <BigText x={12} y={36} s={17} lines={[{text: '$2M OR', c: P.gold}, {text: 'HIM?', c: P.white}]} />
  </Thumb>
);

/** Empty dotted item box with a "?" — the one balance you can't see. 48×16 grid units. */
const MissingBox: React.FC<{cx: number; y: number}> = ({cx, y}) => (
  <g>
    <R x={cx - 24} y={y} w={48} h={16} c={P.outline} o={0.7} />
    {Array.from({length: 12}).map((_, i) => (
      <g key={i}>
        <R x={cx - 24 + i * 4} y={y} w={2} h={1} c={P.white} />
        <R x={cx - 24 + i * 4} y={y + 15} w={2} h={1} c={P.white} />
      </g>
    ))}
    {Array.from({length: 4}).map((_, i) => (
      <g key={i}>
        <R x={cx - 24} y={y + i * 4} w={1} h={2} c={P.white} />
        <R x={cx + 23} y={y + i * 4} w={1} h={2} c={P.white} />
      </g>
    ))}
    <text x={cx} y={y + 12} textAnchor="middle" fontFamily="PressStart" fontSize={8} fill={P.white}>
      ?
    </text>
  </g>
);

/** 4 — The title line itself: everyone's balance is visible… except yours. */
export const ThumbExcept: React.FC = () => (
  <Thumb>
    <StreetSet t={0} />
    {/* everyone else: numbers on show */}
    {[
      [36, LOOKS.stranger2, '$9K', false],
      [84, LOOKS.theo, '-$38K', true],
      [132, LOOKS.hollis, '$3M', false],
    ].map(([x, look, text, neg], i) => (
      <g key={i}>
        <Big x={x as number} y={178} k={2}>
          <Sprite x={0} y={0} look={look as typeof LOOKS.you} eye="open" mouth="smile" />
        </Big>
        <ItemBox cx={x as number} y={92 + (i % 2) * 6} text={text as string} neg={neg as boolean} />
      </g>
    ))}
    {/* you: the only empty box */}
    <Big x={240} y={182} k={3}>
      <Sprite x={0} y={0} flip look={LOOKS.you} eye="wide" mouth="open" />
    </Big>
    <Big x={240} y={44} k={2}>
      <MissingBox cx={0} y={0} />
    </Big>
    {/* arrow from the twist word to your empty box */}
    <R x={134} y={60} w={46} h={3} c={P.red} />
    <R x={177} y={56} w={3} h={11} c={P.red} />
    <R x={180} y={58} w={2} h={7} c={P.red} />
    <R x={182} y={60} w={2} h={3} c={P.red} />
    <Sparkle x={40} y={80} />
    <Sparkle x={150} y={84} />
    <BigText x={10} y={18} s={11} lines={[{text: 'WHAT IF YOU COULD SEE', c: P.white}, {text: "EVERYONE'S BANK BALANCE...", c: P.white}]} />
    <BigText x={10} y={70} s={16} lines={[{text: 'EXCEPT?', c: P.gold}]} />
  </Thumb>
);

// ═══════════════ Video 2 — "What If You Kept Getting Luckier…" ═══════════════

/** 5 — "CAN'T LOSE." You, smug, money and clovers raining, the meter maxed. */
export const ThumbCantLose: React.FC = () => (
  <Thumb>
    <StreetSet t={0} />
    <R x={0} y={0} w={320} h={180} c={P.outline} o={0.25} />
    {[
      [150, 70], [178, 40], [210, 96], [290, 30], [262, 120], [300, 84], [160, 120],
    ].map(([x, y], i) => (i % 2 ? <Clover key={i} x={x} y={y} /> : <Coin key={i} x={x} y={y} />))}
    <Big x={232} y={182} k={4}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="sleepy" mouth="smile" arm="up" />
    </Big>
    <Big x={222} y={10} k={2}>
      <ItemBox cx={0} y={0} text="x1 BILLION" />
    </Big>
    <Sparkle x={196} y={64} />
    <Sparkle x={286} y={62} />
    <Sparkle x={140} y={150} />
    <BigText x={12} y={52} s={22} lines={[{text: "CAN'T", c: P.white}, {text: 'LOSE.', c: P.gold}]} />
  </Thumb>
);

/** 6 — "HE PAYS." Dev in a cast, his luck flowing to you. */
export const ThumbHePays: React.FC = () => (
  <Thumb>
    <HospitalSet t={0} />
    {/* gold stream: Dev → you */}
    {Array.from({length: 14}).map((_, i) => (
      <R key={i} x={92 + i * 9} y={92 - Math.round(Math.sin((i / 13) * Math.PI) * 14)} w={4} h={4} c={i % 3 ? P.gold : P.white} />
    ))}
    <Big x={256} y={182} k={3}>
      <Sprite x={0} y={0} flip look={DEV} eye="wide" mouth="frown" arm="out" />
    </Big>
    {/* cast on Dev's arm + sweat */}
    <R x={220} y={114} w={16} h={12} c={P.outline} />
    <R x={221} y={115} w={14} h={10} c={P.white} />
    <R x={278} y={96} w={3} h={5} c={P.sky} />
    <R x={284} y={106} w={2} h={3} c={P.sky} />
    <Big x={256} y={40} k={2}>
      <ItemBox cx={0} y={0} text="-LUCK" neg />
    </Big>
    <Big x={66} y={182} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="sleepy" mouth="smile" />
    </Big>
    <Sparkle x={104} y={76} />
    <Sparkle x={30} y={100} />
    <BigText x={10} y={34} s={20} lines={[{text: 'HE', c: P.white}, {text: 'PAYS.', c: P.red}]} />
  </Thumb>
);

/** 7 — "PLEASE BE TAILS." The coin flip at 11:58. */
export const ThumbTails: React.FC = () => (
  <Thumb>
    <KitchenSet dark />
    <Big x={70} y={128} k={2}>
      <ClockBox cx={0} y={0} text="11:58" s={8} />
    </Big>
    <Big x={226} y={64} k={4}>
      <CoinSpin cx={0} cy={0} t={0} spinning={false} face="T" r={8} />
    </Big>
    {/* motion ticks around the coin */}
    {[[176, 36], [270, 36], [172, 84], [274, 88]].map(([x, y], i) => (
      <R key={i} x={x} y={y} w={6} h={2} c={P.white} />
    ))}
    <Big x={226} y={204} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="wide" mouth="open" arm="up" />
    </Big>
    <BigText x={10} y={40} s={16} lines={[{text: 'PLEASE', c: P.white}, {text: 'BE', c: P.white}, {text: 'TAILS.', c: P.gold}]} />
  </Thumb>
);

// ═══════════════ Video 3 — "What If Jensen Huang Was Not Back as Nvidia CEO?" ═══════════════

/** 8 — "NOT BACK." Huang walks away; jacket left on the chair; big Nvidia mark + falling stock. */
export const ThumbNotBack: React.FC = () => (
  <Thumb>
    <CeoOffice t={0} dark={1} chair={false} logo={false} />
    <Big x={170} y={150} k={2}>
      <Chair x={0} y={0} jacket />
    </Big>
    <Big x={266} y={192} k={4}>
      <Huang x={0} y={0} jacket={false} eye="sleepy" mouth="flat" />
    </Big>
    <R x={0} y={0} w={320} h={46} c={P.outline} o={0.75} />
    <Big x={12} y={7} k={2}>
      <NvLogoHD x={0} y={0} s={11} />
    </Big>
    <Big x={262} y={16} k={3}>
      <Arrow x={0} y={0} c={P.red} />
    </Big>
    <BigText x={10} y={104} s={22} lines={[{text: 'NOT', c: P.white}, {text: 'BACK.', c: P.red}]} />
  </Thumb>
);

/** 9 — "STAY OR GO?" Corvane calling with x3 pay; Nvidia logo behind you. */
export const ThumbStayOrGo: React.FC = () => (
  <Thumb>
    <OfficeFloor t={0} logo={false} />
    <R x={0} y={0} w={320} h={180} c={P.outline} o={0.35} />
    <Big x={150} y={10} k={3}>
      <NvLogo x={0} y={0} word={false} />
    </Big>
    <Big x={90} y={190} k={4}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="wide" mouth="open" arm="phone" />
    </Big>
    <Big x={250} y={110} k={3}>
      <Phone t={0} cx={0} cy={0} caller="C" />
    </Big>
    <Big x={250} y={16} k={2}>
      <ItemBox cx={0} y={0} text="x3 PAY" />
    </Big>
    <Sparkle x={300} y={70} />
    <Sparkle x={196} y={96} />
    <BigText x={8} y={30} s={18} lines={[{text: 'STAY', c: P.white}, {text: 'OR GO?', c: P.gold}]} />
  </Thumb>
);

/** 10 — "30 DAYS" Marcus points at the giant sticky note; Kestrel chip and the 4:59 clock. */
export const ThumbThirtyDays: React.FC = () => (
  <Thumb>
    <OfficeFloor t={0} night lights={1} logo={false} />
    <Big x={70} y={192} k={4}>
      <Sprite x={0} y={0} look={MARCUS} eye="wide" mouth="open" arm="up" />
    </Big>
    <Big x={176} y={74} k={4}>
      <Sticky cx={0} cy={0} />
    </Big>
    <Big x={276} y={136} k={1}>
      <Chip cx={0} cy={0} progress={0.9} glow />
    </Big>
    <Big x={276} y={8} k={1}>
      <ClockBox cx={0} y={0} text="4:59" s={10} />
    </Big>
    <Sparkle x={240} y={30} />
    <Sparkle x={120} y={40} />
  </Thumb>
);

// ═══════════════ Video 4 — "What If You Were an NPC in GTA 6?" ═══════════════

/** 11 — "I'M AWAKE." You at the hot dog cart, wide-eyed; players with markers; car upside down. */
export const ThumbAwake: React.FC = () => (
  <Thumb>
    <BeachStreet t={0} />
    <SportsCar x={30} y={172} c={P.blue} upside />
    <Player x={120} y={150} look={NPC_RED} t={0} eye="open" mouth="smile" />
    <Player x={290} y={150} flip look={NPC_BLUE} t={0} eye="open" mouth="smile" />
    <Big x={170} y={188} k={2}>
      <Cart x={0} y={0} />
    </Big>
    <Big x={226} y={194} k={3}>
      <You x={0} y={0} flip eye="wide" mouth="open" />
    </Big>
    <Big x={226} y={66} k={2}>
      <Emote x={0} y={0} ch="!" />
    </Big>
    <Sparkle x={196} y={90} />
    <Sparkle x={286} y={70} />
    <BigText x={10} y={40} s={22} lines={[{text: "I'M", c: P.white}, {text: 'AWAKE.', c: P.gold}]} />
  </Thumb>
);

/** 12 — "SAVE HER." Night run: you pushing the cart through traffic, Dot glitching under UPDATE 1.01. */
export const ThumbSaveHer: React.FC = () => (
  <Thumb>
    <BeachStreet t={0} mode="night" billboard="midnight" palms={false} />
    <Big x={70} y={192} k={3}>
      <Dot x={0} y={0} eye="wide" mouth="open" arm="up" />
    </Big>
    <R x={46} y={92} w={48} h={96} c={P.red} o={0.3} />
    <GlitchBars t={3} o={0.25} />
    <Big x={176} y={196} k={2}>
      <Cart x={0} y={0} />
    </Big>
    <Big x={226} y={196} k={3}>
      <You x={0} y={0} flip eye="wide" mouth="open" arm="out" />
    </Big>
    <SportsCar x={270} y={186} c={P.red} />
    <ItemBox cx={60} y={10} text="11:59" icon="none" />
    <BigText x={112} y={42} s={18} lines={[{text: 'SAVE', c: P.white}, {text: 'HER.', c: '#FF5FA2'}]} />
  </Thumb>
);

/** 13 — "NPC?" Big close-up of you with the player marker appearing; Dot beside you at sunset. */
export const ThumbNpc: React.FC = () => (
  <Thumb>
    <Rooftop t={0} />
    <Big x={210} y={196} k={4}>
      <You x={0} y={0} flip eye="wide" mouth="smile" />
    </Big>
    <Big x={210} y={196} k={4}>
      <Marker x={0} y={0} t={0} />
    </Big>
    <Big x={290} y={196} k={3}>
      <Dot x={0} y={0} flip eye="open" mouth="smile" />
    </Big>
    <Sparkle x={150} y={30} />
    <Sparkle x={268} y={18} />
    <BigText x={10} y={52} s={20} lines={[{text: 'NOT AN', c: P.white}, {text: 'NPC.', c: P.gold}]} />
  </Thumb>
);

// ═══════════════ Video 5 — "What If AI Solved Every Maths Problem Tomorrow?" ═══════════════

/** 14 — "0.3 SECONDS." Your six-year whiteboard stamped SOLVED; the smug AI chip; you shocked. */
export const ThumbSolved: React.FC = () => (
  <Thumb>
    <MRoom t={0} board={false} />
    <R x={0} y={0} w={320} h={180} c={P.outline} o={0.25} />
    <Big x={150} y={4} k={1}>
      <MWhiteboard x={0} y={0} w={166} h={88} solved />
    </Big>
    <Big x={262} y={128} k={2}>
      <AIChip cx={0} cy={0} t={1} mood="happy" />
    </Big>
    <Big x={150} y={196} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="wide" mouth="open" arm="up" />
    </Big>
    <Big x={150} y={60} k={2}>
      <Emote x={0} y={0} ch="!" />
    </Big>
    <Sparkle x={222} y={100} />
    <Sparkle x={306} y={96} />
    <BigText x={8} y={40} s={20} lines={[{text: '0.3', c: P.gold}, {text: 'SEC.', c: P.white}]} />
  </Thumb>
);

/** 15 — "$10M OR FREE?" The suit with the offer vs the cracked padlock; you in the middle. */
export const ThumbTenMillion: React.FC = () => (
  <Thumb>
    <R x={0} y={0} w={160} h={180} c="#2A1018" />
    <R x={160} y={0} w={160} h={180} c="#1E3A5A" />
    <R x={158} y={0} w={4} h={180} c={P.gold} />
    <Big x={60} y={190} k={3}>
      <Sprite x={0} y={0} look={MSUIT} eye="sleepy" mouth="smile" arm="out" />
    </Big>
    <Big x={60} y={46} k={2}>
      <ItemBox cx={0} y={0} text="$10M" />
    </Big>
    <Big x={250} y={132} k={2}>
      <Padlock cx={0} cy={0} t={1} broken />
    </Big>
    <Big x={160} y={196} k={3}>
      <Sprite x={0} y={0} look={LOOKS.you} eye="wide" mouth="open" />
    </Big>
    <BigText x={170} y={34} s={16} lines={[{text: '$10M OR', c: P.gold}, {text: 'FREE?', c: P.white}]} />
  </Thumb>
);

/** 16 — "WHY LEARN MATHS?" Mia with her fractions; the AI chip wearing a gold medal. */
export const ThumbWhyLearn: React.FC = () => (
  <Thumb>
    <R x={0} y={0} w={320} h={180} c="#E3B07A" />
    {Array.from({length: 12}).map((_, i) => (
      <R key={i} x={i * 30} y={0} w={14} h={180} c="#D9A06A" />
    ))}
    <R x={0} y={150} w={320} h={30} c="#7E4A34" />
    <Big x={250} y={66} k={3}>
      <AIChip cx={0} cy={0} t={1} mood="happy" />
    </Big>
    <R x={246} y={112} w={8} h={14} c={P.red} />
    <R x={238} y={124} w={24} h={24} c={P.outline} />
    <R x={240} y={126} w={20} h={20} c={P.gold} />
    <R x={244} y={130} w={12} h={12} c="#F5E07A" />
    <Big x={110} y={196} k={3}>
      <Mia x={0} y={0} eye="wide" mouth="open" arm="up" />
    </Big>
    <R x={140} y={132} w={50} h={16} c={P.white} />
    <BigText x={10} y={34} s={18} lines={[{text: 'WHY', c: P.white}, {text: 'LEARN', c: P.white}, {text: 'MATHS?', c: P.gold}]} />
  </Thumb>
);
