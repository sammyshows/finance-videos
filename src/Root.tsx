import { Composition } from "remotion";
import { MasterVideo, MASTER_VIDEO_DURATION } from "./MasterVideo";
import {
  TemplateScene,
  TEMPLATE_SCENE_DURATION,
} from "./scenes/TemplateScene";
import { FPS } from "./timings";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MasterVideo"
        component={MasterVideo}
        durationInFrames={MASTER_VIDEO_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TemplateScene"
        component={TemplateScene}
        durationInFrames={TEMPLATE_SCENE_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
