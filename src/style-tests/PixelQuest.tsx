import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {amountAt, B, formatAmount, sfx, VoiceAndRoom} from './shared';

/**
 * STYLE B — "Pixel Quest": a 16-bit RPG look. The scene is drawn on a 320×180 pixel grid
 * and scaled up with hard edges, animated at 10 fps, with RPG item boxes, chiptune
 * sound effects and a light CRT scanline finish.
 */

const P = {
  outline: '#2B1B2E',
  wall: '#C77D52',
  stripe: '#B86E47',
  wainscot: '#7E4A34',
  trim: '#E3B07A',
  tileA: '#3B2B3F',
  tileB: '#54405A',
  sky: '#8FD3E8',
  board: '#2E3B32',
  chalk: '#E9F1DA',
  counterTop: '#E08A5C',
  counter: '#9B4A32',
  metal: '#B8C2C8',
  metalDark: '#59636A',
  skin: '#F2B58A',
  cheek: '#E8826E',
  gold: '#F5C542',
  goldDark: '#C98E1E',
  white: '#F4EBD9',
  pants: '#3A3548',
  green: '#3FA36B',
  greenDark: '#2B7A50',
  blue: '#3D5A9E',
  blueDark: '#2A3F73',
  apron: '#E8E1CF',
};

const R: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => (
  <rect x={x} y={y} width={w} height={h} fill={c} />
);

type Eye = 'sleepy' | 'open' | 'wide';

/** Pixel character facing right, origin at feet centre. */
const Sprite: React.FC<{x: number; y: number; flip?: boolean; top: string; shade: string; hair: string; eye: Eye; smile?: boolean}> = ({
  x,
  y,
  flip,
  top,
  shade,
  hair,
  eye,
  smile,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <R x={-6} y={-7} w={5} h={7} c={P.outline} />
    <R x={1} y={-7} w={5} h={7} c={P.outline} />
    <R x={-5} y={-7} w={3} h={5} c={P.pants} />
    <R x={2} y={-7} w={3} h={5} c={P.pants} />
    <R x={-7} y={-20} w={14} h={14} c={P.outline} />
    <R x={-6} y={-19} w={12} h={12} c={top} />
    <R x={-6} y={-9} w={12} h={2} c={shade} />
    <R x={2} y={-17} w={3} h={8} c={shade} />
    <R x={-6} y={-32} w={12} h={13} c={P.outline} />
    <R x={-5} y={-31} w={10} h={11} c={P.skin} />
    <R x={5} y={-26} w={2} h={2} c={P.skin} />
    <R x={-5} y={-31} w={10} h={3} c={hair} />
    <R x={-5} y={-28} w={3} h={5} c={hair} />
    <R x={0} y={-23} w={2} h={1} c={P.cheek} />
    {eye === 'sleepy' ? <R x={1} y={-26} w={3} h={1} c={P.outline} /> : null}
    {eye === 'open' ? <R x={2} y={-27} w={2} h={2} c={P.outline} /> : null}
    {eye === 'wide' ? (
      <>
        <R x={1} y={-28} w={3} h={3} c={P.outline} />
        <R x={1} y={-28} w={1} h={1} c={P.white} />
      </>
    ) : null}
    {smile ? <R x={2} y={-22} w={3} h={1} c={P.outline} /> : <R x={3} y={-22} w={2} h={1} c={P.outline} />}
  </g>
);

const Coin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x + 1} y={y} w={4} h={6} c={P.goldDark} />
    <R x={x} y={y + 1} w={6} h={4} c={P.goldDark} />
    <R x={x + 1} y={y + 1} w={4} h={4} c={P.gold} />
    <R x={x + 2} y={y + 2} w={1} h={2} c={P.white} />
  </g>
);

export const PixelQuest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = Math.floor(frame / 3); // 10 fps
  const t = (step * 3) / fps;

  // Camera = viewBox. Integer zooms keep the pixel grid honest.
  const shots: {from: number; vb: [number, number, number, number]}[] = [
    {from: 0, vb: [0, 0, 320, 180]},
    {from: B.shot2, vb: [50, 70, 160, 90]},
    {from: B.float, vb: [50, 56, 160, 90]},
    {from: B.four, vb: [90, 50, 80, 45]},
    {from: B.blink, vb: [50, 56, 160, 90]},
  ];
  const shot = [...shots].reverse().find((s) => t >= s.from)!;

  const turned = t >= B.turn + 0.25;
  const hop = t >= B.turn && t < B.turn + 0.5 ? (t < B.turn + 0.25 ? 2 : 1) : 0;

  const rise = Math.min(1, Math.max(0, (t - B.float) / 0.8));
  const boxY = Math.round(100 - 36 * (1 - Math.pow(1 - rise, 2))) + (step % 8 < 4 ? 0 : 1);
  const stillHop = t >= B.still && t < B.still + 0.3 ? -3 : 0;
  const amount = amountAt(t);
  const label = amount !== null ? formatAmount(amount) : t >= B.number ? (step % 4 < 2 ? '???' : '??_') : '';
  const sparkle = t >= B.dollars && t < B.blink;

  // Blink: pixel bars close in 4 steps, hold, open in 4 steps.
  const bl = t - B.blink;
  const lidRows = bl < 0 ? 0 : bl < 0.3 ? Math.ceil((bl / 0.3) * 4) : bl < 0.45 ? 4 : bl < 0.75 ? 4 - Math.ceil(((bl - 0.45) / 0.3) * 4) : 0;

  const tick = (i: number) => Math.round((B.twoHundred + i * 0.11) * fps);

  return (
    <AbsoluteFill style={{backgroundColor: P.outline}}>
      <svg width={1920} height={1080} viewBox={shot.vb.join(' ')} shapeRendering="crispEdges">
        {/* Wall, window, menu, lamps */}
        <R x={0} y={0} w={320} h={130} c={P.wall} />
        {Array.from({length: 20}).map((_, i) => (
          <R key={i} x={i * 16} y={0} w={8} h={100} c={P.stripe} />
        ))}
        <R x={0} y={100} w={320} h={30} c={P.wainscot} />
        <R x={0} y={100} w={320} h={2} c={P.trim} />
        <R x={18} y={18} w={54} h={54} c={P.outline} />
        <R x={20} y={20} w={50} h={50} c={P.sky} />
        <R x={44} y={20} w={2} h={50} c={P.outline} />
        <R x={20} y={44} w={50} h={2} c={P.outline} />
        <R x={24} y={24} w={6} h={2} c={P.white} />
        <R x={168} y={16} w={84} h={44} c={P.outline} />
        <R x={170} y={18} w={80} h={40} c={P.board} />
        <text x={210} y={30} textAnchor="middle" fontFamily="PressStart" fontSize={8} fill={P.chalk}>
          MENU
        </text>
        {[36, 42, 48].map((y, i) => (
          <g key={y}>
            <R x={176} y={y} w={36 - i * 6} h={2} c={P.chalk} />
            <R x={232} y={y} w={12} h={2} c={P.gold} />
          </g>
        ))}
        {[110, 150].map((x) => (
          <g key={x}>
            <R x={x} y={0} w={1} h={26} c={P.outline} />
            <R x={x - 5} y={26} w={11} h={5} c={P.gold} />
            <R x={x - 5} y={30} w={11} h={1} c={P.goldDark} />
          </g>
        ))}
        {/* Checkered floor */}
        {Array.from({length: 32 * 5}).map((_, i) => {
          const cx = i % 32;
          const cy = Math.floor(i / 32);
          return <R key={i} x={cx * 10} y={130 + cy * 10} w={10} h={10} c={(cx + cy) % 2 === 0 ? P.tileA : P.tileB} />;
        })}
        {/* Barista behind the counter */}
        <Sprite x={282} y={128} flip top={P.apron} shade="#C9BFA8" hair="#6B3B2A" eye="open" smile />
        {/* Espresso machine + steam */}
        <R x={214} y={78} w={28} h={21} c={P.outline} />
        <R x={215} y={79} w={26} h={19} c={P.metal} />
        <R x={219} y={83} w={18} h={5} c={P.metalDark} />
        <R x={226} y={88} w={4} h={6} c={P.metalDark} />
        {[0, 1, 2].map((i) => {
          const s = (step + i * 3) % 9;
          return <R key={i} x={226 + ((s + i) % 3) - 1} y={74 - s * 3} w={2} h={2} c={P.white} />;
        })}
        {/* Counter */}
        <R x={203} y={97} w={117} h={5} c={P.counterTop} />
        <R x={205} y={102} w={115} h={38} c={P.counter} />
        {[225, 255, 285].map((x) => (
          <R key={x} x={x} y={106} w={1} h={30} c={P.outline} />
        ))}
        <R x={262} y={91} w={6} h={6} c={P.white} />
        {/* You (sleepy) and the man in front of you */}
        <Sprite x={70} y={150} top={P.green} shade={P.greenDark} hair="#4A2C2A" eye={t > B.blink + 0.75 ? 'wide' : 'sleepy'} />
        {t < B.shot2
          ? [0, 1].map((i) => {
              const z = (step + i * 5) % 10;
              return (
                <text key={i} x={74 + z} y={112 - z * 2} fontFamily="PressStart" fontSize={6} fill={P.white}>
                  z
                </text>
              );
            })
          : null}
        <Sprite x={130} y={148 - hop} flip={turned} top={P.blue} shade={P.blueDark} hair={P.outline} eye="open" smile={turned} />
        {/* RPG item box above his head */}
        {t >= B.float ? (
          <g transform={`translate(0 ${stillHop})`}>
            {t >= B.priceTag
              ? Array.from({length: Math.min(12, Math.floor((t - B.priceTag) * 30))}).map((_, i) => (
                  <R key={i} x={130} y={boxY + 18 + i * 4} w={1} h={2} c={P.gold} />
                ))
              : null}
            <R x={98} y={boxY} w={64} h={18} c={P.goldDark} />
            <R x={99} y={boxY + 1} w={62} h={16} c={P.gold} />
            <R x={100} y={boxY + 2} w={60} h={14} c={P.outline} />
            <Coin x={103} y={boxY + 6} />
            <text x={112} y={boxY + 13} fontFamily="PressStart" fontSize={amount !== null && amount > 999 ? 7 : 8} fill={P.white}>
              {label}
            </text>
            {sparkle
              ? [
                  [94, boxY - 4],
                  [164, boxY + 2],
                  [150, boxY - 6],
                  [104, boxY + 20],
                ].map(([sx, sy], i) =>
                  (step + i) % 4 < 2 ? (
                    <g key={i}>
                      <R x={sx} y={sy - 2} w={1} h={5} c={P.white} />
                      <R x={sx - 2} y={sy} w={5} h={1} c={P.white} />
                    </g>
                  ) : null,
                )
              : null}
          </g>
        ) : null}
      </svg>
      {/* Blink: stepped pixel eyelids in screen space */}
      <svg width={1920} height={1080} viewBox="0 0 320 180" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <R x={0} y={0} w={320} h={lidRows * 23} c={P.outline} />
        <R x={0} y={180 - lidRows * 23} w={320} h={lidRows * 23} c={P.outline} />
      </svg>
      {/* CRT scanlines + vignette */}
      <AbsoluteFill
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 2px, transparent 2px, transparent 6px)',
          boxShadow: 'inset 0 0 220px rgba(20,8,24,0.55)',
        }}
      />
      {/* Sound effects, matched to what happens on screen */}
      <VoiceAndRoom roomVolume={0.12} />
      <Audio name="Zoom to the man" src={sfx('click-8bit.mp3')} from={Math.round(B.shot2 * fps)} volume={0.5} />
      <Audio name="He turns (hop)" src={sfx('jump-8bit.mp3')} from={Math.round(B.turn * fps)} volume={0.55} />
      <Audio name="Item box floats up" src={sfx('high-up.mp3')} from={Math.round(B.float * fps)} volume={0.28} />
      <Audio name="Tether appears" src={sfx('phase-jump-2.mp3')} from={Math.round(B.priceTag * fps)} volume={0.35} />
      <Audio name="??? appears" src={sfx('pep-sound-3.mp3')} from={Math.round(B.number * fps)} volume={0.5} />
      <Audio name="4,000 appears" src={sfx('click-8bit.mp3')} from={Math.round(B.four * fps)} volume={0.6} />
      {Array.from({length: 10}).map((_, i) => (
        <Audio key={i} name={`Counter tick ${i + 1}`} src={sfx('click-8bit.mp3')} from={tick(i)} volume={0.3} playbackRate={1 + i * 0.04} />
      ))}
      <Audio name="Coin (dollars)" src={sfx('coin-collect.mp3')} from={Math.round(B.dollars * fps)} volume={0.5} />
      <Audio name="Blink close" src={sfx('glitch-004.mp3')} from={Math.round(B.blink * fps)} volume={0.6} />
      <Audio name="Blink open" src={sfx('glitch-004.mp3')} from={Math.round((B.blink + 0.45) * fps)} volume={0.6} />
      <Audio name="Still there (box hops)" src={sfx('jump-8bit.mp3')} from={Math.round(B.still * fps)} volume={0.5} playbackRate={1.2} />
    </AbsoluteFill>
  );
};
