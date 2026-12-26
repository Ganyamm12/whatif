// Entry point for the vertical Shorts (made at 1080×1920, rendered at 2× for 4K, 60 fps).
import {Composition, registerRoot, Still} from 'remotion';
import {ArmySample} from './army';
import {TEXT_SECONDS, TextCover, TextShort} from './text';
registerRoot(() => (
  <>
    <Composition id="ShortText" component={TextShort} defaultProps={{voice: 'voiceover-short-text.mp3'}} durationInFrames={Math.round(TEXT_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortTextCover" component={TextCover} width={1080} height={1920} />
    <Still id="ArmySample10" component={ArmySample} defaultProps={{i: 0}} width={1080} height={1920} />
    <Still id="ArmySample1" component={ArmySample} defaultProps={{i: 1}} width={1080} height={1920} />
  </>
));
