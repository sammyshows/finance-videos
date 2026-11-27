import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, LAYOUT } from "./constants";
import { ForLeaseSign } from "./ForLeaseSign";

type Props = {
  readonly side: "left" | "right";
  readonly centerX: number;
  readonly startFrame: number;
  readonly badgeFrame: number;
  readonly forLeaseFrame?: number;
};

export const HouseGraphic: React.FC<{ readonly size?: number }> = ({
  size = 120,
}) => {
  return (
    <svg
      width={size}
      height={(size * 104) / 120}
      viewBox="0 0 120 104"
      fill="none"
    >
      <ellipse cx="60" cy="98" rx="44" ry="5" fill="rgba(0, 0, 0, 0.35)" />
      <rect x="82" y="18" width="12" height="24" rx="2" fill="#B45309" />
      <rect x="80" y="15" width="16" height="5" rx="2" fill="#92400E" />
      <path
        d="M8 52 L60 9 L112 52 Z"
        fill="#FBBF24"
        stroke="#F59E0B"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="20" y="48" width="80" height="48" rx="4" fill="#F4E7D3" />
      <rect x="88" y="48" width="12" height="48" fill="#E3D2B8" />
      <circle
        cx="60"
        cy="34"
        r="7"
        fill="#3B82F6"
        stroke="#F8FAFC"
        strokeWidth="2"
      />
      <rect x="29" y="60" width="18" height="18" rx="3" fill="#3B82F6" />
      <path
        d="M38 60 V78 M29 69 H47"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="73" y="60" width="18" height="18" rx="3" fill="#3B82F6" />
      <path
        d="M82 60 V78 M73 69 H91"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="51" y="68" width="18" height="28" rx="3" fill="#10B981" />
      <circle cx="65" cy="82" r="1.8" fill="#FBBF24" />
      <rect x="18" y="94" width="84" height="4" rx="2" fill="#334155" />
      <circle cx="18" cy="90" r="8" fill="#059669" />
      <circle cx="102" cy="90" r="8" fill="#059669" />
    </svg>
  );
};

export const HouseHeader: React.FC<Props> = ({
  side,
  centerX,
  startFrame,
  badgeFrame,
  forLeaseFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
  });

  const pop = spring({
    frame: frame - badgeFrame,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.6 },
  });

  const isLeft = side === "left";

  return (
    <div
      style={{
        position: "absolute",
        left: centerX,
        top: LAYOUT.houseY,
        width: 0,
        height: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -92,
          top: -74,
          width: 184,
          height: 148,
          borderRadius: 26,
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          opacity: entrance,
          scale: entrance,
          translate: `0px ${(1 - entrance) * 26}px`,
        }}
      >
        <HouseGraphic />
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: 3.5,
            color: COLORS.muted,
          }}
        >
          HOME
        </span>
      </div>

      {forLeaseFrame !== undefined ? (
        <ForLeaseSign side={side} startFrame={forLeaseFrame} />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: isLeft ? 80 : -80,
          top: -110,
          translate: "-50% 0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: isLeft ? COLORS.emerald : COLORS.blue,
            color: isLeft ? "#04231A" : "#FFFFFF",
            border: "2px solid rgba(248, 250, 252, 0.22)",
            boxShadow: isLeft
              ? "0 10px 30px rgba(16, 185, 129, 0.35)"
              : "0 10px 30px rgba(59, 130, 246, 0.35)",
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            rotate: isLeft ? "-4deg" : "4deg",
            scale: pop,
            translate: `0px ${(1 - pop) * 14}px`,
            opacity: interpolate(frame, [badgeFrame, badgeFrame + 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {isLeft ? "OFFSET" : "REDRAW"}
        </div>
      </div>
    </div>
  );
};
