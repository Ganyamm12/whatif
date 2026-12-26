// Entry point for the vertical Shorts (1080×1920, 60 fps).
import {Composition, registerRoot} from 'remotion';
import {TEXT_SECONDS, TextShort} from './text';
registerRoot(() => <Composition id="ShortText" component={TextShort} defaultProps={{voice: 'voiceover-short-text.mp3'}} durationInFrames={Math.round(TEXT_SECONDS * 60)} fps={60} width={1080} height={1920} />);
