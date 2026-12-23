import { Composition } from "remotion";
import { ClosingScene, CLOSING_SCENE_DURATION } from "./ClosingScene";
import { HookComparison } from "./HookComparison";
import { MasterVideo, MASTER_VIDEO_DURATION } from "./MasterVideo";
import { Scene03TaxTrap } from "./Scene03TaxTrap";
import { Scene03TaxTrapRewind } from "./Scene03TaxTrapRewind";
import {
  Scene04_InvestmentProperty,
  INVESTMENT_PROPERTY_DURATION,
} from "./Scene04_InvestmentProperty";
import {
  HOOK_COMPARISON_DURATION_IN_FRAMES,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MasterVideo"
        component={MasterVideo}
        durationInFrames={MASTER_VIDEO_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HookComparison"
        component={HookComparison}
        durationInFrames={HOOK_COMPARISON_DURATION_IN_FRAMES}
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
        durationInFrames={
          HOOK_COMPARISON_DURATION_IN_FRAMES + REWIND_DURATION_IN_FRAMES
        }
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClosingScene"
        component={ClosingScene}
        durationInFrames={CLOSING_SCENE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene04-InvestmentProperty"
        component={Scene04_InvestmentProperty}
        durationInFrames={INVESTMENT_PROPERTY_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
