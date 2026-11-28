import { AbsoluteFill, Sequence } from "remotion";
import { ColdOpenIntro } from "./ColdOpenIntro";
import { HookComparison } from "./HookComparison";
import { CanvasBackground } from "./components/primitives/CanvasBackground";

export const Scene01_IntroAndHook: React.FC = () => {
  return (
    <AbsoluteFill>
      <CanvasBackground />
      <Sequence durationInFrames={420} name="Cold Open">
        <ColdOpenIntro />
      </Sequence>
      <Sequence from={420} durationInFrames={2800} name="Hook Comparison">
        <HookComparison />
      </Sequence>
    </AbsoluteFill>
  );
};
