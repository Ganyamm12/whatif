import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {B, sfx, VoiceAndRoom} from './shared';

/**
 * STYLE C — "Swiss Pop": kinetic typography + faceless transit-sign pictograms.
 * Flat primaries on warm off-white, a visible grid, hard colour-panel wipes,
 * smooth spring motion at full frame rate, and an odometer that rolls the number.
 */

const S = {
  paper: '#F1EDE4',
  grid: '#E2DCCF',
  ink: '#121212',
  blue: '#1F3FBF',
  red: '#E63B2E',
  yellow: '#F6C21C',
  grey: '#9A958C',
  white: '#FFFFFF',
};

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const prog = (t: number, at: number, dur = 0.35) =>
  interpolate(t, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE});

/** One kinetic word/line that slides up out of a mask when it is spoken. */
const Line: React.FC<{t: number; at: number; size: number; color: string; children: React.ReactNode; style?: React.CSSProperties}> = ({
  t,
  at,
  size,
  color,
  children,
  style,
}) => {
  const p = prog(t, at, 0.4);
  return (
    <div style={{overflow: 'hidden', lineHeight: 0.95, paddingBottom: size * 0.06, ...style}}>
      <div
        style={{
          fontFamily: 'ArchivoBlack',
          fontSize: size,
          color,
          letterSpacing: -size * 0.03,
          translate: `0 ${(1 - p) * 110}%`,
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Faceless pictogram figure. `look` slides the eye-bar from right (1) to left (-1). */
const Figure: React.FC<{color: string; look?: number; tilt?: number; squash?: number}> = ({color, look = 1, tilt = 0, squash = 1}) => (
  <g transform={`scale(${squash} 1)`}>
    <rect x={-46} y={-100} width={38} height={100} rx={19} fill={color} />
    <rect x={8} y={-100} width={38} height={100} rx={19} fill={color} />
    <rect x={-58} y={-250} width={116} height={170} rx={46} fill={color} />
    <g transform={`rotate(${tilt} 0 -250)`}>
      <circle cx={0} cy={-312} r={50} fill={color} />
      <rect x={-13 + look * 22} y={-320} width={26} height={9} rx={4.5} fill={S.paper} opacity={Math.abs(look) > 0.15 ? 1 : 0} />
    </g>
  </g>
);

/** Odometer column for one digit place; `value` is continuous. */
const Roller: React.FC<{value: number; place: number; size: number}> = ({value, place, size}) => {
  // Real odometer behaviour: a column only turns while the column to its right rolls over.
  const unit = Math.pow(10, place);
  const whole = Math.floor(value / unit);
  const rem = value - whole * unit;
  const pos = (whole % 10) + (unit === 1 ? rem : Math.max(0, rem - (unit - 1)));
  return (
    <span style={{display: 'inline-block', height: size * 1.05, overflow: 'hidden', verticalAlign: 'top'}}>
      <span style={{display: 'block', translate: `0 ${-pos * size * 1.05}px`}}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => (
          <span key={i} style={{display: 'block', height: size * 1.05, lineHeight: `${size * 1.05}px`}}>
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

/** Hard panel wipe that reveals a scene from the right. */
const Wipe: React.FC<{t: number; at: number; children: React.ReactNode; from?: 'right' | 'bottom'}> = ({t, at, children, from = 'right'}) => {
  const p = prog(t, at - 0.12, 0.3);
  if (p <= 0) return null;
  const clip = from === 'right' ? `inset(0 0 0 ${(1 - p) * 100}%)` : `inset(${(1 - p) * 100}% 0 0 0)`;
  return <AbsoluteFill style={{clipPath: clip}}>{children}</AbsoluteFill>;
};

const Grid: React.FC<{color: string}> = ({color}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `linear-gradient(${color} 2px, transparent 2px), linear-gradient(90deg, ${color} 2px, transparent 2px)`,
      backgroundSize: '160px 160px',
      backgroundPosition: '-2px -2px',
    }}
  />
);

const Tag: React.FC<{text: string; w: number; fontSize: number}> = ({text, w, fontSize}) => (
  <g>
    <path d={`M ${-w / 2 + 60} -80 L ${w / 2} -80 L ${w / 2} 80 L ${-w / 2 + 60} 80 L ${-w / 2} 0 Z`} fill={S.red} />
    <circle cx={-w / 2 + 52} cy={0} r={13} fill={S.paper} />
    <text x={30} y={fontSize * 0.36} textAnchor="middle" fontFamily="ArchivoBlack" fontSize={fontSize} fill={S.white}>
      {text}
    </text>
  </g>
);

export const SwissPop: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const nod = Math.sin(t * 2.2) * 9 + 6;
  const look = interpolate(t, [B.turn, B.turn + 0.45], [1, -1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE});
  const squash = 1 - 0.18 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - B.turn) / 0.45)));

  const tagUp = prog(t, B.float, 0.7);
  const stringP = prog(t, B.priceTag, 0.5);
  const valueC =
    t < B.twoHundred ? 4000 : 4000 + 212 * interpolate(t, [B.twoHundred, B.dollars], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const landed = prog(t, B.dollars, 0.3);

  const bl = t - B.blink;
  const lid = bl < 0 ? 0 : bl < 0.22 ? prog(t, B.blink, 0.22) : bl < 0.4 ? 1 : 1 - prog(t, B.blink + 0.4, 0.3);
  const stillPop = prog(t, B.still, 0.3);

  const ticks = Array.from({length: 12}).map((_, i) => B.twoHundred + i * 0.095);

  return (
    <AbsoluteFill style={{backgroundColor: S.paper}}>
      {/* SHOT 1 — the queue, with kinetic captions */}
      <AbsoluteFill>
        <Grid color={S.grid} />
        <div style={{position: 'absolute', left: 120, top: 150}}>
          <Line t={t} at={0.73} size={150} color={S.ink}>
            IN LINE
          </Line>
          <Line t={t} at={B.coffee} size={150} color={S.blue}>
            FOR COFFEE.
          </Line>
          <div style={{display: 'flex', marginTop: 20}}>
            {'HALF ASLEEP'.split('').map((ch, i) => (
              <div key={i} style={{rotate: `${Math.max(0, t - B.asleep - i * 0.05) * (i % 2 ? 7 : 4)}deg`, transformOrigin: 'bottom left'}}>
                <Line t={t} at={B.asleep + i * 0.03} size={96} color={S.grey}>
                  {ch === ' ' ? ' ' : ch}
                </Line>
              </div>
            ))}
          </div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={0} y={900} width={1920} height={14} fill={S.ink} />
          <g transform="translate(1640 900)">
            <Figure color={S.grey} look={-1} />
          </g>
          <rect x={1480} y={640} width={360} height={260} fill={S.blue} />
          <rect x={1480} y={640} width={360} height={26} fill={S.ink} />
          <g transform="translate(1290 900)">
            <Figure color={S.blue} look={1} />
          </g>
          <g transform={`translate(${1060 + (1 - prog(t, 0, 0.6)) * 60} 900)`}>
            <Figure color={S.ink} look={1} tilt={nod} />
          </g>
        </svg>
      </AbsoluteFill>

      {/* SHOT 2 — he turns around (red) */}
      <Wipe t={t} at={B.shot2}>
        <AbsoluteFill style={{backgroundColor: S.red}}>
          <Grid color="rgba(255,255,255,0.12)" />
          <div style={{position: 'absolute', left: 120, top: 140}}>
            <Line t={t} at={B.turn} size={170} color={S.paper}>
              TURNS
            </Line>
            <Line t={t} at={B.turn + 0.25} size={170} color={S.ink}>
              AROUND.
            </Line>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g transform="translate(1340 1130) scale(2.2)">
              <Figure color={S.paper} look={look} squash={squash} />
            </g>
          </svg>
        </AbsoluteFill>
      </Wipe>

      {/* SHOT 3 — the tag floats up (blue) */}
      <Wipe t={t} at={B.float} from="bottom">
        <AbsoluteFill style={{backgroundColor: S.blue}}>
          <Grid color="rgba(255,255,255,0.10)" />
          <div style={{position: 'absolute', left: 120, top: 150}}>
            <Line t={t} at={B.priceTag} size={110} color={S.yellow}>
              LIKE A
            </Line>
            <Line t={t} at={B.priceTag + 0.2} size={110} color={S.yellow}>
              PRICE TAG.
            </Line>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g transform="translate(1300 1500) scale(2.4)">
              <Figure color={S.paper} look={-1} />
            </g>
            <line
              x1={1300}
              y1={630}
              x2={1300}
              y2={630 - 250 * stringP}
              stroke={S.paper}
              strokeWidth={8}
              strokeDasharray="18 14"
            />
            <g transform={`translate(1300 ${interpolate(tagUp, [0, 1], [760, 380])}) rotate(${-6 + Math.sin(t * 2.6) * 3}) scale(${tagUp})`}>
              <Tag text={t >= B.number ? '?' : ''} w={420} fontSize={120} />
            </g>
          </svg>
        </AbsoluteFill>
      </Wipe>

      {/* SHOT 4 — the number, as an odometer (yellow) */}
      <Wipe t={t} at={B.four}>
        <AbsoluteFill style={{backgroundColor: S.yellow, justifyContent: 'center', alignItems: 'center'}}>
          <div style={{position: 'absolute', left: 120, top: 120, fontFamily: 'ArchivoBlack', fontSize: 52, color: S.ink, letterSpacing: 2}}>
            ABOVE HIS HEAD
          </div>
          <div style={{fontFamily: 'ArchivoBlack', fontSize: 330, lineHeight: `${330 * 1.05}px`, height: 330 * 1.05, overflow: 'hidden', color: S.ink, letterSpacing: -10, display: 'flex', scale: interpolate(prog(t, B.four, 0.4), [0, 1], [0.85, 1])}}>
            <span style={{display: 'inline-block', height: 330 * 1.05}}>$4,</span>
            <Roller value={valueC} place={2} size={330} />
            <Roller value={valueC} place={1} size={330} />
            <Roller value={valueC} place={0} size={330} />
          </div>
          <div style={{position: 'absolute', left: 340, right: 340, bottom: 250, height: 26, backgroundColor: S.red, scale: `${landed} 1`, transformOrigin: 'left'}} />
        </AbsoluteFill>
      </Wipe>

      {/* SHOT 5 — after the blink, it's still there */}
      {t >= B.blink + 0.2 ? (
        <AbsoluteFill style={{backgroundColor: S.paper}}>
          <Grid color={S.grid} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <rect x={0} y={960} width={1920} height={14} fill={S.ink} />
            <g transform="translate(620 960) scale(1.35)">
              <Figure color={S.blue} look={-1} />
            </g>
            <line x1={620} y1={470} x2={620} y2={360} stroke={S.ink} strokeWidth={6} strokeDasharray="14 10" />
            <g transform={`translate(620 ${290 - stillPop * (1 - stillPop) * 120}) rotate(${-4 + Math.sin(t * 3) * 2})`}>
              <Tag text="$4,212" w={520} fontSize={96} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: 1040, top: 330}}>
            <Line t={t} at={B.still} size={190} color={S.ink}>
              STILL
            </Line>
            <Line t={t} at={B.still + 0.22} size={190} color={S.red}>
              THERE.
            </Line>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Blink — black shutters */}
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 540 * lid, backgroundColor: S.ink}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 540 * lid, backgroundColor: S.ink}} />
      </AbsoluteFill>

      {/* Sound effects, matched to what happens on screen */}
      <VoiceAndRoom roomVolume={0.12} />
      <Audio name="IN LINE" src={sfx('hover-tick.mp3')} from={Math.round(0.73 * fps)} volume={0.5} />
      <Audio name="FOR COFFEE" src={sfx('hover-tick.mp3')} from={Math.round(B.coffee * fps)} volume={0.5} />
      <Audio name="HALF ASLEEP (letters droop)" src={sfx('minimize-006.mp3')} from={Math.round(B.asleep * fps)} volume={0.45} />
      <Audio name="Red panel wipe" src={sfx('whoosh-fast.wav')} from={Math.round((B.shot2 - 0.15) * fps)} volume={0.45} />
      <Audio name="He turns" src={sfx('whoosh-soft.wav')} from={Math.round(B.turn * fps)} volume={0.35} />
      <Audio name="Blue panel wipe" src={sfx('whoosh-fast.wav')} from={Math.round((B.float - 0.15) * fps)} volume={0.45} />
      <Audio name="Tag pops up" src={sfx('maximize-001.mp3')} from={Math.round(B.float * fps)} volume={0.6} />
      <Audio name="PRICE TAG words" src={sfx('hover-tick.mp3')} from={Math.round(B.priceTag * fps)} volume={0.5} />
      <Audio name="? on tag" src={sfx('switch-on.mp3')} from={Math.round(B.number * fps)} volume={0.5} />
      <Audio name="Yellow panel wipe" src={sfx('whoosh-fast.wav')} from={Math.round((B.four - 0.15) * fps)} volume={0.5} />
      {ticks.map((at, i) => (
        <Audio key={i} name={`Odometer tick ${i + 1}`} src={sfx('hover-tick.mp3')} from={Math.round(at * fps)} volume={0.4} playbackRate={1 + i * 0.03} />
      ))}
      <Audio name="Number lands (ding)" src={sfx('confirmation-001.mp3')} from={Math.round(B.dollars * fps)} volume={0.7} />
      <Audio name="Shutters close" src={sfx('switch-off.mp3')} from={Math.round(B.blink * fps)} volume={0.7} />
      <Audio name="Shutters open" src={sfx('switch-on.mp3')} from={Math.round((B.blink + 0.4) * fps)} volume={0.7} />
      <Audio name="STILL THERE pop" src={sfx('maximize-001.mp3')} from={Math.round(B.still * fps)} volume={0.6} />
    </AbsoluteFill>
  );
};
