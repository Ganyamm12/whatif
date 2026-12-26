// Vertical Shorts. Everything is drawn on a 360×640 stage (1080×1920) and the scene always fills the whole screen.
import React from 'react';
import {Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {Defs} from '../frank/FrankSample';
import {At, Dust} from '../frank/kit';
import {INK, LightCtx, Person} from '../frank/people';
import '../style-tests/shared';

export const Tall: React.FC<{light?: [string, string]; ui?: React.ReactNode; children: React.ReactNode}> = ({light = ['#4fe8ff', '#a5fbff'], ui, children}) => (
  <LightCtx.Provider value={light[0]}>
    <svg width="100%" height="100%" viewBox="0 0 360 640" style={{position: 'absolute', inset: 0}}>
      <Defs key1={light[0]} key2={light[1]} />
      <g style={{isolation: 'isolate'}}>{children}</g>
      <rect width={360} height={640} fill="url(#vig)" opacity={0.8} />
      {ui}
    </svg>
  </LightCtx.Provider>
);

/** Night hallway seen down its length, with the front door at the end. */
const Hall: React.FC<{t: number}> = ({t}) => {
  const [L, R, T, B] = [92, 322, 96, 452];
  const flick = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.1);
  return (
    <g>
      <defs>
        <linearGradient id="hw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1c1546" /><stop offset="0.6" stopColor="#33276e" /><stop offset="1" stopColor="#241a52" /></linearGradient>
        <linearGradient id="hl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#0f0a2a" /><stop offset="1" stopColor="#2a2060" /></linearGradient>
        <linearGradient id="hr" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stopColor="#0f0a2a" /><stop offset="1" stopColor="#2a2060" /></linearGradient>
        <linearGradient id="hf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5a3a4e" /><stop offset="1" stopColor="#1a1028" /></linearGradient>
        <linearGradient id="dr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5e2740" /><stop offset="0.5" stopColor="#8a3a4c" /><stop offset="1" stopColor="#54233c" /></linearGradient>
        <radialGradient id="slit"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ff9a4a" stopOpacity="0.45" /><stop offset="1" stopColor="#ff7a3a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={360} height={640} fill="#0d0820" />
      <path d={`M0,0 H360 L${R},${T} H${L}Z`} fill="#151036" />
      <path d={`M0,0 L${L},${T} V${B} L0,640Z`} fill="url(#hl)" />
      <path d={`M360,0 L${R},${T} V${B} L360,640Z`} fill="url(#hr)" />
      <rect x={L} y={T} width={R - L} height={B - T} fill="url(#hw)" />
      {Array.from({length: 11}).map((_, i) => <path key={i} d={`M${L + 12 + i * 21},${T} V${B}`} stroke="#4a3b8c" strokeWidth={7} opacity={0.28} />)}
      {[0.2, 0.45, 0.72].map((k) => <path key={k} d={`M${L * k},${T * k} V${640 - (640 - B) * k}`} stroke="#4a3b8c" strokeWidth={2 + 5 * k} opacity={0.3} />)}
      <path d={`M0,640 L${L},${B} H${R} L360,640Z`} fill="url(#hf)" />
      {[-140, 0, 100, 180, 260, 360, 500].map((x) => <path key={x} d={`M${x},640 L${207 + (x - 180) * 0.42},${B}`} stroke={INK} strokeWidth={1.4} opacity={0.5} />)}
      <path d={`M${L},${B - 13} H${R} V${B} H${L}Z`} fill="#150e34" /><path d={`M0,622 L${L},${B - 13} V${B} L0,640Z`} fill="#0c0722" />
      {/* door */}
      <rect x={140} y={150} width={148} height={302} fill="#1a1138" stroke={INK} strokeWidth={3} />
      <rect x={150} y={160} width={128} height={286} fill="url(#dr)" stroke={INK} strokeWidth={2.4} />
      {[[162, 176, 46, 92], [220, 176, 46, 92], [162, 316, 46, 112], [220, 316, 46, 112]].map(([x, y, w, h], i) => (<g key={i}><rect x={x} y={y} width={w} height={h} fill="#47203a" stroke={INK} strokeWidth={1.4} /><path d={`M${x + 4},${y + h - 4} V${y + 4} H${x + w - 4}`} fill="none" stroke="#b85a62" strokeWidth={1.6} opacity={0.6} /></g>))}
      <circle cx={214} cy={286} r={5} fill="#ffdf9a" stroke={INK} strokeWidth={2} /><circle cx={214} cy={286} r={12} fill="url(#slit)" opacity={flick} />
      <circle cx={264} cy={300} r={6.4} fill="#e0a84a" stroke={INK} strokeWidth={1.8} /><circle cx={262} cy={298} r={2} fill="#fff0c0" />
      {/* light under the door, with someone's feet in it */}
      <ellipse cx={214} cy={470} rx={128} ry={44} fill="url(#slit)" opacity={0.85 * flick} />
      <path d="M150,446 H278 L300,520 H128Z" fill="#ffb45e" opacity={0.3 * flick} /><rect x={150} y={444} width={128} height={6} fill="#ffe6a8" />
      <path d="M182,444 h20 l-4,72 h-28Z M226,444 h20 l12,72 h-28Z" fill="#130a26" opacity={0.92} />
      {/* family photo and coat hook on the side walls */}
      <g transform="translate(300 250)"><path d="M26,-26 L44,-34 V34 L26,24Z" fill="#c98e3e" stroke={INK} strokeWidth={1.6} /><path d="M29,-21 L41,-27 V27 L29,19Z" fill="#3a5a8a" /></g>
    </g>
  );
};

const Bubble: React.FC<{y: number; who: string; lines: string[]}> = ({y, who, lines}) => {
  const h = 38 + lines.length * 32;
  const w = Math.max(...lines.map((l) => l.length)) * 24 + 32;
  const d = `M16,0 H${w - 16} Q${w},0 ${w},16 V${h - 16} Q${w},${h} ${w - 16},${h} H132 L122,${h + 26} L104,${h} H16 Q0,${h} 0,${h - 16} V16 Q0,0 16,0Z`;
  return (<g transform={`translate(${(360 - w) / 2} ${y})`}><path d={d} transform="translate(3 5)" fill="#05030f" opacity={0.6} /><path d={d} fill="#eafcff" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><g fontFamily="PressStart"><text x={16} y={24} fontSize={10} fill="#2a7f9a">{who}</text>{lines.map((l, i) => <text key={l} x={16} y={56 + i * 32} fontSize={24} fill={i ? '#d92a44' : INK}>{l}</text>)}</g></g>);
};

export const Sample: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Tall ui={<Bubble y={66} who="FROM: YOU" lines={["DON'T OPEN", 'THE DOOR']} />}>
      <Hall t={t} />
      <circle cx={150} cy={430} r={190} fill="url(#glow)" opacity={0.55} />
      <At x={84} y={752} s={2.35}>
        <Person who="you" near="hold" f={{wide: 1, brow: 0.1, mouth: 'small', look: 0.7, lit: 1}} breathe={Math.sin(t * 2) * 0.7} lit={1}>
          <g transform="translate(29 47) rotate(12)"><rect x={-5} y={-13} width={11} height={21} rx={2} fill="#1a1238" stroke={INK} strokeWidth={1.3} /><rect x={-5.4} y={-11} width={3} height={17} fill="#c8fbff" /></g>
        </Person>
      </At>
      <Dust t={t} n={26} o={0.5} />
    </Tall>
  );
};

registerRoot(() => <Composition id="ShortSample" component={Sample} durationInFrames={300} fps={60} width={1080} height={1920} />);
