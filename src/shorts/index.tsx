// Entry point for the vertical Shorts (made at 1080×1920, rendered at 2× for 4K, 60 fps).
import {Composition, registerRoot, Still} from 'remotion';
import {BLINK_SECONDS, BlinkCover, BlinkShort} from './blink';
import {GROWL_SECONDS, GrowlCover, GrowlShort} from './growl';
import {MOSQUITO_SECONDS, MosquitoCover, MosquitoShort} from './mosquito';
import {DOG_SECONDS, DogCover, DogShort} from './dog';
import {YAWN_SECONDS, YawnCover, YawnShort} from './yawn';
import {SPICY_SECONDS, SpicyCover, SpicyShort} from './spicy';
import {ELEVATOR_SECONDS, ElevatorCover, ElevatorShort} from './elevator';
import {HAIRCUT_SECONDS, HaircutCover, HaircutShort} from './haircut';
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
    <Composition id="ShortMosquito" component={MosquitoShort} defaultProps={{voice: 'voiceover-mosquito-short.mp3'}} durationInFrames={Math.round(MOSQUITO_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortMosquitoCover" component={MosquitoCover} width={1080} height={1920} />
    <Composition id="ShortDog" component={DogShort} defaultProps={{voice: 'voiceover-dog-short.mp3'}} durationInFrames={Math.round(DOG_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortDogCover" component={DogCover} width={1080} height={1920} />
    <Composition id="ShortYawn" component={YawnShort} defaultProps={{voice: 'voiceover-yawn-short.mp3'}} durationInFrames={Math.round(YAWN_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortYawnCover" component={YawnCover} width={1080} height={1920} />
    <Composition id="ShortSpicy" component={SpicyShort} defaultProps={{voice: 'voiceover-spicy-short.mp3'}} durationInFrames={Math.round(SPICY_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortSpicyCover" component={SpicyCover} width={1080} height={1920} />
    <Composition id="ShortElevator" component={ElevatorShort} defaultProps={{voice: 'voiceover-elevator-short.mp3'}} durationInFrames={Math.round(ELEVATOR_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortElevatorCover" component={ElevatorCover} width={1080} height={1920} />
    <Composition id="ShortHaircut" component={HaircutShort} defaultProps={{voice: 'voiceover-haircut-short.mp3'}} durationInFrames={Math.round(HAIRCUT_SECONDS * 60)} fps={60} width={1080} height={1920} />
    <Still id="ShortHaircutCover" component={HaircutCover} width={1080} height={1920} />
  </>
));
