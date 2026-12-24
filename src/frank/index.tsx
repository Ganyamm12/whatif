// Small entry point with only the Frankenstein compositions (faster to bundle than src/index.ts).
import {Composition, registerRoot} from 'remotion';
import {Cast} from './Cast';
import {CUTS, FULL_FRAMES, FullFrank} from './FullFrank';
import {FrankSample, FRANK_FRAMES} from './FrankSample';
import {ThumbAwake, ThumbDelete, ThumbMonster} from './Thumbs';
const S = {fps: 30, width: 1920, height: 1080};
registerRoot(() => (
  <>
    <Composition id="FrankCast" component={Cast} durationInFrames={1} {...S} />
    <Composition id="FrankSample" component={FrankSample} durationInFrames={FRANK_FRAMES} {...S} />
    <Composition id="Frank" component={FullFrank} defaultProps={{cuts: CUTS.map((c) => c.start)}} durationInFrames={FULL_FRAMES} {...S} />
    <Composition id="Frank60" component={FullFrank} defaultProps={{cuts: CUTS.map((c) => c.start)}} durationInFrames={FULL_FRAMES * 2} {...S} fps={60} />
    <Composition id="ThumbAwake" component={ThumbAwake} durationInFrames={1} {...S} />
    <Composition id="ThumbDelete" component={ThumbDelete} durationInFrames={1} {...S} />
    <Composition id="ThumbMonster" component={ThumbMonster} durationInFrames={1} {...S} />
  </>
));
