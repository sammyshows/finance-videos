import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./constants";
import { HouseBadge } from "./HouseBadge";
import { useHookTiming } from "./HookTimingContext";

const HOUSE_SIZE = 340;
const LEFT_HOUSE_X = 650;
const RIGHT_HOUSE_X = 1270;
const HOUSE_Y = 540;
const BADGE_DELAY = 16;

export const OverlayComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();

  const arrowIn = spring({
    frame: frame - timing.overlayArrowFrame,
    fps,
    config: { damping: 11, stiffness: 150, mass: 0.8 },
  });

  const arrowOpacity = interpolate(
    frame,
    [timing.overlayArrowFrame, timing.overlayArrowFrame + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <HouseBadge
        centerX={LEFT_HOUSE_X}
        centerY={HOUSE_Y}
        size={HOUSE_SIZE}
        badge="HOME"
        startFrame={timing.overlayHomeFrame}
        badgeFrame={timing.overlayHomeFrame + BADGE_DELAY}
        badgeBackground={COLORS.amber}
        badgeColor="#3B2205"
        badgeShadow="0 12px 34px rgba(217, 119, 6, 0.35)"
        rotate={-4}
      />

      <HouseBadge
        centerX={RIGHT_HOUSE_X}
        centerY={HOUSE_Y}
        size={HOUSE_SIZE}
        badge="INVESTMENT"
        startFrame={timing.overlayInvestmentFrame}
        badgeFrame={timing.overlayInvestmentFrame + BADGE_DELAY}
        badgeBackground={COLORS.emerald}
        badgeColor="#FFFFFF"
        badgeShadow="0 12px 34px rgba(5, 150, 105, 0.4)"
        rotate={4}
      />

      <div
        style={{
          position: "absolute",
          left: 820,
          top: 470,
          width: 280,
          height: 160,
          opacity: arrowOpacity,
          scale: 0.5 + 0.5 * arrowIn,
          translate: `${(1 - arrowIn) * -18}px 0px`,
          transformOrigin: "left center",
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 280 160" fill="none">
          <path
            d="M 24 96 C 90 70 160 66 232 80"
            fill="none"
            stroke={COLORS.amber}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 232 80 L 196 66 M 232 80 L 200 100"
            fill="none"
            stroke={COLORS.amber}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
