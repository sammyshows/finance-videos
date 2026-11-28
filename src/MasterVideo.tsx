import { AbsoluteFill, Sequence } from "remotion";
import { ColdOpenIntro } from "./ColdOpenIntro";
import { Scene03TaxTrap } from "./Scene03TaxTrap";
import {
  Scene04_InvestmentProperty,
  INVESTMENT_PROPERTY_DURATION,
} from "./Scene04_InvestmentProperty";
import {
  HOOK_COMPARISON_DURATION_IN_FRAMES,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";

const COLD_OPEN_DURATION = 420;
const TAX_TRAP_DURATION =
  HOOK_COMPARISON_DURATION_IN_FRAMES + REWIND_DURATION_IN_FRAMES;

export const MASTER_VIDEO_DURATION =
  COLD_OPEN_DURATION + TAX_TRAP_DURATION + INVESTMENT_PROPERTY_DURATION;

export const MasterVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={COLD_OPEN_DURATION} name="Cold Open">
        <ColdOpenIntro />
      </Sequence>
      <Sequence
        from={COLD_OPEN_DURATION}
        durationInFrames={TAX_TRAP_DURATION}
        name="Scene 3 - Tax Trap + Rewind"
      >
        <Scene03TaxTrap />
      </Sequence>
      <Sequence
        from={COLD_OPEN_DURATION + TAX_TRAP_DURATION}
        durationInFrames={INVESTMENT_PROPERTY_DURATION}
        name="Scene 4 - Investment Property"
      >
        <Scene04_InvestmentProperty />
      </Sequence>
    </AbsoluteFill>
  );
};
