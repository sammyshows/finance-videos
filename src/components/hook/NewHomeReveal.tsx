import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, NEW_HOME, TIMING } from "./constants";
import { HouseGraphic } from "./HouseHeader";

const HOUSE_HEIGHT = (NEW_HOME.houseSize * 104) / 120;
const BADGE_TOP = -HOUSE_HEIGHT / 2 - 58;

export const NewHomeReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame: frame - NEW_HOME.revealFrame,
    fps,
    config: { damping: 13, stiffness: 120, mass: 0.9 },
  });

  const badgeIn = spring({
    frame: frame - NEW_HOME.badgeFrame,
    fps,
    config: { damping: 9, stiffness: 210, mass: 0.6 },
  });

  const badgeOpacity = interpolate(
    frame,
    [NEW_HOME.badgeFrame, NEW_HOME.badgeFrame + 4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const impact = interpolate(
    frame,
    [NEW_HOME.badgeFrame + 5, NEW_HOME.badgeFrame + 9, NEW_HOME.badgeFrame + 22],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  const landing = interpolate(
    frame,
    [TIMING.mergeEnd, TIMING.mergeEnd + 7, TIMING.mergeEnd + 24],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const houseScale = reveal * (1 + 0.06 * impact + 0.1 * landing);

  const fadeOut = interpolate(
    frame,
    [TIMING.newHomeOutStart, TIMING.newHomeOutEnd],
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
        left: NEW_HOME.centerX,
        top: NEW_HOME.centerY,
        width: 0,
        height: 0,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -NEW_HOME.houseSize / 2,
          top: -HOUSE_HEIGHT / 2,
          width: NEW_HOME.houseSize,
          height: HOUSE_HEIGHT,
          opacity: reveal,
          scale: houseScale,
          translate: `0px ${(1 - reveal) * 26}px`,
          transformOrigin: "center bottom",
          filter: "drop-shadow(0 18px 30px rgba(15, 23, 42, 0.2))",
        }}
      >
        <HouseGraphic size={NEW_HOME.houseSize} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: BADGE_TOP,
          translate: `-50% ${(1 - badgeIn) * -90}px`,
          scale: 0.55 + 0.45 * badgeIn,
          rotate: "-4deg",
          opacity: badgeOpacity,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: COLORS.amber,
            color: "#3B2205",
            border: "2px solid rgba(255, 255, 255, 0.7)",
            boxShadow: "0 12px 34px rgba(217, 119, 6, 0.35)",
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
          }}
        >
          NEW HOME
        </div>
      </div>
    </div>
  );
};
