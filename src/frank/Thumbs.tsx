import React from 'react';
import {Bolt, Flame, Fr, Rain} from './kit';
import {Bust, RedKey} from './shots';
/** YouTube thumbnails. Render a still, then run scripts/pixel_still.py for the 1280x720 pixel version. */
const Big: React.FC<{x: number; y: number; s: number; lines: [string, string][]}> = ({x, y, s, lines}) => (
  <svg width={1920} height={1080} viewBox="0 0 640 360" style={{position: 'absolute', inset: 0}}><g fontFamily="PressStart" fontSize={s}>{lines.map(([txt, c], i) => {
    const Y = y + i * (s + 14);
    return <g key={i}>{[-7, -3, 0, 3, 7].flatMap((dx) => [-7, -3, 0, 3, 7, 12].map((dy) => <text key={`${dx},${dy}`} x={x + dx} y={Y + dy} fill="#0b0618">{txt}</text>))}<text x={x} y={Y + 4} fill="#00000088">{txt}</text><text x={x} y={Y} fill={c}>{txt}</text></g>;
  })}</g></svg>
);
const Glow: React.FC<{id: string; x: number; y: number; r: number; c: string; o?: number}> = ({id, x, y, r, c, o = 0.8}) => (<g><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>);

/** "IT'S AWAKE" — the creature's face lit by the blue AI flame. */
export const ThumbAwake: React.FC = () => (<>
  <Fr light="cyan"><rect width={640} height={360} fill="#0d1238" /><Glow id="ga" x={470} y={170} r={330} c="#1f9a7a" o={0.75} /><Rain t={1} n={70} o={0.35} /><Bolt x={300} y={-10} f={0.9} s={1.5} />
    <Bust who="creature" t={0} x={480} y={196} s={5} top="#3b3350" sh="#241d38" f={{wide: 0.9, brow: -1, mouth: 'sad', lit: 1}} />
    <Flame t={1.2} x={130} y={350} s={1.35} />
  </Fr>
  <Big x={22} y={84} s={56} lines={[["IT'S", '#ffffff'], ['AWAKE', '#5ff0ff']]} />
</>);
/** "DELETE IT?" — you, the red button and the flame. */
export const ThumbDelete: React.FC = () => (<>
  <Fr light="cyan"><rect width={320} height={360} fill="#7a1230" /><rect x={320} width={320} height={360} fill="#0f3f86" /><Glow id="gr" x={130} y={250} r={260} c="#ff3a4a" /><Glow id="gb" x={540} y={210} r={260} c="#2fd4f5" />
    <Flame t={0.6} x={540} y={330} s={2.1} />
    <g transform="translate(122 262) scale(1.05)"><RedKey t={0} /></g>
    <Bust who="you" t={0} x={338} y={256} s={3.5} f={{wide: 1, brow: 0.8, mouth: 'small', look: 0.7, lit: 1}} />
  </Fr>
  <Big x={26} y={78} s={56} lines={[['DELETE IT?', '#ffffff']]} />
</>);
/** "A MONSTER?" — one face, half the creature and half you. */
export const ThumbMonster: React.FC = () => (<>
  <Fr light="cyan"><rect width={640} height={360} fill="#150a30" />
    <clipPath id="L"><path d="M0,0 H526 L512,90 L530,180 L514,270 L522,360 H0Z" /></clipPath><clipPath id="R"><path d="M640,0 H526 L512,90 L530,180 L514,270 L522,360 H640Z" /></clipPath>
    <g clipPath="url(#R)"><rect width={640} height={360} fill="#143a7a" /><Glow id="g1" x={580} y={180} r={280} c="#2fa4f5" /><Bust who="you" t={0} x={476} y={200} s={5} f={{wide: 0.7, mouth: 'flat', brow: 0.5, lit: 1}} /></g>
    <g clipPath="url(#L)"><rect width={640} height={360} fill="#4a0f2a" /><Glow id="g2" x={360} y={180} r={300} c="#e0304a" /><Bust who="creature" t={0} x={476} y={200} s={5} top="#3b3350" sh="#241d38" f={{wide: 0.7, mouth: 'flat', brow: -1, lit: 1}} /></g>
    <path d="M526,-5 L512,90 L530,180 L514,270 L522,365" fill="none" stroke="#fff" strokeWidth={5} />
  </Fr>
  <Big x={18} y={150} s={40} lines={[['A', '#ffffff'], ['MONSTER?', '#8dffb0']]} />
</>);
