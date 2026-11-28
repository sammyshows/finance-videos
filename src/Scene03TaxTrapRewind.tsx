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
  CASH_BAG_EXIT_FRAME,
  COLORS,
  END_OF_TRAP_FRAME,
  REWIND_DURATION_IN_FRAMES,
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
    [END_OF_TRAP_FRAME, CASH_BAG_EXIT_FRAME],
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
        <HookComparison customFrame={drivenFrame} />
      </AbsoluteFill>

      <VhsRewindOverlay localFrame={frame} drivenFrame={drivenFrame} />

      <Sequence durationInFrames={REWIND_DURATION_IN_FRAMES}>
        <Audio
          src={staticFile("sfx/whip.wav")}
          loop
          loopVolumeCurveBehavior="extend"
          volume={(audioFrame) =>
            interpolate(
              audioFrame,
              [
                0,
                12,
                REWIND_DURATION_IN_FRAMES - 18,
                REWIND_DURATION_IN_FRAMES - 1,
              ],
              [0, 0.22, 0.22, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            )
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
