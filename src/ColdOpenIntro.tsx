import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Check, X } from "lucide-react";
import { FONT_FAMILY } from "./components/hook/constants";
import { CanvasBackground } from "./components/primitives/CanvasBackground";
import { BEATS } from "./timings";

const COLD_OPEN_DURATION = BEATS.hookStart - BEATS.opening;
const at = (beat: number) => beat - BEATS.opening;

const CORAL = "#EF4444";
const TEXT_SHADOW = "0 8px 30px rgba(0, 0, 0, 0.6)";

const COLD = {
  primary: "#F8FAFC",
  muted: "#94A3B8",
  emerald: "#10B981",
  blue: "#3B82F6",
  amber: "#FBBF24",
} as const;

const SetupText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wordSpring = (delay: number) =>
    spring({
      frame: frame - delay,
      fps,
      config: { damping: 13, mass: 0.7, stiffness: 170 },
    });
  const offset = wordSpring(at(BEATS.openingOffset));
  const vs = wordSpring(at(BEATS.openingVs));
  const redraw = wordSpring(at(BEATS.openingRedraw));
  const sameInterest = wordSpring(at(BEATS.openingSameInterest));
  const accessMoney = wordSpring(at(BEATS.openingAccessToMoney));
  const taxLine = wordSpring(at(BEATS.openingTaxDifference));
  const agendaOne = wordSpring(at(BEATS.openingAgendaOne));
  const agendaTwo = wordSpring(at(BEATS.openingAgendaTwo));
  const bothProvide = wordSpring(at(BEATS.openingBothProvide));
  const pillsGrow = spring({
    frame: frame - at(BEATS.openingPointsClear),
    fps,
    config: { damping: 11, mass: 0.35, stiffness: 380 },
  });
  const pillsShrink = spring({
    frame: frame - (at(BEATS.openingPointsClear) + 4),
    fps,
    config: { damping: 200, mass: 0.35, stiffness: 380 },
    durationInFrames: 6,
  });
  const exitScale = (1 + 0.06 * pillsGrow) * (1 - pillsShrink);
  const exitOpacity = 1;
  const exitTranslateY = -22 * pillsShrink;
  const exitBlur = 0;
  const exit = interpolate(
    frame,
    [at(BEATS.openingToDiagram), at(BEATS.openingToDiagram) + 15],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const wordStyle = (progress: number): React.CSSProperties => ({
    opacity: progress * exit,
    display: "inline-block",
    translate: interpolate(progress, [0, 1], ["0px 40px", "0px 0px"]),
    scale: interpolate(progress, [0, 1], [0.94, 1]),
    filter: `blur(${interpolate(progress, [0, 1], [8, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })}px)`,
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 22,
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          fontVariantNumeric: "tabular-nums",
          textShadow: TEXT_SHADOW,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: COLD.emerald, ...wordStyle(offset) }}>
          OFFSET
        </span>
        <span style={{ color: COLD.muted, fontSize: 42, ...wordStyle(vs) }}>
          vs
        </span>
        <span style={{ color: COLD.blue, ...wordStyle(redraw) }}>REDRAW</span>
      </div>

      <div
        style={{
          marginTop: 40,
          fontSize: 38,
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: COLD.muted,
          textShadow: TEXT_SHADOW,
          opacity: bothProvide * exit,
          translate: `0px ${interpolate(bothProvide, [0, 1], [24, 0]) + exitTranslateY}px`,
          scale: interpolate(bothProvide, [0, 1], [0.96, 1]) * exitScale,
          filter: `blur(${exitBlur}px)`,
        }}
      >
        Both provide:
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: 390,
          marginTop: 52,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              padding: "14px 30px",
              borderRadius: 999,
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backgroundColor: "rgba(18, 20, 23, 0.82)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: COLD.primary,
              textShadow: TEXT_SHADOW,
              opacity: sameInterest * exit * exitOpacity,
              translate: `0px ${interpolate(sameInterest, [0, 1], [24, 0]) + exitTranslateY}px`,
              scale: interpolate(sameInterest, [0, 1], [0.96, 1]) * exitScale,
              filter: `blur(${exitBlur}px)`,
            }}
          >
            <Check
              size={36}
              strokeWidth={3.5}
              color={COLD.emerald}
              style={{ flexShrink: 0 }}
            />
            SAME INTEREST SAVINGS
          </div>

          <div
            style={{
              padding: "14px 30px",
              borderRadius: 999,
              border: "1px solid rgba(16, 185, 129, 0.4)",
              backgroundColor: "rgba(18, 20, 23, 0.82)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: COLD.primary,
              textShadow: TEXT_SHADOW,
              opacity: accessMoney * exit * exitOpacity,
              translate: `0px ${interpolate(accessMoney, [0, 1], [24, 0]) + exitTranslateY}px`,
              scale: interpolate(accessMoney, [0, 1], [0.96, 1]) * exitScale,
              filter: `blur(${exitBlur}px)`,
            }}
          >
            <Check
              size={36}
              strokeWidth={3.5}
              color={COLD.emerald}
              style={{ flexShrink: 0 }}
            />
            ACCESS TO YOUR MONEY
          </div>

          <div
            style={{
              marginTop: 60,
              padding: "16px 34px",
              borderRadius: 999,
              border: "1px solid rgba(239, 68, 68, 0.4)",
              backgroundColor: "rgba(18, 20, 23, 0.82)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              gap: 15,
              fontSize: 37,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: CORAL,
              textShadow: TEXT_SHADOW,
              opacity: taxLine * exit * exitOpacity,
              translate: `0px ${interpolate(taxLine, [0, 1], [24, 0]) + exitTranslateY}px`,
              scale: interpolate(taxLine, [0, 1], [0.96, 1]) * exitScale,
              filter: `blur(${exitBlur}px)`,
            }}
          >
            <X
              size={40}
              strokeWidth={3.5}
              color={CORAL}
              style={{ flexShrink: 0 }}
            />
            EXPENSIVE TAX DIFFERENCE
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginTop: -18,
              opacity: agendaOne * exit,
              translate: interpolate(agendaOne, [0, 1], ["0px 30px", "0px 0px"]),
              scale: interpolate(agendaOne, [0, 1], [0.92, 1]),
              filter: `blur(${interpolate(agendaOne, [0, 1], [8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
              textShadow: TEXT_SHADOW,
            }}
          >
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: COLD.emerald,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              1.
            </span>
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: COLD.primary,
              }}
            >
              How the ATO actually treats them
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginTop: 18,
              opacity: agendaTwo * exit,
              translate: interpolate(agendaTwo, [0, 1], ["0px 30px", "0px 0px"]),
              scale: interpolate(agendaTwo, [0, 1], [0.92, 1]),
              filter: `blur(${interpolate(agendaTwo, [0, 1], [8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
              textShadow: TEXT_SHADOW,
            }}
          >
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: COLD.emerald,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              2.
            </span>
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: COLD.primary,
              }}
            >
              The math that costs homeowners thousands
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SoundDesign: React.FC = () => {
  return (
    <>
      <Sequence from={at(BEATS.openingOffset)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={at(BEATS.openingRedraw)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={at(BEATS.openingBothProvide)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={at(BEATS.openingSameInterest)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={at(BEATS.openingAccessToMoney)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={at(BEATS.openingTaxDifference)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={at(BEATS.openingPointsClear)} durationInFrames={40}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={at(BEATS.openingAgendaOne)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={at(BEATS.openingAgendaTwo)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={at(BEATS.openingToDiagram)} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.2} />
      </Sequence>
    </>
  );
};

export const ColdOpenIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeToCanvas = interpolate(
    frame,
    [at(BEATS.openingToDiagram), at(BEATS.openingToDiagram) + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <CanvasBackground />
      <AbsoluteFill
        style={{
          scale: interpolate(frame, [0, COLD_OPEN_DURATION], [1, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          filter: "contrast(1.08) saturate(0.70) brightness(0.75)",
        }}
      >
        <Video
          src={staticFile("footage/city-timelapse.mp4")}
          muted
          playbackRate={0.7}
          objectFit="cover"
          style={{ width: "100%", height: "100%" }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ backgroundColor: "rgba(18, 20, 23, 0.52)" }} />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at center, rgba(18,20,23,0.15) 35%, rgba(18,20,23,0.88) 100%)",
        }}
      />

      <SetupText />
      <SoundDesign />

      <AbsoluteFill style={{ opacity: fadeToCanvas }}>
        <CanvasBackground />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
