import { Easing, interpolate, useCurrentFrame } from "remotion";

const HAND_FONT =
  "'Bradley Hand', 'Segoe Print', 'Noteworthy', 'Comic Sans MS', cursive";

type Props = {
  readonly text: string;
  readonly startFrame: number;
  readonly color: string;
  readonly drawFrames?: number;
  readonly fontSize?: number;
  readonly rotate?: number;
  readonly shadowColor?: string;
};

export const DoodleAmount: React.FC<Props> = ({
  text,
  startFrame,
  color,
  drawFrames = 20,
  fontSize = 64,
  rotate = -4,
  shadowColor = "rgba(15, 23, 42, 0.35)",
}) => {
  const frame = useCurrentFrame();

  const write = interpolate(
    frame,
    [startFrame, startFrame + drawFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.5, 1),
    },
  );

  const opacity = interpolate(frame, [startFrame, startFrame + 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const penOpacity = interpolate(
    frame,
    [
      startFrame,
      startFrame + 4,
      startFrame + drawFrames - 4,
      startFrame + drawFrames + 2,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const penSize = Math.max(6, fontSize * 0.11);
  const isMultiline = text.includes("\n");

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        rotate: `${rotate}deg`,
        opacity,
        pointerEvents: "none",
        textAlign: "left",
      }}
    >
      <span
        style={{
          display: "inline-block",
          fontFamily: HAND_FONT,
          fontSize,
          fontWeight: 700,
          letterSpacing: -1,
          lineHeight: 1.15,
          whiteSpace: isMultiline ? "pre" : "nowrap",
          color,
          clipPath: `inset(-35% ${(1 - write) * 100}% -35% 0%)`,
          textShadow: `0 2px 12px ${shadowColor}`,
        }}
      >
        {text}
      </span>
      <span
        style={{
          position: "absolute",
          left: `${write * 100}%`,
          top: "50%",
          width: penSize,
          height: penSize,
          borderRadius: 999,
          backgroundColor: color,
          boxShadow: `0 0 10px ${color}`,
          opacity: penOpacity,
          translate: "-50% -50%",
        }}
      />
    </div>
  );
};
