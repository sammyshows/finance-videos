import { AbsoluteFill, Sequence } from "remotion";
import { ColdOpenIntro } from "./ColdOpenIntro";
import { HookComparison } from "./HookComparison";
import { COLORS } from "./components/hook/constants";

export const Scene01_IntroAndHook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Sequence durationInFrames={420} name="Cold Open">
        <ColdOpenIntro />
      </Sequence>
      <Sequence from={420} durationInFrames={1860} name="Hook Comparison">
        <HookComparison />
      </Sequence>
    </AbsoluteFill>
  );
};
