// Shared pieces for the batch of six "10x" Shorts.
import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {rnd} from '../frank/FrankSample';
import {pop} from '../frank/kit';
import {INK, type Face} from '../frank/people';
import {GOLD, PF, RED} from './lie';
import {Word} from './sorry';
import {Big} from './text';

export const sin = Math.sin; export const cos = Math.cos;
export const out = Easing.out(Easing.cubic); export const inn = Easing.in(Easing.quad); export const io = Easing.inOut(Easing.cubic);
export type P = {t: number; u: number; d: number};
export type Shot = React.FC<P>;
export type Fx = [number, string, number, number?];
export type Row = [number, Shot, Fx[]?];
/** Top panel with a label and a value; n 0 calm … 3 extreme. */
export const Meter: React.FC<{label: string; v: string; n?: number; u?: number; at?: number}> = ({label, v, n = 0, u = 9, at = 0}) => {const k = u < at ? 0 : Math.max(0, 1 - (u - at) / 0.3); const w = Math.max(178, v.length * 26 + 44); const c = ['#5fe08a', GOLD, '#ff9a4a', RED][n]; return (<g {...PF} transform={`translate(180 72) scale(${1 + 0.22 * k}) rotate(${sin(u * 70) * 3 * k})`} textAnchor="middle"><rect x={-w / 2 + 4} y={-36} width={w} height={80} rx={13} fill="#05030f" opacity={0.5} /><rect x={-w / 2} y={-42} width={w} height={80} rx={13} fill="#1c1236" stroke={c} strokeWidth={5} /><text y={-18} fontSize={11} fill="#d9cfff">{label}</text><text x={2} y={22} fontSize={27} fill={n > 1 ? c : '#fff'}>{v}</text></g>);};
/** Shaking comic word. */
export const Boom: React.FC<{u: number; at?: number; x?: number; y: number; s: number; c?: string; d?: number; r?: number; children: string}> = ({u, at = 0, x = 182, y, s, c = GOLD, d = 9, r = -4, children}) => u < at || u > at + d ? null : <g transform={`translate(${x + sin(u * 80) * s * 0.06 * Math.exp(-(u - at) * 3)} ${y}) rotate(${r}) scale(${pop(u, at)})`}><Word x={0} y={0} s={s} c={c}>{children}</Word></g>;
/** Comic impact star. */
export const Star: React.FC<{u: number; at?: number; x: number; y: number; r: number; c?: string}> = ({u, at = 0, x, y, r, c = '#fff2a8'}) => {const k = (u - at) / 0.5; if (k < 0 || k > 1) return null; const q = r * (0.5 + 0.5 * out(Math.min(1, k * 3))); const p = Array.from({length: 24}).map((_, i) => {const a = (i / 24) * Math.PI * 2; const z = i % 2 ? 0.55 : 0.85 + rnd(i) * 0.35; return `${cos(a) * q * z},${sin(a) * q * z}`;}); return <g transform={`translate(${x} ${y}) rotate(${k * 12})`} opacity={Math.min(1, (1 - k) * 3)}><path d={`M${p.join(' L')}Z`} fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={`M${p.join(' L')}Z`} fill={c} transform="scale(0.68)" /></g>;};
export const Puff: React.FC<{u: number; at?: number; x: number; y: number; r?: number; c?: string; d?: number}> = ({u, at = 0, x, y, r = 90, c = '#fff', d = 0.7}) => {const k = (u - at) / d; if (k < 0 || k > 1) return null; return <g opacity={Math.min(1, (1 - k) * 2)}>{Array.from({length: 11}).map((_, i) => {const a = (i / 11) * Math.PI * 2; const q = r * (0.25 + 0.8 * out(k)) * (0.8 + rnd(i) * 0.4); return <circle key={i} cx={x + cos(a) * q} cy={y + sin(a) * q * 0.8} r={r * 0.34 * (1 - k * 0.5)} fill={c} stroke={INK} strokeWidth={4} />;})}<circle cx={x} cy={y} r={r * 0.6 * (1 - k)} fill={c} /></g>;};
export const Rays: React.FC<{t: number; a: string; b: string; y?: number}> = ({t, a, b, y = 380}) => <><rect x={-120} y={-160} width={600} height={980} fill={a} />{Array.from({length: 16}).map((_, i) => <path key={i} d={`M180,${y} L120,${y - 860} L240,${y - 860}Z`} transform={`rotate(${i * 22.5 + t * 26} 180 ${y})`} fill={b} opacity={i % 2 ? 1 : 0} />)}</>;
export const Hearts: React.FC<{u: number; p: [number, number][]}> = ({u, p}) => <>{p.map(([x, y], i) => <path key={i} d="M0,8 C-18,-6 -12,-20 0,-11 C12,-20 18,-6 0,8Z" transform={`translate(${x + sin(u * 3 + i) * 6} ${y - ((u * 50 + i * 23) % 70)}) scale(1.6)`} fill={RED} stroke={INK} strokeWidth={3} />)}</>;
export const Me: React.FC<{t: number; f: Face; x?: number; y?: number; s?: number; tilt?: number; flip?: boolean}> = ({t, f, x = 180, y = 392, s = 5, tilt = 0, flip}) => <Big who="you" t={t} x={x} y={y} s={s} tilt={tilt} flip={flip} f={{lit: 1, reflect: true, ...f}} />;
export const Car: React.FC<{x: number; y: number; s?: number; c?: string; r?: number}> = ({x, y, s = 1, c = RED, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-46,0 V-18 L-28,-22 L-16,-42 H18 L30,-22 L48,-16 V0Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-14,-24 L-8,-36 H12 L20,-24Z" fill="#d8f4ff" /><circle cx={-24} r={11} fill="#3a3550" stroke={INK} strokeWidth={4} /><circle cx={26} r={11} fill="#3a3550" stroke={INK} strokeWidth={4} /></g>;
export const Skyline: React.FC<{y?: number; s?: number; c?: string; w?: string; seed?: number}> = ({y = 520, s = 1, c = '#5a6ab0', w = '#ffe2a0', seed = 0}) => <g>{Array.from({length: Math.ceil(13 / s)}).map((_, i) => {const h = (70 + rnd(i + seed) * 150) * s; const x = -100 + i * 46 * s; return <g key={i}><rect x={x} y={y - h} width={48 * s} height={h + 40} fill={c} stroke={INK} strokeWidth={Math.max(2, 4 * s)} />{Array.from({length: 6}).map((_, j) => rnd(i * 7 + j + seed) > 0.4 && h > (j >> 1) * 26 * s + 34 * s ? <rect key={j} x={x + (j % 2 ? 28 : 10) * s} y={y - h + (12 + (j >> 1) * 26) * s} width={10 * s} height={13 * s} fill={w} /> : null)}</g>;})}</g>;
export const Ground: React.FC<{y?: number; c?: string}> = ({y = 520, c = '#6ab05a'}) => <path d={`M-120,${y} H480 V820 H-120Z`} fill={c} stroke={INK} strokeWidth={5} />;

/** Turns a list of shots into a Short with its sounds and voice. */
export const makeShort = (rows: Row[], seconds: number): React.FC<{voice?: string}> => ({voice}) => {
  const {fps} = useVideoConfig(); const t = useCurrentFrame() / fps;
  let i = rows.length - 1; while (i > 0 && t < rows[i][0] - 1e-6) i--;
  const [start, C] = rows[i]; const d = (rows[i + 1]?.[0] ?? seconds) - start;
  return (<AbsoluteFill style={{background: '#0a0620'}}><C key={i} t={t} u={t - start} d={d} />
    {rows.flatMap(([a, , fx = []], n) => fx.map(([q, f, v, r = 1], k) => <Audio key={`${n}-${k}`} src={staticFile(`sfx/${f.includes('.') ? f : `${f}.mp3`}`)} from={Math.max(0, Math.round((a + q) * fps))} volume={v * 0.42} playbackRate={r} />))}
    {voice && <Audio src={staticFile(voice)} volume={0.84} />}</AbsoluteFill>);
};
