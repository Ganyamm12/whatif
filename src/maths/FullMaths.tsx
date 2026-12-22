import {Audio} from '@remotion/media';
import React from 'react';
import {staticFile} from 'remotion';
import {Scanlines, Scene} from '../video/engine';
import {at, DURATION} from './kit';
import {BoardScene, HistoryScene, ListScene, MiaScene, MillionScene, RulesScene} from './scenesA';
import {DayOneScene, DayThreeScene, DayTwoScene, EndingScene, NightScene, OutroScene, PizzaScene, PublishScene, QuestionScene} from './scenesB';

/** Scene boundaries: each scene starts on its first spoken word. */
const SCENES = [
  {name: '01 The whiteboard', C: BoardScene, start: 0},
  {name: '02 The list', C: ListScene, start: at('Overnight, an AI posted')},
  {name: '03 Mia', C: MiaScene, start: at('Your little sister Mia')},
  {name: '04 Million-dollar problems', C: MillionScene, start: at('bigger than it sounds') - 0.6},
  {name: '05 Not out of nowhere', C: HistoryScene, start: at("didn't come out of nowhere") - 0.3},
  {name: '06 The rules', C: RulesScene, start: at('three rules, fast') - 1.2},
  {name: '07 Day one', C: DayOneScene, start: at('Day one feels')},
  {name: '08 Day two', C: DayTwoScene, start: at('Day two, the banks freeze')},
  {name: '09 Day three', C: DayThreeScene, start: at('Day three, the calls')},
  {name: '10 Quick question', C: QuestionScene, start: at('Quick question')},
  {name: '11 Sleepless night', C: NightScene, start: at("You don't sleep")},
  {name: '12 Publish', C: PublishScene, start: at('You hit publish')},
  {name: '13 Pizza', C: PizzaScene, start: at('On Sunday')},
  {name: '14 Ending', C: EndingScene, start: at('you look at your whiteboard') - 0.6},
  {name: '15 Outro', C: OutroScene, start: at('what would you still want') - 1.5},
  {name: 'end', C: null, start: DURATION + 0.6},
];

export const FullMaths: React.FC = () => (
  <>
    {SCENES.slice(0, -1).map(({name, C, start}, i) =>
      C ? (
        <Scene key={name} name={name} start={start} end={SCENES[i + 1].start}>
          <C />
        </Scene>
      ) : null,
    )}
    <Scanlines />
    <Audio name="Voiceover" src={staticFile('voiceover-maths.mp3')} volume={0.92} />
  </>
);
