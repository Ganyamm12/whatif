import React from 'react';
import {Defs} from './FrankSample';
import {Person} from './people';
/** Character sheet, for checking the rigs. */
export const Cast: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 640 360"><Defs /><rect width={640} height={360} fill="#4a4478" />
    {([['mary', 'hold', {mouth: 'smile'}], ['victor', 'point', {wide: 0.6, brow: 0.5}], ['creature', 'down', {mouth: 'sad'}], ['byron', 'up', {mouth: 'open'}], ['shelley', 'down', {}], ['you', 'down', {}]] as const).map(([w, a, f], i) => <g key={w} transform={`translate(${55 + i * 104} 42) scale(0.78)`}><Person who={w} near={a} f={f} /></g>)}
    {([['boss', 'point', {mouth: 'open'}], ['board1', 'down', {}], ['board2', 'desk', {mouth: 'sad'}], ['mary', 'write', {}], ['victor', 'run', {wide: 1, mouth: 'open'}], ['sam', 'hold', {mouth: 'laugh'}]] as const).map(([w, a, f], i) => <g key={w + i} transform={`translate(${55 + i * 104} 218) scale(0.78)`}><Person who={w} near={a} far={a === 'run' ? 'run' : 'down'} f={f} sit={a === 'write'} stride={a === 'run' ? 1.5 : 0} walk={1} lean={a === 'run' ? 12 : 0} /></g>)}
  </svg>
);
