import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./constants";
import { useHookTiming } from "./HookTimingContext";

const HAND_FONT =
  "'Bradley Hand', 'Segoe Print', 'Noteworthy', 'Comic Sans MS', cursive";

export const TaxDeductionBonus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();

  const pop = spring({
    frame: frame - timing.bonusStart,
    fps,
    config: { damping: 9, stiffness: 170, mass: 0.7 },
  });

  const opacity = interpolate(
    frame,
    [timing.bonusStart, timing.bonusStart + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 425,
        top: 800,
        opacity,
        scale: 0.55 + 0.45 * pop,
        transformOrigin: "left top",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontFamily: HAND_FONT,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -1,
            lineHeight: 1,
            whiteSpace: "nowrap",
            color: COLORS.emerald,
            textShadow: "0 6px 24px rgba(5, 150, 105, 0.3)",
          }}
        >
          +$12,000
        </span>
        <span
          style={{
            display: "inline-block",
            marginTop: 4,
            fontFamily: HAND_FONT,
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: -0.5,
            lineHeight: 1.05,
            whiteSpace: "nowrap",
            color: COLORS.emerald,
            textShadow: "0 6px 24px rgba(5, 150, 105, 0.3)",
          }}
        >
          tax deduction with offset
        </span>
      </div>
    </div>
  );
};
