import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, NEW_HOME } from "./constants";
import { ForLeaseSign } from "./ForLeaseSign";

const HOUSE_HEIGHT = (NEW_HOME.houseSize * 104) / 120;
const BADGE_TOP = -HOUSE_HEIGHT / 2 - 58;

type Props = {
  readonly slamStart: number;
  readonly impactFrame: number;
  readonly forLeaseFrame: number;
  readonly exitStartFrame: number;
};

export const InvestmentStamp: React.FC<Props> = ({
  slamStart,
  impactFrame,
  forLeaseFrame,
  exitStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slamProgress = interpolate(frame, [slamStart, impactFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const opacity = interpolate(frame, [slamStart, slamStart + 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sinceImpact = frame - impactFrame;

  const squash = interpolate(sinceImpact, [0, 4, 14], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const shake =
    sinceImpact >= 0 && sinceImpact < 12
      ? Math.sin(sinceImpact * 2.6) * 7 * Math.exp(-sinceImpact / 4)
      : 0;

  const slamY = (1 - slamProgress) * -190;

  const grow = spring({
    frame: frame - exitStartFrame,
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.5 },
  });

  const shrink = spring({
    frame: frame - (exitStartFrame + 10),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const exitScale = Math.max(0, (1 + 0.18 * grow) * (1 - shrink));

  return (
    <div
      style={{
        position: "absolute",
        left: NEW_HOME.centerX,
        top: NEW_HOME.centerY,
        width: 0,
        height: 0,
        scale: exitScale,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: BADGE_TOP,
          translate: `calc(-50% + ${shake}px) ${slamY}px`,
          opacity,
          rotate: "2deg",
          scale: `${1.06 + 0.2 * squash} ${1.06 - 0.2 * squash}`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "14px 38px",
            borderRadius: 999,
            backgroundColor: COLORS.emerald,
            color: "#FFFFFF",
            border: "2px solid rgba(255, 255, 255, 0.75)",
            boxShadow: "0 16px 42px rgba(5, 150, 105, 0.45)",
            fontFamily: FONT_FAMILY,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
          }}
        >
          INVESTMENT
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 40,
          top: -18,
          scale: 1.1,
          transformOrigin: "center bottom",
        }}
      >
        <ForLeaseSign side="left" startFrame={forLeaseFrame} />
      </div>
    </div>
  );
};
