import { AbsoluteFill } from "remotion";

const GRAIN_FILTER_ID = "canvas-paper-grain";

export const CanvasBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 45%, #FAF8F5 0%, #EFECE6 82%)",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          backgroundPosition: "center",
          maskImage:
            "radial-gradient(circle at 50% 45%, #000 42%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 45%, #000 42%, transparent 82%)",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: 0.04,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      >
        <svg width="100%" height="100%">
          <filter id={GRAIN_FILTER_ID}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves={3}
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${GRAIN_FILTER_ID})`} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
