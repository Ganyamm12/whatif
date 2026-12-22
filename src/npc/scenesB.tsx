import React from 'react';
import {bob, Emote, Heart, hop, P, Plate, R, Sfx, Sparkles, Speech, Sprite, Stage, stepOf, Ticks, Txt, UIBack, useT} from '../video/engine';
import {Menu} from '../nvidia/kit';
import {at, BeachStreet, C, Cart, ClockHUD, Dot, GlitchBars, NPC_B, Player, PLAYER2, RED_PLAYER, ResetWipe, Rooftop, SportsCar, You} from './kit';

// ═════════════════════ 7 · Dot ═════════════════════
const c7 = {
  talk: at('So you talk to the jogger'),
  lived: at('lived today before'),
  freezes: at('Her face freezes'),
  beautiful: at('Beautiful day in Vice City', 109),
  runs: at('And she runs away'),
  next: at('But the next morning'),
  remember: at('I remember you'),
  name: at('Her name tag says'),
  two: at('Now there are two'),
};

export const DotScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const frozen = t >= c7.freezes && t < c7.beautiful;
  const dotX = t < c7.runs ? 130 : t < c7.next ? 130 - Math.floor((t - c7.runs) * 160) : Math.min(140, 60 + Math.floor((t - c7.next) * 80));
  return (
    <>
      <Stage vb={t >= c7.remember && t < c7.two ? [100, 86, 80, 45] : t >= c7.talk && t < c7.next ? [60, 70, 160, 90] : [0, 0, 320, 180]}>
        <BeachStreet t={t} />
        <Cart x={150} y={150} />
        <You x={176} y={150} flip eye={t >= c7.remember ? 'wide' : 'open'} mouth={t >= c7.lived && t < c7.freezes ? 'open' : 'flat'} />
        <g transform={frozen && step % 2 ? 'translate(2 0)' : undefined}>
          <Dot x={dotX} y={150 - (t >= c7.runs && t < c7.next + 1 ? step % 2 : 0)} eye={t >= c7.remember ? 'open' : 'open'} mouth="smile" arm={t >= c7.beautiful && t < c7.runs ? 'up' : 'down'} />
        </g>
        {frozen ? <GlitchBars t={t} o={0.3} /> : null}
        {t >= c7.lived && t < c7.freezes ? <Speech cx={150} y={92} text="LIVED TODAY BEFORE?" tx={170} s={5} /> : null}
        {t >= c7.beautiful && t < c7.runs ? <Speech cx={120} y={92} text="BEAUTIFUL DAY IN VICE CITY!" tx={130} s={5} /> : null}
        {t >= c7.next && t < c7.remember + 1 ? <ClockHUD text="6:00 AM" /> : null}
        <ResetWipe t={t} from={c7.next} />
        {t >= c7.remember && t < c7.name ? <Speech cx={140} y={98} text="I REMEMBER YOU" tx={140} s={5} /> : null}
        {t >= c7.name && t < c7.two ? <Plate cx={140} y={96} text="DOT" s={6} /> : null}
        {t >= c7.two ? <Sparkles cx={158} cy={124} t={t} r={34} /> : null}
      </Stage>
      <Sfx at={c7.talk} s="click-8bit" />
      <Sfx at={c7.freezes} s="glitch-004" v={0.45} />
      <Sfx at={c7.runs} s="whoosh-soft.wav" v={0.4} />
      <Sfx at={c7.next} s="phase-jump-2" v={0.3} />
      <Sfx at={c7.remember} s="high-up" v={0.3} />
      <Sfx at={c7.name} s="coin-collect" v={0.35} />
      <Sfx at={c7.two} s="confirmation-002" v={0.35} />
    </>
  );
};

// ═════════════════════ 8 · Behavior trees ═════════════════════
const c8 = {
  real: at("Here's something real"),
  trees: at('behavior trees'),
  close: at('If a player gets close'),
  danger: at("If there's danger"),
  routine: at('go back to your routine'),
  edge: at('found the edge'),
};

const Node: React.FC<{x: number; y: number; w: number; text: string; on: boolean; c?: string}> = ({x, y, w, text, on, c = P.green}) => (
  <g>
    <R x={x} y={y} w={w} h={18} c={on ? c : '#54405A'} />
    <R x={x + 2} y={y + 2} w={w - 4} h={14} c={P.outline} />
    <Txt x={x + w / 2} y={y + 12} s={5} a="middle" c={on ? P.white : '#8A8494'}>
      {text}
    </Txt>
  </g>
);

export const TreeScene: React.FC = () => {
  const t = useT();
  const grown = t >= c8.trees + 0.3;
  const lit = t >= c8.routine ? 3 : t >= c8.danger ? 2 : t >= c8.close ? 1 : 0;
  const edgeX = t < c8.edge ? 0 : Math.min(60, Math.floor((t - c8.edge) * 40));
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={10} text={t >= c8.trees ? 'BEHAVIOR TREE' : 'FACT'} s={8} />
        {grown ? (
          <>
            <Node x={130} y={36} w={60} text="NPC" on />
            <R x={159} y={54} w={2} h={10} c={P.grey} />
            <R x={50} y={64} w={220} h={2} c={P.grey} />
            {[0, 1, 2].map((i) => (
              <R key={i} x={59 + i * 100} y={64} w={2} h={10} c={P.grey} />
            ))}
            <Node x={20} y={74} w={80} text="CLOSE?" on={lit >= 1} />
            <Node x={120} y={74} w={80} text="DANGER?" on={lit >= 2} c={P.red} />
            <Node x={220} y={74} w={80} text="ELSE" on={lit >= 3} />
            <Node x={20} y={100} w={80} text="WALK" on={lit >= 1} />
            <Node x={120} y={100} w={80} text="RUN" on={lit >= 2} c={P.red} />
            <Node x={220} y={100} w={80} text="ROUTINE" on={lit >= 3} />
          </>
        ) : null}
        <R x={14} y={150} w={292} h={2} c={P.gold} />
        <You x={110 + edgeX * 3} y={150 + (t >= c8.edge ? hop(t, c8.edge + 1.2, 3) : 0)} eye="open" mouth="smile" />
        <Dot x={140 + edgeX * 3} y={150 - (stepOf(t) % 2)} eye="open" mouth="smile" />
        {t >= c8.edge ? <Sparkles cx={250} cy={130} t={t} r={30} /> : null}
      </Stage>
      <Sfx at={c8.real} s="book-flip-1" />
      <Ticks t0={c8.trees} t1={c8.trees + 0.6} n={3} />
      <Sfx at={c8.close} s="click-8bit" />
      <Sfx at={c8.danger} s="click-8bit" r={1.1} />
      <Sfx at={c8.routine} s="click-8bit" r={1.2} />
      <Sfx at={c8.edge} s="high-up" v={0.3} />
    </>
  );
};

// ═════════════════════ 9 · Friendship ═════════════════════
const c9 = {twenty: at('twenty times a day'), free: at('You give her free'), rooftop: at('She shows you a rooftop'), life: at('the loop feels like a life')};

export const FriendScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const lap = ((t - c9.twenty) * 1.5) % 1;
  return (
    <>
      <Stage vb={t >= c9.life ? [80, 80, 160, 90] : t >= c9.free && t < c9.rooftop ? [96, 70, 160, 90] : [0, 0, 320, 180]}>
        {t < c9.rooftop ? (
          <>
            <BeachStreet t={t} />
            <Cart x={150} y={150} />
            <You x={176} y={150 + hop(t, c9.free, 2)} flip eye="open" mouth="smile" arm={t >= c9.free ? 'out' : 'down'} />
            <Dot x={t < c9.free ? -20 + Math.floor(lap * 360) : 130} y={150 - (step % 2)} eye="open" mouth="smile" />
            {t < c9.free ? <Plate cx={160} y={20} text={`LAP x${Math.max(1, Math.min(20, 1 + Math.floor((t - c9.twenty) * 7)))}`} s={8} /> : null}
            {t >= c9.free ? (
              <g>
                <R x={146} y={118} w={14} h={4} c="#C9752E" />
                <R x={145} y={119} w={16} h={2} c={P.red} />
              </g>
            ) : null}
          </>
        ) : (
          <>
            <Rooftop t={t} />
            <You x={140} y={140} eye="open" mouth="smile" />
            <Dot x={180} y={140} flip eye="open" mouth="smile" />
            {t >= c9.life ? (
              <g transform={`translate(0 ${bob(t)})`}>
                <Heart x={156} y={96} />
              </g>
            ) : null}
            {t >= c9.life ? <Sparkles cx={160} cy={112} t={t} r={40} /> : null}
          </>
        )}
      </Stage>
      <Ticks t0={c9.twenty} t1={c9.twenty + 2.5} n={8} v={0.2} />
      <Sfx at={c9.free} s="coin-collect" v={0.3} />
      <Sfx at={c9.rooftop} s="high-up" v={0.3} />
      <Sfx at={c9.life} s="confirmation-002" v={0.35} />
    </>
  );
};

// ═════════════════════ 10 · The update ═════════════════════
const c10 = {
  billboard: at('Then the billboard'),
  update: at('Update one point zero one'),
  midnight: at('Midnight.'),
  players: at('Two players drive past'),
  patch: at('The patch fixes'),
  wiped: at('gets wiped'),
  look: at('You look at Dot'),
  going: at("She's going to be wiped"),
  next: at("you're probably next"),
};

export const UpdateScene: React.FC = () => {
  const t = useT();
  const step = stepOf(t);
  const board = t < c10.billboard + 0.8 ? 'ad' : t < c10.update ? 'static' : t < c10.midnight ? 'update' : 'midnight';
  const carX = Math.min(340, -60 + Math.floor((t - c10.players) * 90));
  const vanish = t >= c10.wiped ? Math.min(6, Math.floor((t - c10.wiped) / 0.15)) : 0;
  return (
    <>
      <Stage vb={t >= c10.update && t < c10.players ? [170, 0, 160, 90] : t >= c10.going ? [96, 96, 80, 45] : t >= c10.look ? [80, 70, 160, 90] : [0, 0, 320, 180]}>
        <BeachStreet t={t} mode="sunset" billboard={board} />
        <Cart x={150} y={150} />
        <You x={176} y={150 + hop(t, c10.look, 2)} flip={t < c10.look} eye={t >= c10.next ? 'wide' : 'open'} mouth="flat" />
        <Dot x={124} y={150} eye={t >= c10.going ? 'wide' : 'open'} mouth="flat" />
        {t >= c10.going && step % 2 ? <R x={116} y={114} w={16} h={36} c={P.red} o={0.4} /> : null}
        {t >= c10.next && step % 2 ? <R x={168} y={114} w={16} h={36} c={P.red} o={0.4} /> : null}
        {t >= c10.players && t < c10.look ? (
          <g>
            <SportsCar x={carX} y={176} c={P.blue} />
            <Player x={carX + 14} y={164} look={RED_PLAYER} t={t} eye="open" mouth="smile" />
            <Player x={carX + 26} y={164} look={PLAYER2} t={t} eye="open" mouth="smile" />
          </g>
        ) : null}
        {t >= c10.patch && t < c10.look ? <Speech cx={150} y={60} text={t >= c10.wiped - 0.5 ? 'BROKEN NPCS GET WIPED' : 'PATCH FIXES WEIRD NPCS'} tx={Math.max(40, Math.min(280, carX + 20))} s={5} /> : null}
        {t < c10.look + 1
          ? (
              <g opacity={1 - vanish / 6}>
                <Sprite x={270} y={150} look={NPC_B} eye="open" mouth="flat" />
              </g>
            )
          : null}
        {vanish > 0 && vanish < 6
          ? Array.from({length: 8}).map((_, i) => <R key={i} x={262 + ((i * 5) % 16)} y={120 - vanish * 4 - i * 3} w={2} h={2} c={C.neonCyan} />)
          : null}
        {t >= c10.wiped && t < c10.look ? <Plate cx={270} y={92} text="WIPED" s={7} rim={P.red} /> : null}
      </Stage>
      <Sfx at={c10.billboard} s="click-8bit" />
      <Sfx at={c10.billboard + 0.8} s="glitch-004" v={0.4} />
      <Sfx at={c10.update} s="notification-pop" />
      <Sfx at={c10.midnight} s="pep-sound-3" v={0.4} />
      <Sfx at={c10.players} s="whoosh-soft.wav" v={0.4} />
      <Sfx at={c10.wiped} s="phaser-down-2" v={0.4} />
      <Sfx at={c10.look} s="jump-8bit" v={0.35} />
      <Sfx at={c10.going} s="glitch-004" v={0.4} />
      <Sfx at={c10.next} s="error-buzz" v={0.25} />
    </>
  );
};

// ═════════════════════ 11 · Quick question ═════════════════════
const c11 = {quick: at('Quick question'), stay: at('If you could stay safe'), risk: at('Or would you risk'), comments: at('Tell me in the comments')};

export const QuestionScene: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage>
        <UIBack t={t} />
        <Plate cx={160} y={16} text="QUICK QUESTION" s={8} />
        <You x={160} y={86 + bob(t)} eye="open" mouth="flat" />
        <Emote x={166} y={36} ch="?" />
        {t >= c11.stay ? <Menu cy={98} a="STAY SAFE" b="STAY YOU" choice={t >= c11.risk ? 1 : 0} t={t} /> : null}
        {t >= c11.comments ? (
          <g transform={`translate(0 ${hop(t, c11.comments, 3)})`}>
            <R x={70} y={146} w={30} h={20} c={P.outline} />
            <R x={72} y={148} w={26} h={16} c={P.white} />
            {[76, 83, 90].map((x) => (
              <R key={x} x={x} y={155} w={3} h={3} c={P.outline} />
            ))}
          </g>
        ) : null}
      </Stage>
      <Sfx at={c11.quick} s="confirmation-002" v={0.35} />
      <Sfx at={c11.stay} s="click-8bit" />
      <Sfx at={c11.risk} s="click-8bit" r={1.1} />
      <Sfx at={c11.comments} s="click-8bit" />
    </>
  );
};

