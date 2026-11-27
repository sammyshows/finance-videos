import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CashFlowParticles } from "./CashFlowParticles";
import { COLORS, FONT_FAMILY, LAYOUT, TIMING, formatUSD } from "./constants";

const LOAN_LEFT = LAYOUT.rightLoanX - LAYOUT.barWidth / 2;
const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;

export const RedrawLoanVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerIn = interpolate(frame, [150, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const containerScale = interpolate(frame, [150, 170], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const loanProgress = interpolate(frame, [180, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const redrawProgressAt = (atFrame: number) =>
    interpolate(atFrame, [630, 700], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });

  const regrow = interpolate(
    frame,
    [TIMING.regrowStart, TIMING.regrowEnd],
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
  const activeValue = LAYOUT.loanMax * loanProgress - LAYOUT.offsetMax * redrawProgress;

  const addedHeight = LAYOUT.offsetHeight * regrow;
  const baseHeight = Math.max(0, activeHeight - addedHeight);

  const pulseStart = 730;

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

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: LAYOUT.baselineY + 1,
          width: LAYOUT.barWidth,
          height: 1,
          backgroundColor: "rgba(148, 163, 184, 0.18)",
          opacity: containerIn,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: 318,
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
          color: "rgba(248, 250, 252, 0.55)",
          opacity: containerIn,
        }}
      >
        $600k cap
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: LOAN_TOP,
          width: LAYOUT.barWidth,
          height: LAYOUT.barMaxHeight,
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
            height: baseHeight,
            backgroundColor: COLORS.blue,
            boxShadow: "0 0 40px rgba(59, 130, 246, 0.35)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: baseHeight,
            height: addedHeight,
            backgroundColor: COLORS.yellow,
            boxShadow:
              addedHeight > 0.5 ? "0 0 34px rgba(250, 204, 21, 0.5)" : "none",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT - 12,
          top: LOAN_TOP - 1,
          width: LAYOUT.barWidth + 24,
          height: 2,
          borderRadius: 2,
          backgroundColor: "rgba(248, 250, 252, 0.55)",
          opacity: containerIn,
        }}
      />

      <CashFlowParticles
        startFrame={630}
        endFrame={700}
        centerX={LAYOUT.rightLoanX}
        startY={LOAN_TOP - 120}
        spreadX={150}
        getTargetY={(atFrame) =>
          LOAN_TOP + LAYOUT.offsetHeight * redrawProgressAt(atFrame)
        }
        color={COLORS.emerald}
      />
    </div>
  );
};
