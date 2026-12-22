import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Look, P, R, Sprite, Stage, Txt} from '../video/engine';

export const NV_GREEN = '#76B900';
export const NV_GREEN_DARK = '#4E7C00';

/** Real people, Pixel Quest style. */
export const HUANG: Look = {top: '#1E1A20', shade: '#3A3440', hair: '#9A94A4', pants: '#2B1B2E'};
export const HUANG_TEEN: Look = {top: '#E8E1CF', shade: '#C9BFA8', hair: '#2B1B2E'}; // diner apron
export const HUANG_NOJACKET: Look = {top: '#2E2A30', shade: '#2E2A30', hair: '#8A8494', pants: '#2B1B2E'};
export const KRESS: Look = {top: '#3D5A9E', shade: '#2A3F70', hair: '#C9A27A', hairStyle: 'long', long: true};
export const MALACHOWSKY: Look = {top: '#7E4A34', shade: '#5E3626', hair: '#4A2C2A'};
export const PRIEM: Look = {top: '#5E8C3A', shade: '#45682A', hair: '#6B4A2A'};
export const JOBS: Look = {top: '#1E1A20', shade: '#2E2A30', hair: '#6E6874', pants: '#3A5A8A'};
export const MARCUS: Look = {top: P.blue, shade: P.blueDark, hair: P.outline};
export const NEWCEO: Look = {top: '#6E6874', shade: '#4E4A54', hair: '#3B2A20', tie: '#9B4A32'};
export const RECRUITER: Look = {top: P.red, shade: P.redDark, hair: '#C9752E'};

type SpriteProps = React.ComponentProps<typeof Sprite>;

/** Huang: black leather jacket (shiny lapels, zip, black tee) + swept-back grey hair. */
export const Huang: React.FC<Omit<SpriteProps, 'look'> & {jacket?: boolean}> = ({jacket = true, ...p}) => (
  <g>
    <Sprite {...p} look={jacket ? HUANG : HUANG_NOJACKET} />
    <g transform={`translate(${Math.round(p.x)} ${Math.round(p.y)}) scale(${p.flip ? -1 : 1} 1) translate(0 ${p.squash ?? 0})`}>
      {/* swept-back hair volume */}
      <R x={-6} y={-34} w={10} h={3} c={P.outline} />
      <R x={-5} y={-33} w={9} h={3} c="#9A94A4" />
      <R x={-2} y={-33} w={5} h={1} c="#C9C3D1" />
      {jacket ? (
        <>
          {/* lapels + zip + shine */}
          <R x={-2} y={-19} w={4} h={6} c="#0E0C10" />
          <R x={-3} y={-19} w={1} h={5} c="#6E6874" />
          <R x={2} y={-19} w={1} h={5} c="#6E6874" />
          <R x={-5} y={-18} w={1} h={2} c="#6E6874" />
          <R x={-5} y={-12} w={2} h={1} c="#6E6874" />
        </>
      ) : null}
    </g>
  </g>
);

/** Jobs: black turtleneck, round glasses, jeans. */
export const Jobs: React.FC<Omit<SpriteProps, 'look'>> = (p) => (
  <g>
    <Sprite {...p} look={JOBS} />
    <g transform={`translate(${Math.round(p.x)} ${Math.round(p.y)}) scale(${p.flip ? -1 : 1} 1) translate(0 ${p.squash ?? 0})`}>
      <R x={-6} y={-21} w={12} h={2} c="#0E0C10" />
      {/* thin round-glasses hint: rim below the eye + temple */}
      <R x={-3} y={-28} w={3} h={1} c={P.outline} />
      <R x={-1} y={-22} w={6} h={2} c="#8A8494" o={0.6} />
    </g>
  </g>
);

/** Pixel Nvidia mark: green tile with the swirl "eye" + wordmark. Origin = top-left, 16 px tall. */
export const NvLogo: React.FC<{x: number; y: number; word?: boolean}> = ({x, y, word = true}) => (
  <g>
    <R x={x} y={y} w={16} h={16} c={P.outline} />
    <R x={x + 1} y={y + 1} w={14} h={14} c={NV_GREEN} />
    {/* eye: outer arc, inner arc, pupil */}
    <R x={x + 3} y={y + 5} w={9} h={1} c={P.white} />
    <R x={x + 2} y={y + 6} w={1} h={4} c={P.white} />
    <R x={x + 3} y={y + 10} w={9} h={1} c={P.white} />
    <R x={x + 5} y={y + 7} w={5} h={1} c={P.white} />
    <R x={x + 5} y={y + 8} w={1} h={1} c={P.white} />
    <R x={x + 7} y={y + 8} w={2} h={1} c={NV_GREEN_DARK} />
    <R x={x + 12} y={y + 3} w={2} h={10} c={NV_GREEN_DARK} />
    {word ? (
      <Txt x={x + 20} y={y + 12} s={8} c={P.white}>
        NVIDIA
      </Txt>
    ) : null}
  </g>
);

const NV_EYE = [
  'GGGGGGGGGGGGGGGGGGGGGG',
  'GGGGGGWWWWWWWGGGGGGGGG',
  'GGGGWWWGGGGGWWWWGGGGGG',
  'GGGWWGGGGGGGGGGWWWGGGG',
  'GGWWGGGWWWWWGGGGGWWGGG',
  'GWWGGGWWGGGWWGGGGGGGGG',
  'GWGGGWWGGGGGWWGGGGGGGG',
  'WWGGGWGGGWGGGWGGGGGGGG',
  'WWGGGGGGWWWGGWGGGGGGGG',
  'GWGGGGGGGWGGWWGGGGGGGG',
  'GWWGGGGGGGGWWGGGGGGGGG',
  'GGWWGGGGWWWWGGGGGWWGGG',
  'GGGWWGGGGGGGGGGWWWGGGG',
  'GGGGWWWGGGGGWWWWGGGGGG',
  'GGGGGGWWWWWWWGGGGGGGGG',
  'GGGGGGGGGGGGGGGGGGGGGG',
];

/** Larger, closer pixel Nvidia mark (22x16): green tile with the white spiral "eye", plus bold NVIDIA wordmark. */
export const NvLogoHD: React.FC<{x: number; y: number; word?: boolean; s?: number}> = ({x, y, word = true, s = 12}) => (
  <g>
    <R x={x - 1} y={y - 1} w={24} h={18} c={P.outline} />
    {NV_EYE.map((row, j) =>
      row.split('').map((ch, i) => <R key={`${i}-${j}`} x={x + i} y={y + j} w={1} h={1} c={ch === 'W' ? P.white : NV_GREEN} />),
    )}
    {word ? (
      <g fontFamily="PressStart" fontSize={s}>
        <text x={x + 29} y={y + 14} fill={P.outline} stroke={P.outline} strokeWidth={2}>
          NVIDIA
        </text>
        <text x={x + 28} y={y + 13} fill={P.white} stroke={P.outline} strokeWidth={2} paintOrder="stroke">
          NVIDIA
        </text>
      </g>
    ) : null}
  </g>
);

/** Pixel apple mark (grey). Origin top-left, 10×12. */
export const AppleLogo: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = '#BDBDBD'}) => (
  <g>
    <R x={x + 5} y={y} w={2} h={2} c={c} />
    <R x={x + 1} y={y + 3} w={8} h={1} c={c} />
    <R x={x} y={y + 4} w={10} h={5} c={c} />
    <R x={x + 7} y={y + 5} w={3} h={2} c={P.outline} />
    <R x={x + 1} y={y + 9} w={8} h={2} c={c} />
    <R x={x + 2} y={y + 11} w={2} h={1} c={c} />
    <R x={x + 6} y={y + 11} w={2} h={1} c={c} />
  </g>
);

/** Preview sheet for approval. */
export const NvPeoplePreview: React.FC = () => (
  <AbsoluteFill>
    <Stage>
      <R x={0} y={0} w={320} h={180} c="#3B2B3F" />
      <R x={0} y={150} w={320} h={30} c="#54405A" />
      <g transform="translate(110 -205) scale(2)">
        <Huang x={60} y={150} eye="open" mouth="smile" />
        <Jobs x={95} y={150} eye="open" mouth="flat" />
      </g>
      {[
        [90, HUANG_TEEN, '1993'],
        [140, KRESS, 'KRESS'],
        [190, null, 'JOBS'],
        [240, MARCUS, 'MARCUS'],
        [285, RECRUITER, 'CORVANE'],
      ].map(([x, look, name], i) => (
        <g key={i}>
          {look ? <Sprite x={x as number} y={150} look={look as Look} eye="open" mouth="smile" /> : null}
          <Txt x={x as number} y={166} s={6} a="middle">
            {name as string}
          </Txt>
        </g>
      ))}
      <NvLogo x={20} y={20} />
      <AppleLogo x={150} y={22} />
      <Huang x={40} y={150} eye="open" mouth="smile" />
      <Txt x={40} y={166} s={6} a="middle">
        HUANG
      </Txt>
      <Jobs x={190} y={150} eye="open" />
    </Stage>
  </AbsoluteFill>
);
