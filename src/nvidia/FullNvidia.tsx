import {Audio} from '@remotion/media';
import React from 'react';
import {staticFile} from 'remotion';
import {Scanlines, Scene} from '../video/engine';
import {at, DURATION} from './kit';
import {ColdOpenScene, OriginScene, RealStoryScene, RulesScene, WhatIfScene} from './scenesA';
import {WeekOneScene, WeekThreeScene, WeekTwoScene} from './scenesB';
import {DinerAgainScene, FridayScene, LessonScene, OutroScene, QuestionScene, ShipScene, ThursdayScene, WednesdayScene} from './scenesC';

/** Scene boundaries: each scene starts on its first spoken word. */
const SCENES = [
  {name: '01 Cold open', C: ColdOpenScene, start: 0},
  {name: '02 The real story', C: RealStoryScene, start: at('Eleven days ago')},
  {name: '03 The other timeline', C: WhatIfScene, start: at("Now here's the one")},
  {name: '04 How it started', C: OriginScene, start: at('To understand why')},
  {name: '05 The rules', C: RulesScene, start: at('That matters, because')},
  {name: '06 Week one', C: WeekOneScene, start: at('Week one is strange')},
  {name: '07 Week two', C: WeekTwoScene, start: at('Week two, the board names')},
  {name: '08 Week three', C: WeekThreeScene, start: at('Week three, the cracks show')},
  {name: '09 Quick question', C: QuestionScene, start: at('Quick question')},
  {name: '10 Wednesday', C: WednesdayScene, start: at('Wednesday')},
  {name: '11 Thursday', C: ThursdayScene, start: at('Thursday, you do something')},
  {name: '12 Friday 5 PM', C: FridayScene, start: at('Friday, five p.m', 370)},
  {name: '13 Ship day', C: ShipScene, start: at('Twenty-six days later')},
  {name: '14 The lesson', C: LessonScene, start: at("Here's what this timeline teaches")},
  {name: "15 Denny's again", C: DinerAgainScene, start: at('One year later')},
  {name: '16 Outro', C: OutroScene, start: at('So, would you have wanted')},
  {name: 'end', C: null, start: DURATION + 0.6},
];

export const NVIDIA_SECONDS = DURATION + 0.6;

export const FullNvidia: React.FC = () => (
  <>
    {SCENES.slice(0, -1).map(({name, C, start}, i) =>
      C ? (
        <Scene key={name} name={name} start={start} end={SCENES[i + 1].start}>
          <C />
        </Scene>
      ) : null,
    )}
    <Scanlines />
    <Audio name="Voiceover" src={staticFile('voiceover-nvidia.mp3')} volume={0.92} />
  </>
);
