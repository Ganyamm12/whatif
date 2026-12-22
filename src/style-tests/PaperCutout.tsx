import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {B, sfx, VoiceAndRoom} from './shared';

/**
 * STYLE A — "Paper Cutout": stop-motion collage. Everything is cut paper with grain,
 * rough edges and real drop shadows, animated "on twos" (12 fps) with hand-placed jitter.
 * Warm kraft / mustard / teal / terracotta palette.
 */

const STEP = 2.5; // 30 fps / 2.5 = 12 fps stop-motion

const C = {
  wall: '#D9B38C',
  stripe: '#CDA57C',
  floor: '#8C5A3C',
  plank: '#7A4D33',
  board: '#34503F',
  chalk: '#F3E7CF',
  counterTop: '#D9774F',
  counter: '#B4533A',
  machine: '#A9B2B7',
  machineDark: '#59636A',
  skin: '#E8B98F',
  skin2: '#C98F66',
  cheek: '#E58E7A',
  ink: '#2A1F1A',
  mustard: '#E6B43C',
  teal: '#2E7C78',
  cream: '#FFF6E5',
  tag: '#EAD3A0',
  string: '#7A4D33',
  pants: '#3B3A4A',
};

const ease = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3);

/** Small per-step jitter so pieces feel hand-placed each frame. */
const jit = (step: number, seed: string, amt: number) => (random(`${seed}-${step}`) - 0.5) * 2 * amt;

const PaperFilters: React.FC = () => (
  <defs>
    <filter id="paper" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="warp" />
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" xChannelSelector="R" yChannelSelector="G" result="rough" />
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="grain" />
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 -1.4 0.75" result="grainA" />
      <feComposite in="grainA" in2="rough" operator="in" result="speckle" />
      <feMerge result="textured">
        <feMergeNode in="rough" />
        <feMergeNode in="speckle" />
      </feMerge>
      <feDropShadow in="textured" dx="5" dy="8" stdDeviation="5" floodColor="#2A1608" floodOpacity="0.35" />
    </filter>
    <filter id="lift">
      <feDropShadow dx="2" dy="4" stdDeviation="2.5" floodColor="#2A1608" floodOpacity="0.35" />
    </filter>
  </defs>
);

type Eyes = 'sleepy' | 'open' | 'wide';

/** A paper puppet seen in profile, facing right, origin at the feet. */
const Puppet: React.FC<{
  coat: string;
  hair: string;
  eyes: Eyes;
  tall?: number;
  mouth?: 'flat' | 'smile';
}> = ({coat, hair, eyes, tall = 1, mouth = 'flat'}) => (
  <g filter="url(#paper)">
    <g transform={`scale(1 ${tall})`}>
      <rect x={-42} y={-160} width={34} height={160} rx={10} fill={C.pants} filter="url(#lift)" />
      <rect x={6} y={-160} width={34} height={160} rx={10} fill={C.pants} filter="url(#lift)" />
      <ellipse cx={-18} cy={-4} rx={34} ry={14} fill={C.ink} />
      <ellipse cx={30} cy={-4} rx={34} ry={14} fill={C.ink} />
      <path d="M -72 -150 L 72 -150 L 62 -330 Q 0 -360 -62 -330 Z" fill={coat} filter="url(#lift)" />
      <rect x={-14} y={-372} width={30} height={40} fill={C.skin2} />
    </g>
    <g transform={`translate(0 ${-410 * tall + 410})`}>
      <circle cx={0} cy={-410} r={64} fill={C.skin} filter="url(#lift)" />
      <circle cx={60} cy={-402} r={13} fill={C.skin} />
      <path d={`M -66 -420 Q -60 -490 10 -482 Q 62 -476 58 -440 Q 20 -452 -10 -436 L -30 -380 Q -70 -390 -66 -420 Z`} fill={hair} filter="url(#lift)" />
      <circle cx={18} cy={-388} r={11} fill={C.cheek} opacity={0.7} />
      {eyes === 'sleepy' ? (
        <path d="M 22 -416 Q 32 -408 42 -416" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <circle cx={33} cy={-418} r={eyes === 'wide' ? 9 : 7} fill={C.ink} />
      )}
      {mouth === 'smile' ? (
        <path d="M 26 -378 Q 40 -368 50 -380" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M 30 -376 L 48 -378" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      )}
    </g>
    <path d="M 30 -320 Q 80 -250 60 -170" stroke={coat} strokeWidth={34} fill="none" strokeLinecap="round" filter="url(#lift)" />
  </g>
);

/** A single cut-paper letter that "slaps" onto the tag. */
const Scrap: React.FC<{ch: string; x: number; t: number; at: number; step: number; fill: string}> = ({ch, x, t, at, step, fill}) => {
  if (t < at) return null;
  const age = t - at;
  const s = age < 0.09 ? 1.45 : age < 0.18 ? 1.12 : 1;
  const rot = (random(`rot-${ch}-${x}`) - 0.5) * 14 + jit(step, `s${x}`, 0.8);
  return (
    <g transform={`translate(${x} 0) rotate(${rot}) scale(${s})`} filter="url(#lift)">
      <rect x={-30} y={-48} width={60} height={92} rx={4} fill={fill} />
      <text x={0} y={28} textAnchor="middle" fontFamily="Marker" fontSize={74} fill={C.ink}>
        {ch}
      </text>
    </g>
  );
};

export const PaperCutout: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = Math.floor(frame / STEP);
  const t = (step * STEP) / fps; // stop-motion time

  // Camera: one shot per beat, slow stepped push inside each shot.
  const shots = [
    {from: 0, s: 1, cx: 960, cy: 540, push: 0.06},
    {from: B.shot2, s: 1.55, cx: 1010, cy: 560, push: 0.05},
    {from: B.float, s: 1.3, cx: 1000, cy: 420, push: 0.05},
    {from: B.four, s: 2.25, cx: 1000, cy: 250, push: 0.06},
    {from: B.blink, s: 1.3, cx: 1000, cy: 430, push: 0.03},
  ];
  const shot = [...shots].reverse().find((sh) => t >= sh.from)!;
  const camS = shot.s * (1 + shot.push * Math.min(1, (t - shot.from) / 3));
  const shake = {x: jit(step, 'camx', 1.5), y: jit(step, 'camy', 1.5)};

  // Man turns: paper puppet flip (squash to 0, swap facing, unsquash).
  const turnP = Math.min(1, Math.max(0, (t - B.turn) / 0.5));
  const facingLeft = turnP >= 0.5;
  const flipScale = Math.max(0.08, Math.abs(1 - 2 * turnP)) * (facingLeft ? -1 : 1);

  // Tag floats up from behind his head, then bobs.
  const rise = ease((t - B.float) / 0.8);
  const tagY = 470 - 230 * rise + Math.sin(t * 3.2) * 8;
  const tagVisible = t >= B.float;
  const stringP = ease((t - B.priceTag) / 0.5);
  const stillBob = t >= B.still ? Math.sin((t - B.still) * 18) * Math.max(0, 1 - (t - B.still) * 1.6) * 14 : 0;

  // Blink: two paper eyelids slide in and out.
  const bl = t - B.blink;
  const lid = bl < 0 ? 0 : bl < 0.25 ? ease(bl / 0.25) : bl < 0.4 ? 1 : bl < 0.7 ? 1 - ease((bl - 0.4) / 0.3) : 0;

  // Sleepy "z" scraps over your head during the first shot.
  const zs = [0, 1, 2].map((i) => {
    const zt = (t + i * 0.9) % 2.7;
    return {x: 560 + zt * 40, y: 430 - zt * 70, o: t < B.shot2 ? Math.min(1, zt * 2) * (1 - zt / 2.7) : 0, i};
  });
  const steam = [0, 1, 2, 3].map((i) => {
    const st = (t * 0.8 + i * 0.25) % 1;
    return {x: 1420 + Math.sin((st + i) * 6) * 14, y: 420 - st * 160, r: 16 + st * 18, o: 1 - st};
  });

  return (
    <AbsoluteFill style={{backgroundColor: C.wall}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <PaperFilters />
        <g
          transform={`translate(${960 + shake.x} ${540 + shake.y}) scale(${camS}) translate(${-shot.cx} ${-shot.cy})`}
        >
          {/* Wall */}
          <rect x={-400} y={-400} width={2720} height={1400} fill={C.wall} />
          {Array.from({length: 22}).map((_, i) => (
            <rect key={i} x={-400 + i * 130} y={-400} width={62} height={1300} fill={C.stripe} />
          ))}
          {/* Lamps */}
          {[620, 1150].map((x) => (
            <g key={x} filter="url(#paper)">
              <rect x={x - 3} y={-400} width={6} height={520} fill={C.ink} />
              <path d={`M ${x - 70} 190 L ${x + 70} 190 L ${x + 34} 110 L ${x - 34} 110 Z`} fill={C.mustard} />
            </g>
          ))}
          {/* Menu board */}
          <g filter="url(#paper)" transform={`rotate(${-1.5 + jit(step, 'board', 0.3)} 1500 260)`}>
            <rect x={1240} y={110} width={540} height={300} rx={10} fill={C.board} />
            <text x={1510} y={190} textAnchor="middle" fontFamily="Marker" fontSize={64} fill={C.chalk}>
              MENU
            </text>
            {[240, 290, 340].map((y, i) => (
              <g key={y}>
                <rect x={1290} y={y} width={260 - i * 40} height={14} rx={7} fill={C.chalk} opacity={0.85} />
                <rect x={1640} y={y} width={80} height={14} rx={7} fill={C.chalk} opacity={0.85} />
              </g>
            ))}
          </g>
          {/* Floor */}
          <rect x={-400} y={900} width={2720} height={400} fill={C.floor} filter="url(#paper)" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={-400 + i * 240} y={900} width={8} height={400} fill={C.plank} />
          ))}
          {/* Barista behind the counter, facing left */}
          <g transform={`translate(${1720 + jit(step, 'bar', 1.2)} 900) scale(-1 1)`}>
            <Puppet coat={C.mustard} hair="#5B3A2A" eyes="open" mouth="smile" />
          </g>
          {/* Espresso machine + steam */}
          <g filter="url(#paper)">
            <rect x={1330} y={430} width={190} height={160} rx={14} fill={C.machine} />
            <rect x={1360} y={460} width={130} height={40} rx={8} fill={C.machineDark} />
            <rect x={1405} y={500} width={40} height={50} fill={C.machineDark} />
          </g>
          {steam.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={C.cream} opacity={p.o * 0.85} filter="url(#lift)" />
          ))}
          {/* Counter */}
          <g filter="url(#paper)">
            <rect x={1240} y={600} width={700} height={300} fill={C.counter} />
            <rect x={1220} y={580} width={740} height={40} rx={8} fill={C.counterTop} />
            <rect x={1580} y={530} width={56} height={52} rx={6} fill={C.cream} />
            <rect x={1660} y={540} width={50} height={42} rx={6} fill={C.teal} />
          </g>
          {/* You (sleepy), foreground left */}
          <g transform={`translate(${520 + jit(step, 'you', 1.5)} ${910 + Math.round(Math.sin(t * 1.6) * 4)}) rotate(${-2 + jit(step, 'youR', 0.6)})`}>
            <Puppet coat={C.mustard} hair="#3B2A20" eyes={t > B.blink + 0.7 ? 'wide' : 'sleepy'} />
          </g>
          {zs.map((z) => (
            <text
              key={z.i}
              x={z.x}
              y={z.y}
              fontFamily="Marker"
              fontSize={54}
              fill={C.cream}
              stroke={C.ink}
              strokeWidth={2}
              opacity={z.o}
              filter="url(#lift)"
            >
              z
            </text>
          ))}
          {/* The man in front of you */}
          <g transform={`translate(${1000 + jit(step, 'man', 1.5)} 900) scale(${flipScale} 1)`}>
            <Puppet coat={C.teal} hair={C.ink} eyes="open" tall={1.08} mouth={facingLeft ? 'smile' : 'flat'} />
          </g>
          {/* The floating price tag */}
          {tagVisible ? (
            <g transform={`translate(${1000 + jit(step, 'tagx', 2)} ${tagY + stillBob}) rotate(${jit(step, 'tagr', 1.2) - 3})`}>
              <path
                d={`M -40 -70 C -60 ${-140 - 40 * stringP} 30 ${-150 - 60 * stringP} 10 ${-70 - 160 * stringP}`}
                stroke={C.string}
                strokeWidth={6}
                fill="none"
                strokeDasharray={400}
                strokeDashoffset={400 * (1 - stringP)}
                strokeLinecap="round"
              />
              <g filter="url(#paper)">
                <path d="M -200 -80 L 160 -80 Q 210 -80 220 -40 L 220 40 Q 210 80 160 80 L -200 80 Q -220 80 -220 60 L -220 -60 Q -220 -80 -200 -80 Z" fill={C.tag} />
                <circle cx={-170} cy={-40} r={14} fill={C.wall} />
              </g>
              {t >= B.number && t < B.four ? (
                <Scrap ch="?" x={20} t={t} at={B.number} step={step} fill={C.cream} />
              ) : null}
              <Scrap ch="$" x={-120} t={t} at={B.four} step={step} fill={C.cream} />
              <Scrap ch="4" x={-55} t={t} at={B.four + 0.17} step={step} fill={C.mustard} />
              <Scrap ch="," x={0} t={t} at={B.twoHundred} step={step} fill={C.cream} />
              <Scrap ch="2" x={55} t={t} at={B.twoHundred + 0.2} step={step} fill="#E58E7A" />
              <Scrap ch="1" x={115} t={t} at={B.twelve} step={step} fill={C.cream} />
              <Scrap ch="2" x={175} t={t} at={B.twelve + 0.25} step={step} fill="#8FC1B5" />
            </g>
          ) : null}
        </g>
        {/* Paper eyelids for the blink */}
        <g filter="url(#paper)">
          <path d={`M -50 -1200 L 1970 -1200 L 1970 ${-150 + 690 * lid} Q 960 ${50 + 690 * lid} -50 ${-150 + 690 * lid} Z`} fill={C.skin} />
          <path d={`M -50 2200 L 1970 2200 L 1970 ${1230 - 690 * lid} Q 960 ${1030 - 690 * lid} -50 ${1230 - 690 * lid} Z`} fill={C.skin} />
        </g>
        {lid > 0 ? (
          <g stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round">
            <path d={`M -50 ${-150 + 690 * lid} Q 960 ${50 + 690 * lid} 1970 ${-150 + 690 * lid}`} />
            {lid > 0.9
              ? [480, 720, 960, 1200, 1440].map((x) => <path key={x} d={`M ${x} ${640} L ${x + (x - 960) * 0.06} ${700}`} strokeWidth={10} />)
              : null}
          </g>
        ) : null}
      </svg>
      {/* Sound effects, matched to what happens on screen */}
      <VoiceAndRoom roomVolume={0.16} />
      <Audio name="Cup clink" src={sfx('impact-glass-light-000.mp3')} from={Math.round(0.6 * fps)} volume={0.35} />
      <Audio name="Cut to the man" src={sfx('whoosh-soft.wav')} from={Math.round((B.shot2 - 0.25) * fps)} volume={0.3} />
      <Audio name="He turns (cloth)" src={sfx('cloth-2.mp3')} from={Math.round(B.turn * fps)} volume={0.8} />
      <Audio name="Puppet flip" src={sfx('book-flip-3.mp3')} from={Math.round((B.turn + 0.2) * fps)} volume={0.9} />
      <Audio name="Tag floats up" src={sfx('book-flip-1.mp3')} from={Math.round(B.float * fps)} volume={0.6} />
      <Audio name="Tag float whoosh" src={sfx('whoosh-soft.wav')} from={Math.round(B.float * fps)} volume={0.35} />
      <Audio name="String unrolls" src={sfx('card-slide-2.mp3')} from={Math.round(B.priceTag * fps)} volume={0.6} />
      <Audio name="? sticker" src={sfx('card-place-1.mp3')} from={Math.round(B.number * fps)} volume={0.7} />
      <Audio name="$ sticker" src={sfx('impact-wood-light-002.mp3')} from={Math.round(B.four * fps)} volume={0.42} />
      <Audio name="4 sticker" src={sfx('impact-wood-light-002.mp3')} from={Math.round((B.four + 0.17) * fps)} volume={0.42} playbackRate={1.1} />
      <Audio name=", sticker" src={sfx('impact-wood-light-002.mp3')} from={Math.round(B.twoHundred * fps)} volume={0.42} playbackRate={1.2} />
      <Audio name="2 sticker" src={sfx('impact-wood-light-002.mp3')} from={Math.round((B.twoHundred + 0.2) * fps)} volume={0.42} />
      <Audio name="1 sticker" src={sfx('impact-wood-light-002.mp3')} from={Math.round(B.twelve * fps)} volume={0.42} playbackRate={1.1} />
      <Audio name="2 sticker (last)" src={sfx('impact-wood-light-002.mp3')} from={Math.round((B.twelve + 0.25) * fps)} volume={0.42} playbackRate={0.95} />
      <Audio name="Coins (dollars)" src={sfx('handle-coins-2.mp3')} from={Math.round(B.dollars * fps)} volume={0.9} />
      <Audio name="Eyelids close" src={sfx('card-slide-2.mp3')} from={Math.round(B.blink * fps)} volume={0.45} playbackRate={1.4} />
      <Audio name="Eyelids open" src={sfx('card-slide-2.mp3')} from={Math.round((B.blink + 0.4) * fps)} volume={0.45} playbackRate={1.6} />
      <Audio name="Tag wobble" src={sfx('impact-wood-light-002.mp3')} from={Math.round(B.still * fps)} volume={0.6} playbackRate={0.85} />
    </AbsoluteFill>
  );
};
