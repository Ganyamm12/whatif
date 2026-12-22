// HD pixel-art test: AI-generated art layers animated with the channel's stepped 10 fps motion.
import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {at} from '../maths/kit';
import {Scene, Sfx, stepOf, Ticks, useT} from '../video/engine';
import meta from '../../public/hd/sprites.json';

export const HD_DURATION = 38.6;
const GOLD = '#F5C542';
const GOLD_D = '#C98E1E';
const DARK = '#2B1B2E';
const CREAM = '#F4EBD9';
const BG_S = 1920 / 1672; // backgrounds are 1672×941, stage is 1920×1080

type Sheet = keyof typeof meta;

/** One frame of a sliced sheet, anchored at (x, y) on the stage (feet for characters, centre for props). */
const Spr: React.FC<{sheet: Sheet; f: number; x: number; y: number; s?: number; flip?: boolean; z?: number}> = ({sheet, f, x, y, s = 1, flip, z}) => {
  const m = meta[sheet];
  const w = Math.round(m.w * s);
  const h = Math.round(m.h * s);
  const ax = Math.round((flip ? m.w - m.ax : m.ax) * s);
  const ay = Math.round(m.ay * s);
  return (
    <Img
      src={staticFile(`hd/${sheet}${f}.png`)}
      style={{position: 'absolute', left: Math.round(x) - ax, top: Math.round(y) - ay, width: w, height: h, transform: flip ? 'scaleX(-1)' : undefined, zIndex: z}}
    />
  );
};

const Bg: React.FC<{name: string}> = ({name}) => (
  <Img src={staticFile(`hd/bg-${name}.png`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />
);

/** Camera: integer zoom only, hard cuts (the props change on a word; nothing tweens). */
const Cam: React.FC<{z?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({z = 1, cx = 960, cy = 540, children}) => {
  const hx = 960 / z;
  const hy = 540 / z;
  const x = Math.min(1920 - hx, Math.max(hx, cx));
  const y = Math.min(1080 - hy, Math.max(hy, cy));
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${Math.round(960 - x * z)}px, ${Math.round(540 - y * z)}px) scale(${z})`}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Gold-bordered item box (screen space). Pops in with a 1-step hop, then idles with a 1-unit bob. */
const Box: React.FC<{t: number; from: number; x: number; y: number; size?: number; color?: string; children: React.ReactNode; bob?: boolean}> = ({t, from, x, y, size = 48, color = GOLD, children, bob = true}) => {
  if (t < from) return null;
  const k = stepOf(t - from);
  const dy = k === 0 ? -12 : bob && Math.floor(k / 5) % 2 === 1 ? -6 : 0;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y + dy, transform: 'translateX(-50%)', background: DARK, border: `6px solid ${GOLD}`,
        boxShadow: `inset 0 0 0 6px ${GOLD_D}, 0 6px 0 0 ${DARK}`, padding: '24px 30px 18px', fontFamily: 'PressStart', fontSize: size,
        color, whiteSpace: 'nowrap', lineHeight: 1, zIndex: 50,
      }}
    >
      {children}
    </div>
  );
};

/** Blink: closed for one step every ~3 s (offset per character). */
const blink = (t: number, off = 0) => (stepOf(t) + off) % 31 === 0;
/** 2-unit hop on the step a word lands, back down on the next. */
const hop = (t: number, when: number) => (t >= when && t < when + 0.1 ? -12 : t >= when + 0.1 && t < when + 0.2 ? -6 : 0);

/** Cross-shaped sparkles rising from a point (screen units of 6 px). */
const Sparkles: React.FC<{t: number; from: number; x: number; y: number; n?: number; c?: string}> = ({t, from, x, y, n = 6, c = GOLD}) => {
  if (t < from) return null;
  const k = stepOf(t - from);
  if (k > 9) return null;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const px = x + ((i * 53) % 180) - 90;
        const py = y - k * 12 - ((i * 37) % 60);
        const on = (k + i) % 2 === 0;
        return on ? (
          <div key={i} style={{position: 'absolute', left: px, top: py, width: 18, height: 18, zIndex: 40}}>
            <div style={{position: 'absolute', left: 6, top: 0, width: 6, height: 18, background: c}} />
            <div style={{position: 'absolute', left: 0, top: 6, width: 18, height: 6, background: c}} />
          </div>
        ) : null;
      })}
    </>
  );
};

const Emote: React.FC<{t: number; from: number; x: number; y: number; ch: string; c?: string}> = ({t, from, x, y, ch, c = GOLD}) => {
  if (t < from) return null;
  const k = stepOf(t - from);
  return (
    <div style={{position: 'absolute', left: x, top: y + (k === 0 ? -12 : k % 6 < 3 ? 0 : -6), fontFamily: 'PressStart', fontSize: 72, color: c, textShadow: `6px 6px 0 ${DARK}, -6px -6px 0 ${DARK}, 6px -6px 0 ${DARK}, -6px 6px 0 ${DARK}`, zIndex: 45}}>
      {ch}
    </div>
  );
};

/** Faint CRT scanlines + dark vignette over every frame. */
const Crt: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', zIndex: 100}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 4px, rgba(20,10,25,0.13) 4px, rgba(20,10,25,0.13) 6px)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(25,12,30,0.55) 100%)'}} />
  </AbsoluteFill>
);

// Room layout (stage px).
const YOU_X = 1290;
const FLOOR = 900;
const YOU_S = 0.8;
const MIA_S = 0.55;

/** You in the bedroom, facing the board (left) unless `right`. */
const You: React.FC<{t: number; pose?: number; right?: boolean; dy?: number}> = ({t, pose, right, dy = 0}) => (
  <Spr sheet="you" f={pose ?? (blink(t) ? 1 : 0)} x={YOU_X} y={FLOOR + dy} s={YOU_S} flip={!right} z={10} />
);

// ─────────────── Scenes ───────────────

const S1Room: React.FC = () => {
  const t = useT();
  const zoom = t >= at('whiteboard');
  const yrs = Math.min(6, Math.max(0, Math.floor((t - at('six years')) / 0.12)));
  return (
    <>
      <Cam z={zoom ? 2 : 1} cx={1130} cy={600}>
        <Bg name="room" />
        <You t={t} dy={hop(t, at('staring'))} />
      </Cam>
      {!zoom && <Box t={t} from={at('six fourteen')} x={300} y={70}>6:14 AM</Box>}
      {zoom && (
        <Box t={t} from={at('six years')} x={1600} y={80}>
          {yrs} YEARS
        </Box>
      )}
      <Sfx at={at('six fourteen')} s="high-up" v={0.3} />
      <Sfx at={at('staring')} s="jump-8bit" v={0.25} />
      <Sfx at={at('whiteboard')} s="click-8bit" />
      <Ticks t0={at('six years')} t1={at('six years') + 0.6} n={6} />
    </>
  );
};

const S2Board: React.FC = () => {
  const t = useT();
  const close = t >= at('problem.', 6);
  const k = stepOf(t - at('problem.', 6));
  return (
    <>
      <Cam z={close ? 2 : 1} cx={955} cy={500}>
        <Bg name="board" />
      </Cam>
      {close && (k > 6 || k % 2 === 0) && (
        <Box t={t} from={at('problem.', 6)} x={960} y={860} color="#D9493E" bob={false}>
          UNSOLVED
        </Box>
      )}
      <Sfx at={at('One maths problem')} s="click-8bit" />
      <Sfx at={at('problem.', 6)} s="click-8bit" />
      <Sfx at={at('problem.', 6) + 0.05} s="pep-sound-3" v={0.4} />
    </>
  );
};

const S3Close: React.FC = () => {
  const t = useT();
  const up = t >= at('close.') && t < at('Then your phone') - 0.3;
  return (
    <>
      <Cam z={2} cx={1180} cy={660}>
        <Bg name="room" />
        <You t={t} pose={up ? 3 : undefined} dy={hop(t, at('close.')) + hop(t, at('feel it'))} />
        <Sparkles t={t} from={at('feel it')} x={1240} y={560} />
      </Cam>
      <Sfx at={at("You're close")} s="click-8bit" />
      <Sfx at={at('close.')} s="jump-8bit" />
      <Sfx at={at('feel it')} s="high-up" v={0.3} />
    </>
  );
};

const S4Phone: React.FC = () => {
  const t = useT();
  const buzz = t >= at('buzzes');
  const k = stepOf(t);
  const shake = buzz ? (k % 2 === 0 ? -6 : 6) : 0;
  const zoom = t >= at("doesn't stop");
  const msgs = buzz ? Math.min(99, Math.max(1, Math.floor((t - at('buzzes')) * 22))) : 0;
  const bubbles = buzz ? Math.min(5, 1 + Math.floor((t - at('buzzes')) / 0.4)) : 0;
  return (
    <>
      <Cam z={zoom ? 2 : 1} cx={960} cy={560}>
        <Bg name="desk" />
        <Spr sheet="props" f={buzz ? 0 : 1} x={960 + shake} y={640} s={1.1} z={5} />
        {Array.from({length: bubbles}).map((_, i) => (
          <Spr key={i} sheet="props" f={2} x={960 + (i % 2 === 0 ? -150 : 150) + (i === 0 ? 0 : 0)} y={500 - i * 40} s={0.7} z={6 + i} />
        ))}
      </Cam>
      {buzz && <Box t={t} from={at('buzzes')} x={330} y={80}>{msgs} NEW</Box>}
      <Sfx at={at('phone buzzes')} s="click-8bit" />
      {Array.from({length: 5}).map((_, i) => (
        <Sfx key={i} at={at('buzzes') + i * 0.4} s="notification-pop" v={0.3} r={1 + i * 0.05} />
      ))}
      <Sfx at={at("doesn't stop")} s="click-8bit" />
      <Ticks t0={at('buzzes') + 0.2} t1={at('Overnight') - 0.3} n={8} v={0.2} />
    </>
  );
};

const S5Void: React.FC = () => {
  const t = useT();
  const chipIn = at('AI posted');
  const once = at('All at once');
  const zoom = t >= once;
  const k = stepOf(t);
  const bob = Math.floor(k / 5) % 2 === 1 ? -6 : 0;
  const face = t < chipIn ? -1 : zoom ? 2 : blink(t, 7) ? 1 : 0;
  const papers = t >= at('posted') ? Math.min(10, 1 + Math.floor((t - at('posted')) / 0.3)) : 0;
  const n = t >= at('thousands') ? Math.min(4000, Math.floor(((t - at('thousands')) / 1.4) * 4000)) : 0;
  const spots = [
    [560, 300], [1360, 300], [430, 560], [1490, 560], [600, 800], [1320, 800], [760, 170], [1160, 170], [300, 380], [1620, 380],
  ];
  return (
    <>
      <Cam z={zoom ? 2 : 1} cx={960} cy={500}>
        <Bg name="void" />
        {face >= 0 && <Spr sheet="chip" f={face} x={960} y={500 + bob + (t < chipIn + 0.1 ? -12 : 0)} s={0.9} z={5} />}
        {spots.slice(0, papers).map(([x, y], i) => (
          <Spr key={i} sheet="props" f={t >= at('once.', 20) ? 7 : 3} x={x} y={y + ((k + i) % 6 < 3 ? 0 : -6)} s={0.55} z={4} />
        ))}
        {zoom && <Sparkles t={t} from={once} x={960} y={360} n={8} c="#8FD3E8" />}
      </Cam>
      {!zoom && n > 0 && <Box t={t} from={at('thousands')} x={960} y={900}>{n.toLocaleString('en-US')}+</Box>}
      <Sfx at={at('Overnight')} s="click-8bit" />
      <Sfx at={chipIn} s="phase-jump-2" v={0.35} />
      <Sfx at={at('posted')} s="high-up" v={0.25} />
      <Ticks t0={at('thousands')} t1={at('thousands') + 1.4} n={10} />
      <Sfx at={once} s="click-8bit" />
      <Sfx at={at('once.', 20)} s="coin-collect" v={0.4} />
    </>
  );
};

/** Problem list drawn on the phone screen; scrolls one row per step. */
const ROW_H = 96;
const List: React.FC<{t: number}> = ({t}) => {
  const s0 = at('scroll');
  const s1 = at('Your problem') - 0.3;
  const rows = Math.min(10, Math.max(0, Math.floor((Math.min(t, s1) - s0) / 0.1)));
  const top = 0;
  const hi = t >= at('number four');
  const blinkHi = hi && (stepOf(t - at('number four')) > 6 || stepOf(t) % 2 === 0);
  return (
    <div style={{position: 'absolute', left: 690, top: 60, width: 540, height: 980, overflow: 'hidden', zIndex: 5}}>
      {Array.from({length: 36}).map((_, i) => {
        const id = 3990 + i;
        const y = top + 480 + (id - 4012) * ROW_H + (10 - rows) * ROW_H;
        const mine = id === 4012;
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: 24, top: y, width: 492, height: ROW_H - 18, background: mine && blinkHi ? GOLD_D : '#1C1430',
              border: `6px solid ${mine && hi ? GOLD : '#3D5A9E'}`, boxSizing: 'border-box', fontFamily: 'PressStart', fontSize: 30,
              color: CREAM, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px',
            }}
          >
            <span>#{id}</span>
            <span style={{color: '#3FA36B'}}>DONE</span>
          </div>
        );
      })}
    </div>
  );
};

const S6List: React.FC = () => {
  const t = useT();
  const solved = at('Solved.');
  const zoom = t >= at('Your problem') && t < solved;
  const cu = t >= solved;
  return (
    <>
      <Cam z={cu || zoom ? 2 : 1} cx={960} cy={cu || zoom ? 650 : 540}>
        <Bg name="hand" />
        <List t={t} />
        {cu && <Spr sheet="props" f={7} x={1170} y={(t < solved + 0.1 ? -12 : 0) + 580} s={0.45} z={8} />}
      </Cam>
      {cu && (
        <Box t={t} from={solved} x={250} y={330} color="#3FA36B">
          SOLVED
        </Box>
      )}
      {cu && <Box t={t} from={at('three seconds')} x={250} y={620}>0.3 SEC</Box>}
      <Sfx at={at('You scroll')} s="click-8bit" />
      <Ticks t0={at('scroll')} t1={at('Your problem') - 0.4} n={10} v={0.18} />
      <Sfx at={at('Your problem')} s="click-8bit" />
      <Sfx at={at('number four')} s="pep-sound-3" v={0.4} />
      <Sfx at={solved} s="coin-collect" v={0.25} />
      <Sfx at={at('three seconds')} s="high-up" v={0.3} />
    </>
  );
};

const MIA_START = 1780;
const MIA_STOP = 1560;
const miaX = (t: number) => {
  const w0 = at('walks in');
  if (t < w0) return null;
  return Math.max(MIA_STOP, MIA_START - stepOf(t - w0) * 24);
};

const S7Mia: React.FC = () => {
  const t = useT();
  const turned = t >= at('Mia walks');
  const x = miaX(t);
  const walking = x !== null && x > MIA_STOP;
  const looks = t >= at('looks at the board');
  const miaPose = walking ? (stepOf(t) % 2 === 0 ? 2 : 3) : looks ? 4 : blink(t, 11) ? 1 : 0;
  return (
    <>
      <Cam z={1}>
        <Bg name="room" />
        <You t={t} right={turned} dy={hop(t, at('Mia walks'))} />
        {x !== null && <Spr sheet="mia" f={miaPose} x={x} y={FLOOR - 30} s={MIA_S} flip z={11} />}
      </Cam>
      <Sfx at={at('Your little sister')} s="click-8bit" />
      <Sfx at={at('Mia walks')} s="jump-8bit" v={0.4} />
      <Sfx at={at('looks at the board')} s="pep-sound-3" v={0.35} />
    </>
  );
};

const S8Ask: React.FC = () => {
  const t = useT();
  const shocked = t >= at("You don't have");
  const yet = t >= at('yet.', 37);
  const youPose = yet ? 3 : shocked ? 2 : blink(t, 4) ? 1 : 0;
  const ask = !shocked;
  return (
    <>
      <Cam z={2} cx={shocked ? YOU_X : 1430} cy={680}>
        <Bg name="room" />
        <You t={t} right pose={youPose} dy={hop(t, at("You don't have")) + hop(t, at('yet.', 37))} />
        <Spr sheet="mia" f={ask ? 4 : blink(t, 3) ? 1 : 0} x={MIA_STOP} y={FLOOR - 30} s={MIA_S} flip z={11} />
        {ask && <Spr sheet="props" f={2} x={1560} y={470} s={1.1} z={20} />}
        {ask && (
          <div style={{position: 'absolute', left: 1462, top: 444, fontFamily: 'PressStart', fontSize: 26, color: DARK, zIndex: 21}}>SOLVED?</div>
        )}
        {yet && <Sparkles t={t} from={at('yet.', 37)} x={YOU_X + 40} y={560} />}
      </Cam>
      {ask && <Emote t={t} from={at('solved?"')} x={1420} y={250} ch="?" />}
      <Sfx at={at('"Why does')} s="click-8bit" v={0.25} />
      <Sfx at={at('"Why does') + 0.1} s="high-up" v={0.12} />
      <Sfx at={at('solved?"')} s="pep-sound-3" v={0.45} />
      <Sfx at={at("You don't have")} s="click-8bit" />
      <Sfx at={at("You don't have") + 0.05} s="jump-8bit" v={0.25} />
      <Sfx at={at('yet.', 37)} s="high-up" v={0.3} />
    </>
  );
};

const SCENES: {C: React.FC; start: number}[] = [
  {C: S1Room, start: 0},
  {C: S2Board, start: at('One maths problem')},
  {C: S3Close, start: at("You're close")},
  {C: S4Phone, start: at('phone buzzes')},
  {C: S5Void, start: at('Overnight')},
  {C: S6List, start: at('You scroll')},
  {C: S7Mia, start: at('Your little sister')},
  {C: S8Ask, start: at('"Why does')},
];

export const HdTest: React.FC = () => (
  <AbsoluteFill style={{background: DARK}}>
    {SCENES.map(({C, start}, i) => {
      const end = i + 1 < SCENES.length ? SCENES[i + 1].start : HD_DURATION;
      return (
        <Scene key={i} name={`hd ${i + 1}`} start={start} end={end}>
          <C />
        </Scene>
      );
    })}
    <Crt />
    <Audio src={staticFile('voiceover-maths.mp3')} volume={0.85} trimAfter={Math.round(HD_DURATION * 30)} />
  </AbsoluteFill>
);

/** Scale for backgrounds (kept for reference). */
export const BG_SCALE = BG_S;
