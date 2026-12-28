import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { HookComparison } from "./HookComparison";
import { Scene03TaxTrapRewind } from "./Scene03TaxTrapRewind";
import {
  CASH_BAG_LANDED_FRAME,
  END_OF_HOOK_COMPARISON_FRAME,
  HOOK_COMPARISON_DURATION_IN_FRAMES,
  HOOK_TIMING,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";
import { HookTimingContext } from "./components/hook/HookTimingContext";
import { OverlayComparison } from "./components/hook/OverlayComparison";
import { BEATS } from "./timings";

const CONTENT_END =
  HOOK_COMPARISON_DURATION_IN_FRAMES + REWIND_DURATION_IN_FRAMES;
// Scene 3 spans hookStart..invStart. After the rewind ends, hold the final
// replayed frame (static) instead of leaving a blank gap until Scene 4 begins.
const SCENE_DURATION = BEATS.invStart - BEATS.hookStart;
const HOLD_DURATION = Math.max(0, SCENE_DURATION - CONTENT_END);

const OVERLAY_FADE_FRAMES = 24;

// The overlay's fade-out starts at the hook's final frame (which is also the
// rewind's first frame), so carry it across the rewind start to keep it smooth.
const OverlayFadeOut: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, OVERLAY_FADE_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          backgroundColor: "rgba(246, 248, 251, 0.55)",
        }}
      />
      <HookTimingContext.Provider value={HOOK_TIMING}>
        <Sequence
          layout="none"
          freeze={HOOK_COMPARISON_DURATION_IN_FRAMES - 1}
          showInTimeline={false}
        >
          <OverlayComparison />
        </Sequence>
      </HookTimingContext.Provider>
    </AbsoluteFill>
  );
};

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
      <Sequence
        from={HOOK_COMPARISON_DURATION_IN_FRAMES}
        durationInFrames={OVERLAY_FADE_FRAMES}
        name="Overlay Fade Out"
      >
        <OverlayFadeOut />
      </Sequence>
      {HOLD_DURATION > 0 ? (
        <Sequence from={CONTENT_END} durationInFrames={HOLD_DURATION}>
          <HookComparison
            customFrame={CASH_BAG_LANDED_FRAME}
            cameraFrame={END_OF_HOOK_COMPARISON_FRAME}
          />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
