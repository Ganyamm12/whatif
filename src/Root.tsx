import {Composition, Folder, Still} from 'remotion';
import {NvPeoplePreview} from './nvidia/people';
import {FullNvidia} from './nvidia/FullNvidia';
import {FullNpc} from './npc/FullNpc';
import {FullMaths} from './maths/FullMaths';
import {Cast} from './frank/Cast';
import {FULL_FRAMES, FullFrank} from './frank/FullFrank';
import {FrankSample, FRANK_FRAMES} from './frank/FrankSample';
import {HdTest} from './hdtest/HdTest';
import {Short, shortFrames, SHORTS} from './shorts/Short';
import {ThumbBestFriend, ThumbCantLose, ThumbChoice, ThumbExcept, ThumbHePays, ThumbISeeIt, ThumbTails, ThumbNotBack, ThumbStayOrGo, ThumbThirtyDays, ThumbAwake, ThumbSaveHer, ThumbNpc, ThumbSolved, ThumbTenMillion, ThumbWhyLearn} from './thumbs/Thumbnails';
import {Banner, ProfilePic, Watermark} from './branding/Branding';
import {MyComposition} from './Composition';
import {PaperCutout} from './style-tests/PaperCutout';
import {PixelQuest} from './style-tests/PixelQuest';
import {SwissPop} from './style-tests/SwissPop';
import {FullVideo} from './video/FullVideo';
import {FullLuck} from './luck/FullLuck';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Folder name="Shorts">
        {Object.entries(SHORTS).map(([id, p]) => (
          <Composition key={id} id={id} component={Short} defaultProps={p} durationInFrames={shortFrames(p)} fps={30} width={1080} height={1920} />
        ))}
      </Folder>
      <Composition id="FrankCast" component={Cast} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Frank" component={FullFrank} durationInFrames={FULL_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="FrankSample" component={FrankSample} durationInFrames={FRANK_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HdTest" component={HdTest} durationInFrames={1158} fps={30} width={1920} height={1080} />
      <Composition id="Maths" component={FullMaths} durationInFrames={10055} fps={30} width={1920} height={1080} />
      <Composition id="Npc" component={FullNpc} durationInFrames={9378} fps={30} width={1920} height={1080} />
      <Composition id="Nvidia" component={FullNvidia} durationInFrames={14484} fps={30} width={1920} height={1080} />
      <Composition id="Luck" component={FullLuck} durationInFrames={13087} fps={30} width={1920} height={1080} />
      <Composition id="BankBalance" component={FullVideo} durationInFrames={13995} fps={30} width={1920} height={1080} />
      <Folder name="Branding">
        <Still id="Banner" component={Banner} width={2560} height={1440} />
        <Still id="ProfilePic" component={ProfilePic} width={800} height={800} />
        <Still id="Watermark" component={Watermark} width={150} height={150} />
      </Folder>
      <Still id="NvPeoplePreview" component={NvPeoplePreview} width={1920} height={1080} />
      <Folder name="Thumbnails">
        <Still id="ThumbISeeIt" component={ThumbISeeIt} width={1280} height={720} />
        <Still id="ThumbBestFriend" component={ThumbBestFriend} width={1280} height={720} />
        <Still id="ThumbChoice" component={ThumbChoice} width={1280} height={720} />
        <Still id="ThumbExcept" component={ThumbExcept} width={1280} height={720} />
        <Still id="ThumbCantLose" component={ThumbCantLose} width={1280} height={720} />
        <Still id="ThumbHePays" component={ThumbHePays} width={1280} height={720} />
        <Still id="ThumbTails" component={ThumbTails} width={1280} height={720} />
        <Still id="ThumbNotBack" component={ThumbNotBack} width={1280} height={720} />
        <Still id="ThumbStayOrGo" component={ThumbStayOrGo} width={1280} height={720} />
        <Still id="ThumbThirtyDays" component={ThumbThirtyDays} width={1280} height={720} />
        <Still id="ThumbAwake" component={ThumbAwake} width={1280} height={720} />
        <Still id="ThumbSaveHer" component={ThumbSaveHer} width={1280} height={720} />
        <Still id="ThumbNpc" component={ThumbNpc} width={1280} height={720} />
        <Still id="ThumbSolved" component={ThumbSolved} width={1280} height={720} />
        <Still id="ThumbTenMillion" component={ThumbTenMillion} width={1280} height={720} />
        <Still id="ThumbWhyLearn" component={ThumbWhyLearn} width={1280} height={720} />
      </Folder>
      <Folder name="StyleTests">
        <Composition id="PaperCutout" component={PaperCutout} durationInFrames={450} fps={30} width={1920} height={1080} />
        <Composition id="PixelQuest" component={PixelQuest} durationInFrames={450} fps={30} width={1920} height={1080} />
        <Composition id="SwissPop" component={SwissPop} durationInFrames={450} fps={30} width={1920} height={1080} />
      </Folder>
    </>
  );
};
