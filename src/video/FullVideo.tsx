import {Audio} from '@remotion/media';
import React from 'react';
import {staticFile} from 'remotion';
import {at, DURATION, Scanlines, Scene} from './engine';
import {Cafe, Mall, Power, Rules, Theo} from './scenes1';
import {CarLot, Chart, DateScene, Everywhere, Hollis, Read, TheoSecret} from './scenes2';
import {Deal, HangUp, Lobby, Norway, Question, Saved, Viral} from './scenes3';
import {Aftermath, Coffees, Mirror, Outro, Point, TheoBack} from './scenes4';

/** Scene boundaries: each scene starts on its first spoken word. */
export const SCENES = [
  {name: '01 Café', C: Cafe, start: 0},
  {name: '02 Theo', C: Theo, start: at('Your best friend')},
  {name: '03 The power', C: Power, start: at("It isn't a dream")},
  {name: '04 Rules', C: Rules, start: at('It takes you a day')},
  {name: '05 Mall', C: Mall, start: at('So you start small')},
  {name: '06 Wealth guess', C: Chart, start: at('Most people guess')},
  {name: '07 Ronald Read', C: Read, start: at('In 2014')},
  {name: '08 Mr. Hollis', C: Hollis, start: at('You think about him')},
  {name: '09 Car lot', C: CarLot, start: at('So you quit')},
  {name: '10 Everywhere', C: Everywhere, start: at('But the numbers show')},
  {name: '11 Theo\'s secret', C: TheoSecret, start: at('Then it gets personal')},
  {name: '12 The date', C: DateScene, start: at('You go on a date')},
  {name: '13 Norway', C: Norway, start: at('In Norway')},
  {name: '14 Quick question', C: Question, start: at('Quick question')},
  {name: '15 Viral', C: Viral, start: at('Then a video of you')},
  {name: '16 The big deal', C: Deal, start: at('Then the big one')},
  {name: '17 The lobby', C: Lobby, start: at('Friday.', 288)},
  {name: '18 Hang up', C: HangUp, start: at('Mr. Hollis. Hang')},
  {name: '19 Saved', C: Saved, start: at('One point nine')},
  {name: '20 Aftermath', C: Aftermath, start: at('By Monday')},
  {name: '21 Theo comes back', C: TheoBack, start: at("That night, there's a knock")},
  {name: '22 Two coffees', C: Coffees, start: at('A week later')},
  {name: '23 Owns vs worth', C: Point, start: at('You can see what everyone has')},
  {name: '24 The mirror', C: Mirror, start: at('The next morning')},
  {name: '25 Outro', C: Outro, start: at('So, would')},
  {name: 'end', C: null, start: DURATION + 0.6},
];

export const FULL_SECONDS = DURATION + 0.6;

export const FullVideo: React.FC = () => (
  <>
    {SCENES.slice(0, -1).map(({name, C, start}, i) =>
      C ? (
        <Scene key={name} name={name} start={start} end={SCENES[i + 1].start}>
          <C />
        </Scene>
      ) : null,
    )}
    <Scanlines />
    <Audio name="Voiceover" src={staticFile('voiceover.mp3')} volume={0.92} />
  </>
);
