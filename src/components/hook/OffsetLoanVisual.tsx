import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_FAMILY, LAYOUT, formatUSD } from "./constants";

const LOAN_LEFT = LAYOUT.leftLoanX - LAYOUT.barWidth / 2;
const OFFSET_LEFT = LAYOUT.leftOffsetX - LAYOUT.barWidth / 2;
const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;
const OFFSET_TOP = LAYOUT.baselineY - LAYOUT.offsetHeight;
const BOUNDARY_Y = LAYOUT.baselineY - LAYOUT.barMaxHeight * 0.75;

export const OffsetLoanVisual: React.FC = () => {
  const frame = useCurrentFrame();

  const containerIn = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const containerScale = interpolate(frame, [75, 95], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const loanProgress = interpolate(frame, [90, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const offsetIn = interpolate(frame, [160, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const offsetProgress = interpolate(frame, [175, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const boundaryIn = interpolate(frame, [255, 267], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const loanHeight = LAYOUT.barMaxHeight * loanProgress;
  const loanValue = LAYOUT.loanMax * loanProgress;
  const offsetHeight = LAYOUT.offsetHeight * offsetProgress;
  const offsetValue = LAYOUT.offsetMax * offsetProgress;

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
            bottom: 0,
            height: Math.max(0, loanHeight - offsetHeight),
            backgroundColor: COLORS.blue,
            boxShadow: "0 0 40px rgba(59, 130, 246, 0.35)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: offsetHeight,
            backgroundColor: COLORS.emerald,
            opacity: 0.4,
            borderBottom:
              offsetHeight > 0.5
                ? "2px solid rgba(52, 211, 153, 0.9)"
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
          backgroundColor: "rgba(248, 250, 252, 0.55)",
          opacity: containerIn,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: OFFSET_LEFT,
          top: 686,
          width: 200,
          opacity: offsetIn,
          translate: `0px ${(1 - offsetIn) * 20}px`,
        }}
      >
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
          }}
        >
          {formatUSD(offsetValue)}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: OFFSET_LEFT,
          top: OFFSET_TOP,
          width: LAYOUT.barWidth,
          height: LAYOUT.offsetHeight,
          borderRadius: 16,
          backgroundColor: COLORS.track,
          border: `1px solid ${COLORS.trackBorder}`,
          overflow: "hidden",
          opacity: offsetIn,
          translate: `0px ${(1 - offsetIn) * 24}px`,
          scale: interpolate(frame, [160, 182], [0.88, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
          transformOrigin: "bottom center",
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
            boxShadow: "0 0 34px rgba(16, 185, 129, 0.4)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: LOAN_LEFT - 14,
          top: BOUNDARY_Y - 1,
          width: LAYOUT.barWidth + 28,
          height: 2,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(248, 250, 252, 0.85) 0px, rgba(248, 250, 252, 0.85) 9px, transparent 9px, transparent 18px)",
          opacity: boundaryIn,
          scale: `${boundaryIn} 1`,
          transformOrigin: "left center",
        }}
      />
    </div>
  );
};
