import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "./constants";

type Props = {
  readonly side: "left" | "right";
  readonly startFrame: number;
};

export const ForLeaseSign: React.FC<Props> = ({ side, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLeft = side === "left";

  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 9, stiffness: 210, mass: 0.55 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: isLeft ? 34 : -124,
        top: 4,
        width: 90,
        height: 104,
        opacity,
        scale: 0.4 + 0.6 * pop,
        translate: `0px ${(1 - pop) * 12}px`,
        rotate: isLeft ? "-6deg" : "6deg",
        transformOrigin: "center bottom",
        filter: "drop-shadow(0 10px 16px rgba(15, 23, 42, 0.2))",
      }}
    >
      <svg width={90} height={104} viewBox="0 0 90 104" fill="none">
        <ellipse cx="45.5" cy="99" rx="17" ry="3.5" fill="rgba(15, 23, 42, 0.15)" />
        <rect x="42" y="42" width="7" height="56" rx="2" fill="#78350F" />
        <rect
          x="5"
          y="6"
          width="80"
          height="40"
          rx="6"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="2"
        />
        <text
          x="45"
          y="31"
          textAnchor="middle"
          fontFamily={FONT_FAMILY}
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.3"
          fill="#3B2205"
        >
          FOR LEASE
        </text>
      </svg>
    </div>
  );
};
