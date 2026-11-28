import { Banknote } from "lucide-react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

type Props = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly centerX: number;
  readonly startY: number;
  readonly spreadX: number;
  readonly getTargetY: (frame: number) => number;
  readonly color: string;
  readonly count?: number;
  readonly travel?: number;
};

export const CashFlowParticles: React.FC<Props> = ({
  startFrame,
  endFrame,
  centerX,
  startY,
  spreadX,
  getTargetY,
  color,
  count = 7,
  travel = 20,
}) => {
  const frame = useCurrentFrame();
  const spawnSpan = Math.max(1, endFrame - startFrame - travel);

  const icons = Array.from({ length: count }, (_, i) => {
    const spawn = startFrame + (spawnSpan * i) / Math.max(1, count - 1);
    const local = frame - spawn;

    if (local < 0 || local > travel) {
      return null;
    }

    const progress = interpolate(local, [0, travel], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    });

    const direction = i % 2 === 0 ? -1 : 1;
    const startX = centerX + direction * (spreadX + (i % 3) * 26);
    const targetX = centerX + direction * (18 + (i % 2) * 10);
    const targetY = getTargetY(spawn + travel);
    const x = interpolate(progress, [0, 1], [startX, targetX]);
    const y = interpolate(progress, [0, 1], [startY + (i % 3) * 22, targetY]);
    const opacity = interpolate(progress, [0, 0.12, 0.72, 1], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const scale = interpolate(progress, [0, 0.7, 1], [0.65, 1, 0.35]);
    const rotate = direction * interpolate(progress, [0, 1], [22, -12]);

    return (
      <Banknote
        key={i}
        size={52}
        strokeWidth={2.2}
        color={color}
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`,
          opacity,
          filter: "drop-shadow(0 2px 6px rgba(15, 23, 42, 0.2))",
        }}
      />
    );
  });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {icons}
    </div>
  );
};
