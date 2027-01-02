// Entry point for the vertical Shorts (made at 1080×1920, rendered at 2× for 4K, 60 fps).
import {Composition, registerRoot, Still} from 'remotion';
import {BLINK_SECONDS, BlinkCover, BlinkShort} from './blink';
import {GROWL_SECONDS, GrowlCover, GrowlShort} from './growl';
import {SNOOZE_SECONDS, SnoozeCover, SnoozeShort} from './snooze';
import {YELL_SECONDS, YellCover, YellShort} from './yell';
import {MIDNIGHT_SECONDS, MidnightCover, MidnightShort} from './midnight';
import {LATER_SECONDS, LaterCover, LaterShort} from './later';
import {PHONE_SECONDS, PhoneCover, PhoneShort} from './phone';
import {SORRY_SECONDS, SorryCover, SorryShort} from './sorry';
import {LIE_SECONDS, LieCover, LieShort} from './lie';
import {ARMY_SECONDS, ArmyCover, ArmyShort} from './army';
import {TEXT_SECONDS, TextCover, TextShort} from './text';
registerRoot(() => (
  <>
    <Composition id="ShortText" component={TextShort} defaultProps={{voice: 'voiceover-short-text.mp3'}} durationInFrames={Math.round(TEXT_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortTextCover" component={TextCover} width={1080} height={1920} />
    <Composition id="ShortArmy" component={ArmyShort} defaultProps={{voice: 'voiceover-army-hindi.mp3'}} durationInFrames={Math.round(ARMY_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortArmyCover" component={ArmyCover} width={1080} height={1920} />
    <Composition id="ShortLie" component={LieShort} defaultProps={{voice: 'voiceover-lie-short.mp3'}} durationInFrames={Math.round(LIE_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortLieCover" component={LieCover} width={1080} height={1920} />
    <Composition id="ShortSorry" component={SorryShort} defaultProps={{voice: 'voiceover-sorry-short.mp3'}} durationInFrames={Math.round(SORRY_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortSorryCover" component={SorryCover} width={1080} height={1920} />
    <Composition id="ShortPhone" component={PhoneShort} defaultProps={{voice: 'voiceover-phone-short.mp3'}} durationInFrames={Math.round(PHONE_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortPhoneCover" component={PhoneCover} width={1080} height={1920} />
    <Composition id="ShortLater" component={LaterShort} defaultProps={{voice: 'voiceover-later-short.mp3'}} durationInFrames={Math.round(LATER_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortLaterCover" component={LaterCover} width={1080} height={1920} />
    <Composition id="ShortMidnight" component={MidnightShort} defaultProps={{voice: 'voiceover-midnight-short.mp3'}} durationInFrames={Math.round(MIDNIGHT_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortMidnightCover" component={MidnightCover} width={1080} height={1920} />
    <Composition id="ShortYell" component={YellShort} defaultProps={{voice: 'voiceover-mom-short.mp3'}} durationInFrames={Math.round(YELL_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortYellCover" component={YellCover} width={1080} height={1920} />
    <Composition id="ShortSnooze" component={SnoozeShort} defaultProps={{voice: 'voiceover-snooze-short.mp3'}} durationInFrames={Math.round(SNOOZE_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortSnoozeCover" component={SnoozeCover} width={1080} height={1920} />
    <Composition id="ShortBlink" component={BlinkShort} defaultProps={{voice: 'voiceover-blink-short.mp3'}} durationInFrames={Math.round(BLINK_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortBlinkCover" component={BlinkCover} width={1080} height={1920} />
    <Composition id="ShortGrowl" component={GrowlShort} defaultProps={{voice: 'voiceover-growl-short.mp3'}} durationInFrames={Math.round(GROWL_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortGrowlCover" component={GrowlCover} width={1080} height={1920} />
  </>
));
