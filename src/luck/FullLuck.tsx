import {Audio} from '@remotion/media';
import React from 'react';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Scanlines, Scene, Sfx, Stage, stepOf, Ticks} from '../video/engine';
import {at, DURATION, Meter} from './kit';
import {BusScene, OddsScene, PowerScene, ResearchScene, RulesScene, WeekOneScene} from './scenesA';
import {CityScene, HospitalScene, KitchenScene, QuestionScene, SourceScene, WeekTwoScene} from './scenesB';
import {BusAgainScene, DayOneScene, FlipScene, GivingScene, OutroScene} from './scenesC';

/** Scene boundaries: each scene starts on its first spoken word. */
const SCENES = [
  {name: '01 The bus', C: BusScene, start: 0},
  {name: '02 What are the odds', C: OddsScene, start: at('Your best friend Dev')},
  {name: '03 The power', C: PowerScene, start: at('Overnight')},
  {name: '04 The rules', C: RulesScene, start: at('It takes you a few days')},
  {name: '05 Week one', C: WeekOneScene, start: at('Week one is fun')},
  {name: '06 Luck research', C: ResearchScene, start: at('Real scientists')},
  {name: '07 Week two', C: WeekTwoScene, start: at('Week two.')},
  {name: '08 Where it comes from', C: SourceScene, start: at('Then you see the man')},
  {name: '09 Quick question', C: QuestionScene, start: at('Quick question')},
  {name: '10 The whole city', C: CityScene, start: at('Day twenty-four')},
  {name: '11 Dev in hospital', C: HospitalScene, start: at('Day twenty-nine')},
  {name: '12 Eleven fifty-two', C: KitchenScene, start: at('That night, at eleven')},
  {name: '13 The flip', C: FlipScene, start: at('Eleven fifty-eight')},
  {name: '14 Given away', C: GivingScene, start: at('The next week')},
  {name: '15 The bus again', C: BusAgainScene, start: at('A month later')},
  {name: '16 Day one', C: DayOneScene, start: at('That night, at exactly midnight')},
  {name: '17 Outro', C: OutroScene, start: at('So, would you want luck')},
  {name: 'end', C: null, start: DURATION + 0.6},
];

// ── Luck meter timeline (screen-space HUD, top-left) ──
const M = {
  better: at('Better than yesterday'),
  tomorrow: at('And tomorrow'),
  overnight: at('Overnight'),
  four: at('four times'),
  rules: at('It takes you a few days'),
  week1: at('Week one is fun'),
  week2: at('Week two.'),
  quick: at('Quick question'),
  day24: at('Day twenty-four'),
  day29: at('Day twenty-nine'),
  midnight: at('At midnight, your luck doubles again'),
  leave: at('You feel the luck leave'),
  nothing: at('Nothing doubles'),
  nextWeek: at('The next week'),
  dayOne: at('Day one'),
  outro: at('So, would you want luck'),
};

const meterAt = (t: number, step: number): {text: string; warn?: boolean; cracked?: boolean} | null => {
  if (t < M.better) return null;
  if (t >= M.rules && t < M.week1) return null; // rules scroll owns the top-left
  if (t >= M.quick && t < M.day24) return null; // quest dialog
  if (t < M.overnight) return {text: t >= M.tomorrow && step % 4 < 2 ? 'x?' : 'x1'};
  if (t < M.four) return {text: 'x2'};
  if (t < M.week1) return {text: 'x4'};
  if (t < M.week2) return {text: 'x64'};
  if (t < M.day24) return {text: 'x8,192'};
  if (t < M.day29) return {text: 'x16M'};
  if (t < M.midnight) return {text: 'x536M'};
  if (t < M.leave) return {text: 'x1 BILLION?', warn: step % 6 < 3};
  if (t < M.leave + 1.2) return {text: 'x1 BILLION?', warn: true, cracked: true};
  if (t < M.nothing) return null;
  if (t < M.nextWeek) return {text: 'x1'};
  if (t >= M.dayOne && t < M.outro) return {text: 'x2'};
  return null;
};

const MeterHUD: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (Math.floor(frame / 3) * 3) / fps;
  const m = meterAt(t, stepOf(t));
  return (
    <>
      {m ? (
        <Stage>
          <Meter text={m.text} warn={m.warn} cracked={m.cracked} />
        </Stage>
      ) : null}
      <Sfx at={M.better} s="high-up" v={0.3} />
      <Sfx at={M.tomorrow} s="glitch-004" v={0.4} />
      <Sfx at={M.week1 + 0.3} s="coin-collect" v={0.35} />
      <Ticks t0={M.week2} t1={M.week2 + 0.8} n={6} />
      <Sfx at={M.week2 + 0.9} s="coin-collect" />
      <Ticks t0={M.day24} t1={M.day24 + 0.8} n={6} />
      <Sfx at={M.day24 + 0.9} s="coin-collect" />
      <Sfx at={M.day29} s="coin-collect" v={0.4} r={0.9} />
      <Sfx at={M.midnight} s="glitch-004" v={0.5} />
      <Sfx at={M.leave} s="explosion-crunch-000" v={0.22} r={1.4} />
      <Sfx at={M.nothing} s="phaser-down-2" v={0.4} />
      <Sfx at={M.dayOne + 0.6} s="coin-collect" v={0.25} />
    </>
  );
};

export const LUCK_SECONDS = DURATION + 0.6;

export const FullLuck: React.FC = () => (
  <>
    {SCENES.slice(0, -1).map(({name, C, start}, i) =>
      C ? (
        <Scene key={name} name={name} start={start} end={SCENES[i + 1].start}>
          <C />
        </Scene>
      ) : null,
    )}
    <MeterHUD />
    <Scanlines />
    <Audio name="Voiceover" src={staticFile('voiceover-luck.mp3')} volume={0.92} />
  </>
);
