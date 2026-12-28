import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "./constants";

type Props = {
  readonly startFrame: number;
  readonly width?: number;
};

const RISE_FROM = 340;

export const SoldSign: React.FC<Props> = ({ startFrame, width = 110 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 11, stiffness: 150, mass: 0.7 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const height = (width * 174) / 150;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        translate: "-50% -50%",
        opacity,
        rotate: "-4deg",
        scale: 0.7 + 0.3 * drop,
        filter: "drop-shadow(0 16px 26px rgba(15, 23, 42, 0.25))",
      }}
    >
      <div style={{ translate: `0px ${(1 - drop) * RISE_FROM}px` }}>
        <svg
          width={width}
          height={height}
          viewBox="0 0 150 174"
          fill="none"
        >
          <ellipse
            cx="75"
            cy="168"
            rx="27"
            ry="5.5"
            fill="rgba(15, 23, 42, 0.15)"
          />
          <rect x="69" y="66" width="12" height="100" rx="3" fill="#78350F" />
          <rect
            x="7"
            y="6"
            width="136"
            height="68"
            rx="12"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="4"
          />
          <rect
            x="17"
            y="16"
            width="116"
            height="48"
            rx="8"
            fill="none"
            stroke="rgba(255, 255, 255, 0.85)"
            strokeWidth="3"
          />
          <text
            x="75"
            y="55"
            textAnchor="middle"
            fontFamily={FONT_FAMILY}
            fontSize="34"
            fontWeight="900"
            letterSpacing="3.5"
            fill="#FFFFFF"
          >
            SOLD
          </text>
        </svg>
      </div>
    </div>
  );
};
