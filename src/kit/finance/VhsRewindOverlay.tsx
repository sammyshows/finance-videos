import { AbsoluteFill, interpolate } from "remotion";

type Props = {
  readonly localFrame: number;
  readonly durationInFrames?: number;
  readonly fadeOutStart?: number;
};

const TRACKING_BARS = [
  { speed: 8.5, offset: 40, height: 54, opacity: 0.14 },
  { speed: 13.5, offset: 420, height: 30, opacity: 0.1 },
  { speed: 6.2, offset: 780, height: 82, opacity: 0.08 },
] as const;

const RewindGlyph: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const flicker = 0.9 + 0.1 * Math.sin(frame * 0.8);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 520,
        height: 340,
        transform: "translate(-50%, -50%) rotate(180deg)",
        opacity: flicker,
        filter: "blur(5px) drop-shadow(0 0 38px rgba(100, 116, 139, 0.55))",
        mixBlendMode: "multiply",
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 520 340" fill="none">
        <polygon points="0,20 210,170 0,320" fill="#94A3B8" />
        <polygon points="240,20 450,170 240,320" fill="#94A3B8" />
      </svg>
    </div>
  );
};

export const VhsRewindOverlay: React.FC<Props> = ({
  localFrame,
  durationInFrames = 90,
  fadeOutStart = 75,
}) => {
  const exitOpacity = interpolate(
    localFrame,
    [fadeOutStart, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 4px)",
          opacity: 0.62 * exitOpacity,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255, 0, 72, 0.16) 0%, transparent 13%, transparent 87%, rgba(0, 220, 255, 0.16) 100%)",
          mixBlendMode: "screen",
          opacity: 0.55 * exitOpacity,
        }}
      />

      {TRACKING_BARS.map((bar, index) => {
        const travel = 1080 + bar.height;
        const y = ((localFrame * bar.speed + bar.offset) % travel) - bar.height;

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: y,
              height: bar.height,
              opacity: bar.opacity * exitOpacity,
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.42) 30%, rgba(255,255,255,0.08) 56%, rgba(0,0,0,0.22) 74%, rgba(255,255,255,0) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.24) 0px, rgba(255,255,255,0.24) 2px, transparent 2px, transparent 7px)",
              filter: "blur(1.2px)",
              mixBlendMode: "screen",
            }}
          />
        );
      })}

      <AbsoluteFill style={{ opacity: exitOpacity }}>
        <RewindGlyph frame={localFrame} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
