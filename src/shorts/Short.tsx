import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {P} from '../video/engine';

export type ShortProps = {src: string; from: number; to: number; title: string[]; cover?: string[]};

export const SHORTS: Record<string, ShortProps> = {
  ShortBank: {src: 'shorts/bank.mp4', from: 0, to: 57.8, title: ['WHAT IF YOU', 'COULD SEE', "EVERYONE'S", 'BANK BALANCE...', 'EXCEPT YOUR OWN?']},
  ShortBank2: {src: 'shorts/bank.mp4', from: 98.1, to: 156.5, title: ['WHAT IF YOU', 'COULD SEE', "EVERYONE'S", 'BANK BALANCE...', 'EXCEPT YOUR OWN?']},
  ShortBank3: {src: 'shorts/bank.mp4', from: 289.1, to: 346.6, title: ['WHAT IF YOU', 'COULD SEE', "EVERYONE'S", 'BANK BALANCE...', 'EXCEPT YOUR OWN?']},
  ShortLuck: {src: 'shorts/luck.mp4', from: 0, to: 54.6, title: ['WHAT IF', 'YOUR LUCK', 'DOUBLED', 'EVERY DAY?']},
  ShortNvidia: {src: 'shorts/nvidia.mp4', from: 16.0, to: 70.2, title: ['WHAT IF', 'JENSEN HUANG', 'NEVER CAME', 'BACK?']},
  ShortNpc: {src: 'shorts/npc.mp4', from: 0, to: 57.1, title: ['WHAT IF YOU', 'WERE AN NPC', 'IN GTA 6?']},
};

export const shortFrames = (p: ShortProps) => Math.round((p.to - p.from) * 30);

const Box: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: c}} />
);

/** Vertical 1080×1920 Short: title card on top, the 16:9 clip in a gold frame, a call to action below. */
export const Short: React.FC<ShortProps> = ({src, from, to, title, cover}) => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / 3);
  const total = Math.round((to - from) * 30);
  const progress = Math.min(1, frame / total);
  const bob = step % 8 < 4 ? 0 : 6;
  const fs = title.length > 4 ? 54 : title.length > 3 ? 60 : 66;
  return (
    <AbsoluteFill style={{background: P.plum, fontFamily: 'PressStart'}}>
      {/* checker floor pattern, top and bottom */}
      {Array.from({length: 18}).map((_, i) => (
        <Box key={`a${i}`} x={(i % 9) * 120 + (Math.floor(i / 9) % 2) * 60} y={1700 + Math.floor(i / 9) * 60} w={60} h={60} c="#3B2B3F" />
      ))}
      {/* title */}
      <div style={{position: 'absolute', top: title.length > 4 ? 100 : 120, left: 0, width: 1080, textAlign: 'center'}}>
        {title.map((l, i) => (
          <div
            key={i}
            style={{
              fontSize: fs,
              lineHeight: `${fs + (title.length > 4 ? 30 : 34)}px`,
              color: i === title.length - 1 ? P.gold : P.white,
              textShadow: `6px 6px 0 ${P.outline}, -4px -4px 0 ${P.outline}, 4px -4px 0 ${P.outline}, -4px 4px 0 ${P.outline}`,
            }}
          >
            {l}
          </div>
        ))}
      </div>
      {/* video frame */}
      <Box x={0} y={612} w={1080} h={632} c={P.gold} />
      <Box x={0} y={618} w={1080} h={620} c={P.outline} />
      <div style={{position: 'absolute', left: 0, top: 624, width: 1080, height: 608, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile(src)} trimBefore={Math.round(from * 30)} trimAfter={Math.round(to * 30)} style={{width: 1080, height: 608}} />
      </div>
      {/* progress bar */}
      <Box x={0} y={1244} w={1080} h={14} c={P.outline} />
      {cover ? null : <Box x={0} y={1244} w={Math.round(1080 * progress)} h={14} c={P.gold} />}
      {cover ? (
        <div style={{position: 'absolute', top: 1330, left: 0, width: 1080, textAlign: 'center'}}>
          {cover.map((l, i) => (
            <div
              key={i}
              style={{
                fontSize: Math.min(104, Math.floor(1000 / l.length)),
                lineHeight: '150px',
                color: i === cover.length - 1 ? P.gold : P.white,
                textShadow: `8px 8px 0 ${P.outline}, -5px -5px 0 ${P.outline}, 5px -5px 0 ${P.outline}, -5px 5px 0 ${P.outline}`,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      ) : null}
      {/* call to action */}
      <div
        style={{
          display: cover ? 'none' : 'block',
          position: 'absolute',
          top: 1380 + bob,
          left: 0,
          width: 1080,
          textAlign: 'center',
          fontSize: 44,
          lineHeight: '78px',
          color: P.white,
          textShadow: `5px 5px 0 ${P.outline}`,
        }}
      >
        <div>FULL STORY ON</div>
        <div style={{color: P.gold}}>WHAT IF LAB</div>
      </div>
      <div style={{display: cover ? 'none' : 'block', position: 'absolute', top: 1580, left: 0, width: 1080, textAlign: 'center', fontSize: 30, color: step % 6 < 4 ? '#F4EBD9' : '#8A8494'}}>
        ▼ TAP THE TITLE ▼
      </div>
      {/* scanlines */}
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 2px, transparent 2px, transparent 6px)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
