import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookComparison } from "./HookComparison";
import { Scene01_IntroAndHook } from "./Scene01_IntroAndHook";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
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
    </>
  );
};
