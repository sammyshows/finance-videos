import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookComparison } from "./HookComparison";
import { MasterVideo, MASTER_VIDEO_DURATION } from "./MasterVideo";
import { Scene01_IntroAndHook } from "./Scene01_IntroAndHook";
import { Scene03TaxTrap } from "./Scene03TaxTrap";
import { Scene03TaxTrapRewind } from "./Scene03TaxTrapRewind";
import {
  END_OF_TRAP_FRAME,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="MasterVideo"
        component={MasterVideo}
        durationInFrames={MASTER_VIDEO_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene01-IntroAndHook"
        component={Scene01_IntroAndHook}
        durationInFrames={3220}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HookComparison"
        component={HookComparison}
        durationInFrames={2800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene03-TaxTrapRewind"
        component={Scene03TaxTrapRewind}
        durationInFrames={REWIND_DURATION_IN_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene03-TaxTrap"
        component={Scene03TaxTrap}
        durationInFrames={END_OF_TRAP_FRAME + REWIND_DURATION_IN_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
