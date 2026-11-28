import { AbsoluteFill, Sequence } from "remotion";
import { HookComparison } from "./HookComparison";
import { Scene03TaxTrapRewind } from "./Scene03TaxTrapRewind";
import {
  END_OF_TRAP_FRAME,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";

export const Scene03TaxTrap: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={END_OF_TRAP_FRAME}>
        <HookComparison />
      </Sequence>
      <Sequence
        from={END_OF_TRAP_FRAME}
        durationInFrames={REWIND_DURATION_IN_FRAMES}
      >
        <Scene03TaxTrapRewind />
      </Sequence>
    </AbsoluteFill>
  );
};
