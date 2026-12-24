import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PunchCtx, W} from './kit';
import {ROWS, type Punch} from './shots';

let prev = 0;
/** Shots with absolute start/end seconds, cut on the spoken words. */
export const CUTS = ROWS.map(([p, C, sfx], i) => {
  const start = typeof p === 'number' ? prev + p : Math.max(0, W.at(p, prev) - (i ? 0.08 : 0));
  prev = start;
  return {start, C, sfx: sfx ?? []};
});
const END = W.duration + 1.2;
export const FULL_FRAMES = Math.round(END * 30);
const isPunch = (x: unknown): x is Punch => Array.isArray(x);
/** A punch-in row keeps playing the shot above it (same clock, same length) from closer. */
const SHOTS = CUTS.map((c, i) => {
  let b = i;
  while (isPunch(CUTS[b].C)) b--;
  let n = b + 1;
  while (n < CUTS.length && isPunch(CUTS[n].C)) n++;
  const C = CUTS[b].C as Exclude<(typeof c)['C'], Punch>;
  return {start: c.start, sfx: c.sfx, C, punch: (isPunch(c.C) ? c.C : [1, 320, 180]) as Punch, base: CUTS[b].start, d: (CUTS[n]?.start ?? END) - CUTS[b].start, end: CUTS[i + 1]?.start ?? END};
});
const at = (p: string | number, start: number) => (typeof p === 'number' ? start + p : W.at(p, start));

export const FullFrank: React.FC<{voice?: string; cuts?: number[]}> = ({voice}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const s = SHOTS.find((x) => t < x.end - 1e-6) ?? SHOTS[SHOTS.length - 1];
  return (
    <AbsoluteFill style={{background: '#0a0620'}}>
      <PunchCtx.Provider value={s.punch}><s.C key={s.base} t={t} u={t - s.base} d={s.d} w={(p) => W.at(p, s.base)} /></PunchCtx.Provider>
      {SHOTS.flatMap(({sfx, start}, i) => sfx.map(([p, f, v, r = 1], k) => <Audio key={`${i}-${k}`} src={staticFile(`sfx/${f.includes('.') ? f : `${f}.mp3`}`)} from={Math.round(at(p, start) * fps)} volume={v * 0.7} playbackRate={r} />))}
      {voice && <Audio src={staticFile(voice)} volume={0.88} />}
    </AbsoluteFill>
  );
};
