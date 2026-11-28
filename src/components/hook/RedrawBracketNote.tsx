import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, LAYOUT } from "./constants";
import { DoodleAmount } from "./DoodleAmount";

const LOAN_LEFT = LAYOUT.rightLoanX - LAYOUT.barWidth / 2;
const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;
const BRACKET_GAP = 18;
const BRACKET_CAP = 22;
const BRACKET_X = LOAN_LEFT - BRACKET_GAP - BRACKET_CAP;

type Props = {
  readonly bracketStart: number;
  readonly noteStart: number;
  readonly slideX: number;
  readonly noteText?: string;
  readonly fadeOutFrame?: number;
  readonly fadeOutDuration?: number;
};

export const RedrawBracketNote: React.FC<Props> = ({
  bracketStart,
  noteStart,
  slideX,
  noteText = "income producing\n(tax deductible)",
  fadeOutFrame,
  fadeOutDuration = 24,
}) => {
  const frame = useCurrentFrame();

  const bracketDraw = interpolate(
    frame,
    [bracketStart, bracketStart + 22],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const bracketOpacity = interpolate(
    frame,
    [bracketStart, bracketStart + 4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const fadeOutOpacity =
    fadeOutFrame === undefined
      ? 1
      : interpolate(frame, [fadeOutFrame, fadeOutFrame + fadeOutDuration], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        translate: `${slideX}px 0px`,
        opacity: fadeOutOpacity,
      }}
    >
      <svg
        width={BRACKET_CAP + 4}
        height={LAYOUT.offsetHeight + 4}
        viewBox={`0 0 ${BRACKET_CAP + 4} ${LAYOUT.offsetHeight + 4}`}
        fill="none"
        style={{
          position: "absolute",
          left: BRACKET_X,
          top: LOAN_TOP - 2,
          overflow: "visible",
          opacity: bracketOpacity,
          filter: "drop-shadow(0 2px 4px rgba(15, 23, 42, 0.15))",
        }}
      >
        <path
          d={`M ${BRACKET_CAP + 2} 2 L 2 2 L 2 ${
            LAYOUT.offsetHeight + 2
          } L ${BRACKET_CAP + 2} ${LAYOUT.offsetHeight + 2}`}
          stroke={COLORS.primary}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - bracketDraw}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: BRACKET_X - 8,
          top: LOAN_TOP + LAYOUT.offsetHeight / 2,
          translate: "-100% -50%",
          textAlign: "right",
        }}
      >
        <DoodleAmount
          text={noteText}
          startFrame={noteStart}
          color={COLORS.primary}
          drawFrames={18}
          fontSize={20}
          rotate={-5}
        />
      </div>
    </div>
  );
};
