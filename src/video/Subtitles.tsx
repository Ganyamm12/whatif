import type {Caption} from '@remotion/captions';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import data from './captions.json';
import {P, R, Stage} from './engine';

/**
 * Pixel-Quest subtitles: an RPG dialog box at the bottom of the screen.
 * Captions are generated from the word timings by scripts/make_captions.py
 * (src/video/captions.json), so they are data-driven and not editable in Studio's Caption editor.
 */
const CAPS = data as Caption[];

type Page = {start: number; end: number; words: {text: string; start: number}[]};

const PAGES: Page[] = (() => {
  const pages: Page[] = [];
  let cur: Page['words'] = [];
  let lastEnd = 0;
  for (const c of CAPS) {
    cur.push({text: c.text.trim().toUpperCase(), start: c.startMs / 1000});
    lastEnd = c.endMs / 1000;
    if (c.pageBreakAfter) {
      pages.push({start: cur[0].start, end: lastEnd + 0.7, words: cur});
      cur = [];
    }
  }
  // A page stays up until the next one starts (or 0.7 s after its last word).
  for (let i = 0; i < pages.length - 1; i++) pages[i].end = Math.min(pages[i].end, pages[i + 1].start);
  return pages;
})();

const CH = 8; // Press Start 2P advance at 8 grid px
const Y = 156;

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (Math.floor(frame / 3) * 3) / fps; // stepped at 10 fps like everything else
  const page = PAGES.find((p) => t >= p.start && t < p.end);
  if (!page) return null;
  const line = page.words.map((w) => w.text).join(' ');
  const w = line.length * CH + 16;
  const x = Math.round(160 - w / 2);
  const step = Math.floor(frame / 3);
  let col = 0;
  return (
    <Stage>
      <R x={x - 1} y={Y - 1} w={w + 2} h={20} c={P.outline} />
      <R x={x} y={Y} w={w} h={18} c={P.gold} />
      <R x={x + 1} y={Y + 1} w={w - 2} h={16} c={P.goldDark} />
      <R x={x + 2} y={Y + 2} w={w - 4} h={14} c={P.outline} />
      {page.words.map((word, i) => {
        const next = page.words[i + 1]?.start ?? page.end;
        const active = t >= word.start && t < next;
        const said = t >= word.start;
        const cx = x + 8 + col * CH;
        col += word.text.length + 1;
        return (
          <text key={i} x={cx} y={Y + 13} fontFamily="PressStart" fontSize={CH} fill={active ? P.gold : said ? P.white : '#A89C8C'}>
            {word.text}
          </text>
        );
      })}
      {step % 6 < 3 ? (
        <>
          <R x={x + w - 7} y={Y + 13} w={3} h={1} c={P.gold} />
          <R x={x + w - 6} y={Y + 14} w={1} h={1} c={P.gold} />
        </>
      ) : null}
    </Stage>
  );
};
