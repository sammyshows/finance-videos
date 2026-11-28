import { AbsoluteFill, Sequence } from "remotion";
import { HookComparison } from "./HookComparison";
import { Scene03TaxTrapRewind } from "./Scene03TaxTrapRewind";
import {
  HOOK_COMPARISON_DURATION_IN_FRAMES,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";

export const Scene03TaxTrap: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={HOOK_COMPARISON_DURATION_IN_FRAMES}>
        <HookComparison />
      </Sequence>
      <Sequence
        from={HOOK_COMPARISON_DURATION_IN_FRAMES}
        durationInFrames={REWIND_DURATION_IN_FRAMES}
      >
        <Scene03TaxTrapRewind />
      </Sequence>
    </AbsoluteFill>
  );
};
