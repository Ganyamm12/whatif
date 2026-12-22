import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ItemBox, LOOKS, P, R, Sprite} from '../video/engine';
import {StreetSet} from '../video/sets';

/**
 * "What If Lab" channel branding in the Pixel Quest style.
 * Every asset uses an integer pixel scale: profile 800 px / 50 grid = 16×,
 * watermark 150 px / 50 grid = 3×, banner 2560 px / 320 grid = 8×.
 */

/** The brand mark: a pixel flask of "you"-green liquid under a floating gold "?" item box. 40×44 grid units. */
export const Logo: React.FC<{x: number; y: number}> = ({x, y}) => {
  const cx = 20;
  const cy = 33;
  const r = 10;
  const rows = Array.from({length: 2 * r + 3}).map((_, i) => {
    const yy = cy - r - 1 + i;
    const d = Math.abs(yy - cy);
    const half = d <= r + 1 ? Math.round(Math.sqrt(Math.max(0, (r + 1) * (r + 1) - d * d))) : 0;
    const inner = d <= r ? Math.round(Math.sqrt(Math.max(0, r * r - d * d))) : 0;
    return {yy, half, inner};
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <ItemBox cx={cx} y={0} text="?" icon="none" />
      {/* neck + rim */}
      <R x={13} y={16} w={14} h={4} c={P.outline} />
      <R x={14} y={17} w={12} h={2} c={P.metal} />
      <R x={15} y={19} w={10} h={6} c={P.outline} />
      <R x={16} y={19} w={8} h={6} c="#DFF4F7" />
      {/* round body: outline, glass, liquid */}
      {rows.map(({yy, half}) => (half > 0 ? <R key={`o${yy}`} x={cx - half} y={yy} w={half * 2} h={1} c={P.outline} /> : null))}
      {rows.map(({yy, inner}) =>
        inner > 0 ? <R key={`g${yy}`} x={cx - inner} y={yy} w={inner * 2} h={1} c={yy >= cy - 2 ? P.green : '#DFF4F7'} /> : null,
      )}
      <R x={cx - 8} y={cy - 2} w={16} h={1} c="#7FD6A0" />
      <R x={cx - 9} y={cy + 4} w={3} h={2} c={P.greenDark} />
      <R x={cx + 3} y={cy + 6} w={6} h={2} c={P.greenDark} />
      {/* glass shine + bubbles */}
      <R x={cx - 6} y={cy - 7} w={2} h={4} c={P.white} />
      <R x={cx + 2} y={cy - 6} w={2} h={2} c={P.white} />
      <R x={cx - 1} y={cy - 9} w={1} h={1} c={P.white} />
      <R x={cx + 4} y={cy + 1} w={2} h={2} c="#BFF0D0" />
      <R x={cx - 3} y={cy + 3} w={1} h={1} c="#BFF0D0" />
    </g>
  );
};

const Sparkle: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <R x={x} y={y - 2} w={1} h={5} c={P.white} />
    <R x={x - 2} y={y} w={5} h={1} c={P.white} />
  </g>
);

const DotGrid: React.FC<{w: number; h: number; step: number}> = ({w, h, step}) => (
  <g>
    <R x={0} y={0} w={w} h={h} c={P.plum} />
    {Array.from({length: Math.ceil(w / step) * Math.ceil(h / step)}).map((_, i) => (
      <R key={i} x={(i % Math.ceil(w / step)) * step + 2} y={Math.floor(i / Math.ceil(w / step)) * step + 2} w={1} h={1} c="#5A3A62" />
    ))}
  </g>
);

const Scan: React.FC<{period: number}> = ({period}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) ${Math.max(1, period / 4)}px, transparent ${Math.max(1, period / 4)}px, transparent ${period}px)`,
    }}
  />
);

/** Profile picture 800×800 (YouTube crops it to a circle). */
export const ProfilePic: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: P.plum}}>
    <svg width={800} height={800} viewBox="0 0 50 50" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      <DotGrid w={50} h={50} step={5} />
      <Logo x={5} y={4} />
      <Sparkle x={9} y={24} />
      <Sparkle x={41} y={22} />
    </svg>
    <Scan period={16} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 120px rgba(20,8,24,0.55)'}} />
  </AbsoluteFill>
);

/** Video watermark 150×150, transparent background. */
export const Watermark: React.FC = () => (
  <AbsoluteFill>
    <svg width={150} height={150} viewBox="0 0 50 50" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      <Logo x={5} y={4} />
    </svg>
  </AbsoluteFill>
);

/** Channel banner 2560×1440. Text + logo stay inside YouTube's 1546×423 safe area (grid x 64–256, y 64–116). */
export const Banner: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: P.night}}>
    <svg width={2560} height={1440} viewBox="0 0 320 180" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      <g transform="translate(0 -18)">
        <StreetSet t={0} night />
      </g>
      {Array.from({length: 26}).map((_, i) => (
        <R key={i} x={(i * 53) % 320} y={(i * 31) % 60} w={1} h={1} c={P.white} o={i % 3 ? 0.5 : 1} />
      ))}
      {/* dark band behind the safe area so the title reads on every device */}
      <R x={58} y={62} w={204} h={56} c={P.outline} o={0.82} />
      <R x={58} y={62} w={204} h={1} c={P.goldDark} />
      <R x={58} y={117} w={204} h={1} c={P.goldDark} />
      {/* characters from the first video, in the desktop strip outside the safe area */}
      <Sprite x={26} y={112} look={LOOKS.man} eye="open" mouth="smile" />
      <ItemBox cx={30} y={66} text="$4,212" />
      <Sprite x={294} y={112} flip look={LOOKS.hollis} eye="open" mouth="smile" />
      <ItemBox cx={290} y={66} text="$3.1M" />
      {/* safe area: logo + name + tagline */}
      <Logo x={68} y={66} />
      <g fontFamily="PressStart">
        <text x={113} y={92} fontSize={13} fill={P.outline} stroke={P.outline} strokeWidth={3}>
          WHAT IF LAB
        </text>
        <text x={111} y={90} fontSize={13} fill={P.gold} stroke={P.outline} strokeWidth={3} paintOrder="stroke">
          WHAT IF LAB
        </text>
        <text x={112} y={106} fontSize={6} fill={P.white}>
          ONE POWER. ONE PRICE.
        </text>
      </g>
      <Sparkle x={108} y={70} />
      <Sparkle x={254} y={74} />
    </svg>
    <Scan period={8} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 300px rgba(20,8,24,0.55)'}} />
  </AbsoluteFill>
);

