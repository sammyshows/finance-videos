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
  const offset = wordSpring(6);
  const vs = wordSpring(36);
  const redraw = wordSpring(66);
  const sameInterest = wordSpring(126);
  const accessMoney = wordSpring(186);
  const taxLine = wordSpring(237);
  const exit = interpolate(frame, [410, 425], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wordStyle = (progress: number): React.CSSProperties => ({
    opacity: progress * exit,
    display: "inline-block",
    translate: interpolate(progress, [0, 1], ["0px 40px", "0px 0px"]),
    scale: interpolate(progress, [0, 1], [0.94, 1]),
    filter: `blur(${interpolate(progress, [0, 1], [8, 0])}px)`,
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
        <span style={{ color: COLD.muted, ...wordStyle(vs) }}>vs</span>
        <span style={{ color: COLD.blue, ...wordStyle(redraw) }}>REDRAW</span>
      </div>

      <div
        style={{
          marginTop: 44,
          padding: "14px 30px",
          borderRadius: 999,
          border: "1px solid rgba(255, 255, 255, 0.14)",
          backgroundColor: "rgba(18, 20, 23, 0.55)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: COLD.primary,
          textShadow: TEXT_SHADOW,
          opacity: sameInterest * exit,
          translate: interpolate(sameInterest, [0, 1], ["0px 24px", "0px 0px"]),
          scale: interpolate(sameInterest, [0, 1], [0.96, 1]),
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
          marginTop: 30,
          padding: "14px 30px",
          borderRadius: 999,
          border: "1px solid rgba(16, 185, 129, 0.4)",
          backgroundColor: "rgba(18, 20, 23, 0.55)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: COLD.primary,
          textShadow: TEXT_SHADOW,
          opacity: accessMoney * exit,
          translate: interpolate(accessMoney, [0, 1], ["0px 24px", "0px 0px"]),
          scale: interpolate(accessMoney, [0, 1], [0.96, 1]),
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
          marginTop: 30,
          padding: "14px 30px",
          borderRadius: 999,
          border: "1px solid rgba(239, 68, 68, 0.4)",
          backgroundColor: "rgba(18, 20, 23, 0.55)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: CORAL,
          textShadow: TEXT_SHADOW,
          opacity: taxLine * exit,
          translate: interpolate(taxLine, [0, 1], ["0px 24px", "0px 0px"]),
          scale: interpolate(taxLine, [0, 1], [0.96, 1]),
        }}
      >
        <X
          size={36}
          strokeWidth={3.5}
          color={CORAL}
          style={{ flexShrink: 0 }}
        />
        EXPENSIVE TAX DIFFERENCE
      </div>
    </AbsoluteFill>
  );
};

const SoundDesign: React.FC = () => {
  return (
    <>
      <Sequence from={6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={36} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={66} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={126} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={186} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={237} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={410} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.2} />
      </Sequence>
    </>
  );
};

export const ColdOpenIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeToCanvas = interpolate(frame, [410, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
          scale: interpolate(frame, [0, 425], [1, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          filter: "contrast(1.08) saturate(0.70) brightness(0.75)",
        }}
      >
        <Video
          src={staticFile("footage/city-timelapse.mp4")}
          muted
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
