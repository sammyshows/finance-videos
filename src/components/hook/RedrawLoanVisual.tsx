import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CashFlowParticles } from "./CashFlowParticles";
import { DoodleAmount } from "./DoodleAmount";
import { COLORS, FONT_FAMILY, LAYOUT, formatUSD } from "./constants";
import { useHookTiming } from "./HookTimingContext";

const LOAN_LEFT = LAYOUT.rightLoanX - LAYOUT.barWidth / 2;
const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;
const BRACKET_GAP = 18;
const BRACKET_CAP = 22;
const BRACKET_X = LOAN_LEFT - BRACKET_GAP - BRACKET_CAP;

type RedrawLoanVisualProps = {
  readonly extraSlideX?: number;
  readonly barScale?: number;
  readonly splitProgress?: number;
  readonly splitOffsetX?: number;
  readonly privateBarScale?: number;
  readonly investmentScale?: number;
};

export const RedrawLoanVisual: React.FC<RedrawLoanVisualProps> = ({
  extraSlideX = 0,
  barScale = 1,
  splitProgress = 0,
  splitOffsetX = 0,
  privateBarScale = 1,
  investmentScale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();

  const containerIn = interpolate(
    frame,
    [timing.barsRiseFrame, timing.barsRiseFrame + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const containerScale = interpolate(
    frame,
    [timing.barsRiseFrame, timing.barsRiseFrame + 20],
    [0.68, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const loanProgress = interpolate(
    frame,
    [timing.loansFillFrame, timing.loansFillFrame + 55],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    },
  );

  const redrawProgressAt = (atFrame: number) =>
    interpolate(
      atFrame,
      [timing.redrawDropFrame, timing.redrawDropFrame + 70],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.4, 0, 0.2, 1),
      },
    );

  const regrow = interpolate(
    frame,
    [timing.regrowStart, timing.regrowEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.45, 0, 0.25, 1),
    },
  );

  const redrawProgress = redrawProgressAt(frame) * (1 - regrow);

  const activeHeight =
    LAYOUT.barMaxHeight * loanProgress -
    LAYOUT.offsetHeight * redrawProgress;
  const ghostHeight = LAYOUT.offsetHeight * redrawProgress;
  const activeValue =
    (LAYOUT.loanMax * loanProgress -
      LAYOUT.offsetMax * redrawProgress -
      LAYOUT.offsetMax * splitProgress) *
    barScale *
    privateBarScale;

  const addedHeight = LAYOUT.offsetHeight * regrow;
  const baseHeight = Math.max(0, activeHeight - addedHeight);

  const blueHeight = baseHeight * barScale * privateBarScale;
  const orangeHeight = addedHeight * barScale * investmentScale;

  const trackHeight = LAYOUT.barMaxHeight - LAYOUT.offsetHeight * splitProgress;
  const trackTop = LAYOUT.baselineY - trackHeight;

  const orangeStartCenterY = LOAN_TOP + orangeHeight / 2;
  const orangeEndCenterY = LAYOUT.baselineY - orangeHeight / 2;
  const orangeArc = 50 * Math.sin(Math.PI * splitProgress);
  const orangeCenterY =
    orangeStartCenterY +
    (orangeEndCenterY - orangeStartCenterY) * splitProgress -
    orangeArc;

  const capFade = interpolate(splitProgress, [0, 0.3], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseStart = timing.redrawDropFrame + 100;

  const pulseUp = spring({
    frame: frame - pulseStart,
    fps,
    config: { damping: 7, stiffness: 190, mass: 0.6 },
  });

  const pulseDown = spring({
    frame: frame - (pulseStart + 20),
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  const balanceScale = 1 + 0.5 * pulseUp * (1 - pulseDown);

  const slideProgress = interpolate(
    frame,
    [timing.taxSlideStart, timing.taxSlideEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const slideX = timing.taxSlideDistance * slideProgress;

  const bracketDraw = interpolate(
    frame,
    [timing.measureBracketStart, timing.measureBracketStart + timing.measureBracketDraw],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const bracketOpacity = interpolate(
    frame,
    [timing.measureBracketStart, timing.measureBracketStart + 4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        translate: `${slideX + extraSlideX}px 0px`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: LAYOUT.baselineY + 1,
          width: LAYOUT.barWidth,
          height: 1,
          backgroundColor: "rgba(100, 116, 139, 0.25)",
          opacity: containerIn,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: 318 + LAYOUT.offsetHeight * splitProgress,
          width: 200,
          opacity: containerIn,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: 2.5,
            color: COLORS.muted,
          }}
        >
          ACTIVE LOAN
        </div>
        <div
          style={{
            marginTop: 2,
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: -0.5,
            color: COLORS.primary,
            fontVariantNumeric: "tabular-nums",
            scale: balanceScale,
            transformOrigin: "left center",
          }}
        >
          {formatUSD(activeValue)}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: LOAN_TOP - 24,
          width: LAYOUT.barWidth,
          textAlign: "right",
          fontFamily: FONT_FAMILY,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 1,
          color: "rgba(15, 23, 42, 0.55)",
          opacity: containerIn * capFade,
        }}
      >
        $800k cap
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: trackTop,
          width: LAYOUT.barWidth,
          height: trackHeight,
          borderRadius: 18,
          backgroundColor: COLORS.track,
          border: `1px solid ${COLORS.trackBorder}`,
          overflow: "hidden",
          opacity: containerIn,
          scale: containerScale,
          transformOrigin: "bottom center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: ghostHeight,
            backgroundColor: COLORS.ghost,
            border:
              ghostHeight > 0.5
                ? `1.5px dashed ${COLORS.ghostBorder}`
                : "none",
            borderRadius: "14px 14px 0 0",
            boxSizing: "border-box",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: blueHeight,
            backgroundColor: COLORS.blue,
            boxShadow: "0 0 40px rgba(37, 99, 235, 0.28)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: blueHeight,
            height: orangeHeight,
            opacity: splitProgress > 0 ? 0 : 1,
            backgroundColor: COLORS.yellow,
            boxShadow:
              addedHeight > 0.5 ? "0 0 34px rgba(245, 158, 11, 0.45)" : "none",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: orangeCenterY - orangeHeight / 2,
          width: LAYOUT.barWidth,
          height: orangeHeight,
          borderRadius: 18,
          translate: `${splitOffsetX * splitProgress}px 0px`,
          opacity: splitProgress > 0 ? 1 : 0,
          backgroundColor: COLORS.yellow,
          boxShadow: "0 0 34px rgba(245, 158, 11, 0.45)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT - 12,
          top: LOAN_TOP - 1,
          width: LAYOUT.barWidth + 24,
          height: 2,
          borderRadius: 2,
          backgroundColor: "rgba(15, 23, 42, 0.55)",
          opacity: containerIn * capFade,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: LAYOUT.rightLoanX,
          top: LOAN_TOP + LAYOUT.offsetHeight / 2,
          translate: "-50% -50%",
          opacity: containerIn,
        }}
      >
        <DoodleAmount
          text="200k"
          startFrame={timing.amount150Start}
          color="#FFFFFF"
          drawFrames={timing.amountDrawFrames}
          fontSize={38}
          rotate={-5}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: LAYOUT.rightLoanX,
          top: LOAN_TOP + LAYOUT.offsetHeight +
            (LAYOUT.barMaxHeight - LAYOUT.offsetHeight) / 2,
          translate: "-50% -50%",
          opacity: containerIn,
        }}
      >
        <DoodleAmount
          text="600k"
          startFrame={timing.amount450Start}
          color="#FFFFFF"
          drawFrames={timing.amountDrawFrames}
          fontSize={38}
        />
      </div>

      <CashFlowParticles
        startFrame={timing.redrawDropFrame}
        endFrame={timing.redrawDropFrame + 70}
        centerX={LAYOUT.rightLoanX}
        startY={LOAN_TOP - 120}
        spreadX={150}
        getTargetY={(atFrame) =>
          LOAN_TOP + LAYOUT.offsetHeight * redrawProgressAt(atFrame)
        }
        color={COLORS.emerald}
      />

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
          text={"private use\n(not deductible)"}
          startFrame={timing.measureNoteStart}
          color={COLORS.primary}
          drawFrames={18}
          fontSize={20}
          rotate={-5}
        />
      </div>
    </div>
  );
};
