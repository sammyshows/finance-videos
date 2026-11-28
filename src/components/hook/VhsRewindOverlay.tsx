import { AbsoluteFill, interpolate } from "remotion";
import {
  CASH_BAG_EXIT_FRAME,
  END_OF_TRAP_FRAME,
  REWIND_DURATION_IN_FRAMES,
  REWIND_FADE_OUT_START,
  REWIND_TIMECODE_END_SECONDS,
  REWIND_TIMECODE_START_SECONDS,
} from "./constants";

const MONO_FONT =
  '"SFMono-Regular", "SF Mono", ui-monospace, Menlo, Consolas, monospace';

type Props = {
  readonly localFrame: number;
  readonly drivenFrame: number;
};

const formatTimecode = (totalSeconds: number) => {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
};

const RewindTriangles: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const leftPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.72));
  const rightPulse =
    0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.72 + Math.PI));

  return (
    <svg
      width={62}
      height={38}
      viewBox="0 0 62 38"
      fill="none"
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <polygon
        points="0,1 18,19 0,37"
        fill="#FBBF24"
        opacity={leftPulse}
        style={{
          filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.55))",
        }}
      />
      <polygon
        points="26,1 44,19 26,37"
        fill="#FBBF24"
        opacity={rightPulse}
        style={{
          filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.55))",
        }}
      />
    </svg>
  );
};

const TRACKING_BARS = [
  { speed: 8.5, offset: 40, height: 54, opacity: 0.14 },
  { speed: 13.5, offset: 420, height: 30, opacity: 0.1 },
  { speed: 6.2, offset: 780, height: 82, opacity: 0.08 },
] as const;

export const VhsRewindOverlay: React.FC<Props> = ({
  localFrame,
  drivenFrame,
}) => {
  const exitOpacity = interpolate(
    localFrame,
    [REWIND_FADE_OUT_START, REWIND_DURATION_IN_FRAMES - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const timecodeSeconds = interpolate(
    drivenFrame,
    [CASH_BAG_EXIT_FRAME, END_OF_TRAP_FRAME],
    [REWIND_TIMECODE_END_SECONDS, REWIND_TIMECODE_START_SECONDS],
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

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: exitOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "24px 44px",
            borderRadius: 16,
            backgroundColor: "rgba(15, 17, 21, 0.85)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.18)",
            boxShadow: "0 30px 90px rgba(0, 0, 0, 0.38)",
          }}
        >
          <RewindTriangles frame={localFrame} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              minWidth: 290,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 12,
                fontFamily: MONO_FONT,
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: 2,
                lineHeight: 1,
                color: "#F8FAFC",
                fontVariantNumeric: "tabular-nums",
                textShadow: "0 0 22px rgba(248, 250, 252, 0.18)",
              }}
            >
              <span>REWIND</span>
              <span style={{ color: "#FBBF24" }}>4X</span>
            </div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: 4.5,
                lineHeight: 1,
                color: "#F8FAFC",
                opacity: 0.78,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatTimecode(timecodeSeconds)}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
