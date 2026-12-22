import {Audio} from '@remotion/media';
import React from 'react';
import {staticFile} from 'remotion';
import {Scanlines, Scene} from '../video/engine';
import {at, DURATION} from './kit';
import {DejaVuScene, FactsScene, NpcScene, RobbedScene, RulesScene, TestsScene} from './scenesA';
import {DotScene, FriendScene, QuestionScene, TreeScene, UpdateScene} from './scenesB';
import {HourScene, MidnightScene, MorningScene, OutroScene, RunScene} from './scenesC';

/** Scene boundaries: each scene starts on its first spoken word. */
const SCENES = [
  {name: '01 Robbed', C: RobbedScene, start: 0},
  {name: '02 Deja vu', C: DejaVuScene, start: at('You blink')},
  {name: "03 You're an NPC", C: NpcScene, start: at("You're an NPC")},
  {name: '04 Launch facts', C: FactsScene, start: at("Here's what you know")},
  {name: '05 The rules', C: RulesScene, start: at('It takes you a few days')},
  {name: '06 Small tests', C: TestsScene, start: at('So you start small')},
  {name: '07 Dot', C: DotScene, start: at('So you talk to the jogger')},
  {name: '08 Behavior trees', C: TreeScene, start: at("Here's something real")},
  {name: '09 Friendship', C: FriendScene, start: at('She jogs past your cart')},
  {name: '10 The update', C: UpdateScene, start: at('Then the billboard')},
  {name: '11 Quick question', C: QuestionScene, start: at('Quick question')},
  {name: '12 One hour left', C: HourScene, start: at('Eleven p.m.')},
  {name: '13 The run', C: RunScene, start: at('So you break every rule')},
  {name: '14 Midnight', C: MidnightScene, start: at('Eleven fifty-nine')},
  {name: '15 Morning after', C: MorningScene, start: at('Six a.m.')},
  {name: '16 Outro', C: OutroScene, start: at('People think NPC means')},
  {name: 'end', C: null, start: DURATION + 0.6},
];

export const FullNpc: React.FC = () => (
  <>
    {SCENES.slice(0, -1).map(({name, C, start}, i) =>
      C ? (
        <Scene key={name} name={name} start={start} end={SCENES[i + 1].start}>
          <C />
        </Scene>
      ) : null,
    )}
    <Scanlines />
    <Audio name="Voiceover" src={staticFile('voiceover-npc.mp3')} volume={0.92} />
  </>
);
