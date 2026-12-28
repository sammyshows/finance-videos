import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "./constants";

type Props = {
  readonly startFrame: number;
  readonly centerX: number;
  readonly centerY: number;
};

// Distinct from the emerald/blue badges already in the scene.
const BADGE_COLOR = "#7C3AED";
const DROP_FROM = 60;

export const SplitLoanBadge: React.FC<Props> = ({
  startFrame,
  centerX,
  centerY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 9, stiffness: 200, mass: 0.6 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: centerX,
        top: centerY,
        width: 0,
        height: 0,
      }}
    >
      <div
        style={{
          width: "max-content",
          translate: "-50% -50%",
          scale: 0.55 + 0.45 * pop,
          rotate: "6deg",
          opacity,
          transformOrigin: "center center",
        }}
      >
        <div style={{ translate: `0px ${(1 - pop) * -DROP_FROM}px` }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px 32px",
              borderRadius: 999,
              backgroundColor: BADGE_COLOR,
              color: "#FFFFFF",
              border: "2px solid rgba(255, 255, 255, 0.7)",
              boxShadow: "0 12px 34px rgba(124, 58, 237, 0.42)",
              fontFamily: FONT_FAMILY,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: 2.5,
              whiteSpace: "nowrap",
            }}
          >
            SPLIT LOAN
          </div>
        </div>
      </div>
    </div>
  );
};
