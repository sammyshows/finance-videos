import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CashFlowParticles } from "./CashFlowParticles";
import { DoodleAmount } from "./DoodleAmount";
import {
  COLORS,
  FONT_FAMILY,
  LAYOUT,
  attentionRamp,
  formatUSD,
} from "./constants";
import { useHookTiming } from "./HookTimingContext";

const LOAN_LEFT = LAYOUT.leftLoanX - LAYOUT.barWidth / 2;
const OFFSET_LEFT = LAYOUT.leftOffsetX - LAYOUT.barWidth / 2;
const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;
const OFFSET_TOP = LAYOUT.baselineY - LAYOUT.offsetHeight;
const BOUNDARY_Y = LAYOUT.baselineY - LAYOUT.barMaxHeight * 0.75;

const OFFSET_GROUP_TOP = 686;
const OFFSET_GROUP_HEIGHT = OFFSET_TOP + LAYOUT.offsetHeight - OFFSET_GROUP_TOP;

const OFFSET_TRAVEL = 25;

const DEPOSIT_EASE = Easing.bezier(0.85, 0, 0.15, 1);

type OffsetLoanVisualProps = {
  readonly attention?: boolean;
  readonly arrowFadeFrame?: number;
  readonly collapseStart?: number;
  readonly collapseEnd?: number;
  readonly fadeStart?: number;
  readonly extraLoanSlideX?: number;
};

export const OffsetLoanVisual: React.FC<OffsetLoanVisualProps> = ({
  attention: attentionEnabled = true,
  arrowFadeFrame,
  collapseStart,
  collapseEnd,
  fadeStart,
  extraLoanSlideX = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();
  const collapseFrom = collapseStart ?? timing.offsetCollapseStart;
  const collapseTo = collapseEnd ?? timing.offsetCollapseEnd;
  const arrowFadeAt = arrowFadeFrame ?? timing.offsetCollapseStart;
  const fadeFrom = fadeStart ?? timing.zoomBackStart;

  const depositBase = timing.offsetDepositFrame;
  const depositSegments = [
    { from: depositBase, to: depositBase + 30, start: 0, end: 0.5 },
    { from: depositBase + 54, to: depositBase + 86, start: 0.5, end: 1 },
  ];
  const depositProgressAt = (atFrame: number) => {
    let value = 0;
    for (const seg of depositSegments) {
      if (atFrame < seg.from) return value;
      if (atFrame <= seg.to) {
        const t = DEPOSIT_EASE((atFrame - seg.from) / (seg.to - seg.from));
        return seg.start + (seg.end - seg.start) * t;
      }
      value = seg.end;
    }
    return value;
  };
  const barProgressAt = (atFrame: number) =>
    depositProgressAt(atFrame - OFFSET_TRAVEL);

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

  const PULSE_HOLD = 22;
  const pulseScale = (start: number) => {
    const up = spring({
      frame: frame - start,
      fps,
      config: { damping: 7, stiffness: 220, mass: 0.6 },
    });
    const down = spring({
      frame: frame - (start + PULSE_HOLD),
      fps,
      config: { damping: 12, stiffness: 180, mass: 0.7 },
    });
    return 1 + 0.3 * up * (1 - down);
  };
  const amount200Scale = pulseScale(timing.amount200PulseFrame);
  const amount800Scale = pulseScale(timing.amount800PulseFrame);

  const loanSlideP = interpolate(
    frame,
    [timing.zoomBackStart, timing.zoomBackEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const loanShiftX = (LAYOUT.leftHomeX - LAYOUT.leftLoanX) * loanSlideP;

  const alignShiftX = interpolate(
    frame,
    [timing.offsetAlignFrame, timing.offsetAlignFrame + 60],
    [LAYOUT.leftHomeX - LAYOUT.leftLoanX, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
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

  const offsetIn = interpolate(
    frame,
    [timing.offsetAppearsFrame, timing.offsetAppearsFrame + 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const offsetProgress = barProgressAt(frame);

  const offsetEntranceScale = interpolate(
    frame,
    [timing.offsetAppearsFrame, timing.offsetAppearsFrame + 22],
    [0.88, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const attention = attentionEnabled
    ? attentionRamp(frame, timing.offsetAttention)
    : 0;

  const drainP = interpolate(
    frame,
    [collapseFrom, collapseTo],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const groupFade = interpolate(
    frame,
    [fadeFrom, fadeFrom + 12],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const groupScale = offsetEntranceScale;

  const yourMoneyFade = interpolate(
    frame,
    [collapseFrom, collapseFrom + 18],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const boundaryIn = interpolate(
    frame,
    [timing.leftArrowFrame - 10, timing.leftArrowFrame + 2],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const boundaryOut = interpolate(
    frame,
    [arrowFadeAt, arrowFadeAt + 18],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const taxSlideProgress = interpolate(
    frame,
    [timing.taxSlideStart, timing.taxSlideEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const taxSlideX = -timing.taxSlideDistance * taxSlideProgress;

  const doodleStart = timing.leftArrowFrame - 26;

  const doodleIn = interpolate(frame, [doodleStart, doodleStart + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const doodlePop = spring({
    frame: frame - doodleStart,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.7 },
  });

  const doodleDraw = interpolate(
    frame,
    [doodleStart + 2, doodleStart + 22],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const loanHeight = LAYOUT.barMaxHeight * loanProgress;
  const loanValue = LAYOUT.loanMax * loanProgress;
  const offsetFullHeight = LAYOUT.offsetHeight * offsetProgress;
  const offsetHeight = offsetFullHeight * (1 - drainP);
  const loanGreenHeight = offsetFullHeight * (1 - drainP);
  const offsetValue = LAYOUT.offsetMax * offsetProgress * (1 - drainP);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          translate: `${loanShiftX + alignShiftX + taxSlideX + extraLoanSlideX}px 0px`,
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
            scale: amount800Scale,
            transformOrigin: "left center",
          }}
        >
          {formatUSD(loanValue)}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT,
          top: LOAN_TOP - 24,
          fontFamily: FONT_FAMILY,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 1,
          color: "rgba(15, 23, 42, 0.55)",
          opacity: containerIn,
        }}
      >
        $800k cap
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
            bottom: 0,
            height: Math.max(0, loanHeight - loanGreenHeight),
            backgroundColor: COLORS.blue,
            boxShadow: "0 0 40px rgba(37, 99, 235, 0.28)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: loanGreenHeight,
            backgroundColor: COLORS.emerald,
            opacity: 0.4,
            borderBottom:
              loanGreenHeight > 0.5
                ? "2px solid rgba(5, 150, 105, 0.9)"
                : "none",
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
          backgroundColor: "rgba(15, 23, 42, 0.55)",
          opacity: containerIn,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: LAYOUT.leftLoanX,
          top: LOAN_TOP + LAYOUT.barMaxHeight / 2,
          translate: "-50% -50%",
          opacity: containerIn,
        }}
      >
        <DoodleAmount
          text="800k"
          startFrame={timing.amount600Start}
          color="#FFFFFF"
          drawFrames={timing.amountDrawFrames}
          fontSize={38}
        />
      </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: OFFSET_LEFT,
          top: OFFSET_GROUP_TOP,
          width: LAYOUT.barWidth,
          height: OFFSET_GROUP_HEIGHT,
          opacity: offsetIn * groupFade,
          translate: `0px ${(1 - offsetIn) * 22}px`,
          scale: `${groupScale} ${groupScale}`,
          transformOrigin: "center center",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: 200 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontFamily: FONT_FAMILY,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 2.5,
              color: COLORS.muted,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                backgroundColor: COLORS.emerald,
              }}
            />
            OFFSET ACCOUNT
          </div>
          <div
            style={{
              marginTop: 2,
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: -0.4,
              color: COLORS.primary,
              fontVariantNumeric: "tabular-nums",
              scale: amount200Scale,
              transformOrigin: "left center",
            }}
          >
            {formatUSD(offsetValue)}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            top: OFFSET_TOP - OFFSET_GROUP_TOP,
            width: LAYOUT.barWidth,
            height: LAYOUT.offsetHeight,
            borderRadius: 16,
            backgroundColor: COLORS.track,
            border: `1px solid ${COLORS.trackBorder}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: offsetHeight,
              backgroundColor: COLORS.emerald,
              boxShadow: "0 0 34px rgba(5, 150, 105, 0.35)",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            top: OFFSET_TOP - OFFSET_GROUP_TOP,
            width: LAYOUT.barWidth,
            height: LAYOUT.offsetHeight,
            borderRadius: 16,
            boxShadow: "0 0 44px 10px rgba(5, 150, 105, 0.45)",
            opacity: attention,
            pointerEvents: "none",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: OFFSET_LEFT + LAYOUT.barWidth + 12,
          top: OFFSET_TOP - 44,
          rotate: "-6deg",
          opacity: doodleIn * yourMoneyFade,
          scale: 0.8 + 0.2 * doodlePop,
          transformOrigin: "left bottom",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily:
              "'Bradley Hand', 'Segoe Print', 'Noteworthy', cursive",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 0.4,
            color: COLORS.amber,
            whiteSpace: "nowrap",
            textShadow: "0 2px 10px rgba(15, 23, 42, 0.18)",
          }}
        >
          your money
        </div>
        <svg
          width={130}
          height={13}
          viewBox="0 0 130 13"
          fill="none"
          style={{ marginTop: -2, marginLeft: -4, overflow: "visible" }}
        >
          <path
            d="M3 8 C 29 3, 57 10, 86 6 C 103 3, 117 6, 126 8"
            stroke={COLORS.amber}
            strokeWidth={3}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - doodleDraw}
          />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT - 14,
          top: BOUNDARY_Y - 1,
          width: LAYOUT.barWidth + 28,
          height: 2,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.6) 0px, rgba(15, 23, 42, 0.6) 9px, transparent 9px, transparent 18px)",
          opacity: boundaryIn * boundaryOut,
          scale: `${boundaryIn} 1`,
          translate: `${loanShiftX + alignShiftX + taxSlideX + extraLoanSlideX}px 0px`,
          transformOrigin: "left center",
        }}
      />

      <CashFlowParticles
        startFrame={depositBase + 5}
        endFrame={depositBase + 40}
        centerX={LAYOUT.leftOffsetX}
        startY={LAYOUT.baselineY - 300}
        spreadX={120}
        getTargetY={(atFrame) =>
          LAYOUT.baselineY - LAYOUT.offsetHeight * barProgressAt(atFrame)
        }
        color={COLORS.emerald}
        count={2}
        travel={OFFSET_TRAVEL}
      />

      <CashFlowParticles
        startFrame={depositBase + 60}
        endFrame={depositBase + 100}
        centerX={LAYOUT.leftOffsetX}
        startY={LAYOUT.baselineY - 300}
        spreadX={120}
        getTargetY={(atFrame) =>
          LAYOUT.baselineY - LAYOUT.offsetHeight * barProgressAt(atFrame)
        }
        color={COLORS.emerald}
        count={2}
        travel={OFFSET_TRAVEL}
      />
    </div>
  );
};
