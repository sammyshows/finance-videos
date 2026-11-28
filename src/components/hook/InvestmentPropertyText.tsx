import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, TIMING } from "./constants";

export const InvestmentPropertyText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - TIMING.propertyTextIn,
    fps,
    config: { damping: 10, stiffness: 180, mass: 0.7 },
  });

  const opacityIn = interpolate(
    frame,
    [TIMING.propertyTextIn, TIMING.propertyTextIn + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const fadeOut = interpolate(
    frame,
    [TIMING.propertyTextOut, TIMING.propertyTextOut + 20],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 300,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: -1.5,
          color: COLORS.primary,
          opacity: opacityIn * fadeOut,
          scale: 0.6 + 0.4 * pop,
          translate: `0px ${(1 - pop) * 18}px`,
          textShadow: "0 8px 30px rgba(15, 23, 42, 0.12)",
        }}
      >
        Investment Property
      </div>
    </div>
  );
};
