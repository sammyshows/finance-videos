import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { HookComparison } from "./HookComparison";
import {
  CASH_BAG_LANDED_FRAME,
  COLORS,
  END_OF_HOOK_COMPARISON_FRAME,
  REWIND_DURATION_IN_FRAMES,
  REWIND_FADE_OUT_START,
} from "./components/hook/constants";
import { VhsRewindOverlay } from "./components/hook/VhsRewindOverlay";

export const Scene03TaxTrapRewind: React.FC = () => {
  const frame = useCurrentFrame();

  const rewindProgress = interpolate(
    frame,
    [0, REWIND_DURATION_IN_FRAMES - 1],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const drivenFrame = interpolate(
    rewindProgress,
    [0, 1],
    [END_OF_HOOK_COMPARISON_FRAME, CASH_BAG_LANDED_FRAME],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const jitterX = Math.sin(frame * 1.9) * 2.5 + Math.sin(frame * 0.43) * 1.3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          transform: `translateX(${jitterX}px) scale(1.02)`,
        }}
      >
        <HookComparison
          customFrame={drivenFrame}
          cameraFrame={END_OF_HOOK_COMPARISON_FRAME}
        />
      </AbsoluteFill>

      <VhsRewindOverlay localFrame={frame} />

      <Sequence durationInFrames={REWIND_DURATION_IN_FRAMES}>
        <Audio
          src={staticFile("sfx/rewinding.wav")}
          loop
          loopVolumeCurveBehavior="extend"
          volume={(audioFrame) =>
            interpolate(
              audioFrame,
              [0, 8, REWIND_FADE_OUT_START, REWIND_DURATION_IN_FRAMES - 1],
              [0, 0.22, 0.22, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            )
          }
        />
      </Sequence>

      <Sequence
        from={REWIND_FADE_OUT_START}
        durationInFrames={REWIND_DURATION_IN_FRAMES - REWIND_FADE_OUT_START}
      >
        <Audio src={staticFile("sfx/rewind-end.wav")} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};
