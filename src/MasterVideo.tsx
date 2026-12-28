// import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence } from "remotion";
import { TemplateScene, TEMPLATE_SCENE_DURATION } from "./scenes/TemplateScene";
import { AUDIO_DURATION_SEC, BEATS, FPS } from "./timings";

// Master length is driven by the voiceover. Add END_SCREEN_BUFFER_FRAMES here if
// you want the last frame to hold past the narration.
export const MASTER_VIDEO_DURATION = Math.round(AUDIO_DURATION_SEC * FPS);

export const MasterVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence
        from={BEATS.opening}
        durationInFrames={TEMPLATE_SCENE_DURATION}
        name="Template Scene"
      >
        <TemplateScene />
      </Sequence>

      {/* Drop the voiceover into public/audio/ and uncomment: */}
      {/* <Audio src={staticFile("audio/voiceover.wav")} /> */}
    </AbsoluteFill>
  );
};
