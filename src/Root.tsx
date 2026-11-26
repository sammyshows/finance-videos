import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookComparison } from "./HookComparison";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="HookComparison"
        component={HookComparison}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
