import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, formatUSD } from "./constants";
import { useHookTiming } from "./HookTimingContext";

const HAND_FONT =
  "'Bradley Hand', 'Segoe Print', 'Noteworthy', 'Comic Sans MS', cursive";

const TITLE = "Tax Deductible Interest";
const LOAN_PRINCIPAL = 800000;
const ANNUAL_RATE = 0.06;

export type TaxMathTiming = {
  readonly writeStart: number;
  readonly writeEnd: number;
  readonly underlineStart: number;
  readonly underlineEnd: number;
  readonly principalStart: number;
  readonly principalEnd: number;
  readonly rateStart: number;
  readonly rateEnd: number;
  readonly resultStart: number;
  readonly resultEnd: number;
  readonly circleStart: number;
  readonly circleEnd: number;
};

const revealClip = (progress: number) =>
  `inset(-40% ${(1 - progress) * 100}% -40% 0%)`;

type Props = {
  readonly principal?: number;
  readonly left?: number;
  readonly top?: number;
  readonly timing?: TaxMathTiming;
  readonly title?: string;
  readonly circleStart?: number;
  readonly circleEnd?: number;
  readonly showCircle?: boolean;
  readonly showPrincipal?: boolean;
  readonly resultValue?: number;
  readonly resultShiftY?: number;
  readonly fadeOutFrame?: number;
  readonly fadeOutDuration?: number;
};

export const TaxDeductibleInterest: React.FC<Props> = ({
  principal = LOAN_PRINCIPAL,
  left = 320,
  top = 400,
  timing,
  title = TITLE,
  circleStart,
  circleEnd,
  showCircle = true,
  showPrincipal = true,
  resultValue,
  resultShiftY = 0,
  fadeOutFrame,
  fadeOutDuration = 24,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hookTiming = useHookTiming();
  const t: TaxMathTiming =
    timing ?? {
      writeStart: hookTiming.taxWriteStart,
      writeEnd: hookTiming.taxWriteEnd,
      underlineStart: hookTiming.taxUnderlineStart,
      underlineEnd: hookTiming.taxUnderlineEnd,
      principalStart: hookTiming.taxPrincipalStart,
      principalEnd: hookTiming.taxPrincipalEnd,
      rateStart: hookTiming.taxRateStart,
      rateEnd: hookTiming.taxRateEnd,
      resultStart: hookTiming.taxResultStart,
      resultEnd: hookTiming.taxResultEnd,
      circleStart: hookTiming.taxCircleStart,
      circleEnd: hookTiming.taxCircleEnd,
    };
  const annualInterest = principal * ANNUAL_RATE;
  const total = resultValue ?? annualInterest;

  const highlightProgress = interpolate(
    frame,
    [hookTiming.taxHighlightStart, hookTiming.taxHighlightStart + 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const writeProgress = interpolate(
    frame,
    [t.writeStart, t.writeEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.5, 1),
    },
  );

  const writeOpacity = interpolate(
    frame,
    [t.writeStart - 2, t.writeStart + 3],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const penOpacity = interpolate(
    frame,
    [
      t.writeStart,
      t.writeStart + 6,
      t.writeEnd - 4,
      t.writeEnd + 4,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const underlineProgress = interpolate(
    frame,
    [t.underlineStart, t.underlineEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const principalIn = interpolate(
    frame,
    [t.principalStart, t.principalEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const rateIn = interpolate(
    frame,
    [t.rateStart, t.rateEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const resultIn = interpolate(
    frame,
    [t.resultStart, t.resultEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const circleProgress = interpolate(
    frame,
    [circleStart ?? t.circleStart, circleEnd ?? t.circleEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const resultPop = spring({
    frame: frame - t.resultStart,
    fps,
    config: { damping: 11, stiffness: 170, mass: 0.7 },
  });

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
        left,
        top,
        width: 700,
        scale: 0.85,
        opacity: fadeOutOpacity,
        transformOrigin: "left top",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          position: "relative",
          rotate: "-1.5deg",
          opacity: writeOpacity,
        }}
      >
        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: 0,
              top: "8%",
              height: "84%",
              width: `${highlightProgress * 100}%`,
              backgroundColor: "rgba(255, 255, 0, 0.78)",
              borderRadius: 6,
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              clipPath: revealClip(writeProgress),
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: HAND_FONT,
                fontSize: 42,
                fontWeight: 600,
                letterSpacing: 0.4,
                lineHeight: 1.05,
                whiteSpace: "nowrap",
                color: COLORS.primary,
                textShadow: "0 2px 8px rgba(15, 23, 42, 0.18)",
              }}
            >
              {title}
            </span>
          </div>
        </div>

        <span
          style={{
            position: "absolute",
            left: `${writeProgress * 100}%`,
            top: "54%",
            width: 7,
            height: 7,
            borderRadius: 999,
            backgroundColor: COLORS.emerald,
            boxShadow: "0 0 10px rgba(5, 150, 105, 0.65)",
            opacity: penOpacity,
            translate: "-50% -50%",
          }}
        />
      </div>

      <svg
        width={425}
        height={20}
        viewBox="0 0 620 20"
        fill="none"
        style={{
          display: "block",
          marginTop: -2,
          marginLeft: 2,
          overflow: "visible",
        }}
      >
        <path
          d="M4 10 C 96 3, 186 16, 298 9 C 402 3, 512 14, 616 7"
          stroke={COLORS.primary}
          strokeWidth={3.6}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - underlineProgress}
        />
      </svg>

      <div style={{ marginTop: 54 }}>
        {showPrincipal ? (
          <div
            style={{
              fontFamily: HAND_FONT,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: -0.6,
              color: COLORS.primary,
              fontVariantNumeric: "tabular-nums",
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                display: "inline-block",
                clipPath: revealClip(principalIn),
              }}
            >
              {formatUSD(principal)}
            </span>
            <span
              style={{
                display: "inline-block",
                marginLeft: 12,
                clipPath: revealClip(rateIn),
              }}
            >
              × 6%{" "}
              <span
                style={{
                  fontSize: 27,
                  fontWeight: 500,
                  letterSpacing: 0,
                  color: COLORS.primary,
                }}
              >
                annual interest
              </span>
            </span>
          </div>
        ) : null}

        <div
          style={{
            marginTop: 54,
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            opacity: resultIn,
            translate: `0px ${(1 - resultIn) * 12 + resultShiftY}px`,
          }}
        >
          <span
            style={{
              fontFamily: HAND_FONT,
              fontSize: 44,
              fontWeight: 500,
              color: COLORS.primary,
            }}
          >
            =
          </span>
          <span
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: HAND_FONT,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: COLORS.primary,
              fontVariantNumeric: "tabular-nums",
              scale: 0.86 + 0.14 * resultPop,
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                clipPath: revealClip(resultIn),
              }}
            >
              {formatUSD(total)}
            </span>
            <svg
              width={314}
              height={134}
              viewBox="0 0 280 120"
              fill="none"
              style={{
                position: "absolute",
                left: -40,
                top: -27,
                overflow: "visible",
                display: showCircle ? undefined : "none",
              }}
            >
              <path
                d="M18 68 C 8 38, 54 10, 116 12 C 170 13, 246 18, 260 50 C 274 82, 222 108, 148 112 C 82 115, 16 102, 10 74 C 4 52, 30 28, 68 17 C 92 10, 122 4, 154 8"
                stroke={COLORS.yellow}
                strokeWidth={3.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - circleProgress}
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};
