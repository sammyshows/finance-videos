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
import { FONT_FAMILY } from "./components/hook/constants";
import { CanvasBackground } from "./components/primitives/CanvasBackground";

const CORAL = "#EF4444";
const SLATE_300 = "#CBD5E1";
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
  const headline = spring({
    frame: frame - 6,
    fps,
    config: { damping: 200, mass: 0.8, stiffness: 120 },
  });
  const sub = spring({
    frame: frame - 21,
    fps,
    config: { damping: 200, mass: 0.8, stiffness: 120 },
  });
  const exit = interpolate(frame, [105, 115], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
          opacity: headline * exit,
          translate: interpolate(headline, [0, 1], ["0px 40px", "0px 0px"]),
          scale: interpolate(headline, [0, 1], [0.94, 1]),
          filter: `blur(${interpolate(headline, [0, 1], [8, 0])}px)`,
        }}
      >
        <span style={{ color: COLD.emerald }}>100% OFFSET</span>
        <span style={{ color: COLD.muted }}>vs</span>
        <span style={{ color: COLD.blue }}>REDRAW</span>
      </div>

      <div
        style={{
          marginTop: 30,
          padding: "14px 30px",
          borderRadius: 999,
          border: "1px solid rgba(255, 255, 255, 0.14)",
          backgroundColor: "rgba(18, 20, 23, 0.55)",
          backdropFilter: "blur(12px)",
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: COLD.primary,
          textShadow: TEXT_SHADOW,
          opacity: sub * exit,
          translate: interpolate(sub, [0, 1], ["0px 24px", "0px 0px"]),
          scale: interpolate(sub, [0, 1], [0.96, 1]),
        }}
      >
        SAME DAILY INTEREST SAVED
      </div>
    </AbsoluteFill>
  );
};

const StatBadge: React.FC<{
  value: string;
  label: string;
  valueColor: string;
  progress: number;
  exit: number;
}> = ({ value, label, valueColor, progress, exit }) => {
  return (
    <div
      style={{
        minWidth: 430,
        padding: "44px 56px",
        borderRadius: 28,
        backgroundColor: "rgba(18, 20, 23, 0.72)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 24px 70px rgba(0, 0, 0, 0.35)",
        textAlign: "center",
        opacity: progress * exit,
        translate: interpolate(progress, [0, 1], ["0px 50px", "0px 0px"]),
        scale: interpolate(progress, [0, 1], [0.92, 1]),
      }}
    >
      <div
        style={{
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          fontVariantNumeric: "tabular-nums",
          color: valueColor,
          textShadow: TEXT_SHADOW,
        }}
      >
        {value}
      </div>
      <div
        style={{
          marginTop: 16,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: "0.16em",
          color: COLD.muted,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const Stakes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = spring({
    frame: frame - 120,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });
  const right = spring({
    frame: frame - 132,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });
  const banner = spring({
    frame: frame - 180,
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 180 },
  });
  const exit = interpolate(frame, [235, 245], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
      <div style={{ display: "flex", gap: 40, alignItems: "stretch" }}>
        <StatBadge
          value="$600,000"
          label="HOME LOAN"
          valueColor={COLD.primary}
          progress={left}
          exit={exit}
        />
        <StatBadge
          value="$150,000"
          label="CASH BUFFER"
          valueColor={COLD.emerald}
          progress={right}
          exit={exit}
        />
      </div>

      <div
        style={{
          marginTop: 48,
          padding: "22px 42px",
          borderRadius: 999,
          backgroundColor: "rgba(18, 20, 23, 0.72)",
          border: "1px solid rgba(251, 191, 36, 0.35)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 18px 60px rgba(0, 0, 0, 0.35)",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: COLD.primary,
          textShadow: TEXT_SHADOW,
          opacity: banner * exit,
          translate: interpolate(banner, [0, 1], ["0px 30px", "0px 0px"]),
          scale: interpolate(banner, [0, 1], [0.94, 1]),
        }}
      >
        INTEREST CHARGED ON:{" "}
        <span style={{ color: COLD.amber, fontWeight: 800 }}>$450,000</span>
      </div>
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const question = spring({
    frame: frame - 250,
    fps,
    config: { damping: 200, mass: 0.8, stiffness: 120 },
  });
  const warning = spring({
    frame: frame - 315,
    fps,
    config: { damping: 12, mass: 0.9, stiffness: 200 },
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
          fontSize: 36,
          fontWeight: 600,
          letterSpacing: "0.16em",
          color: SLATE_300,
          textShadow: TEXT_SHADOW,
          opacity: question,
          translate: interpolate(question, [0, 1], ["0px 30px", "0px 0px"]),
        }}
      >
        SO WHY PAY $300/YR IN FEES FOR AN OFFSET ACCOUNT?
      </div>

      <div
        style={{
          marginTop: 40,
          padding: "36px 64px",
          borderRadius: 28,
          backgroundColor: "rgba(18, 20, 23, 0.78)",
          border: "1px solid rgba(239, 68, 68, 0.5)",
          backdropFilter: "blur(12px)",
          boxShadow:
            "0 0 90px rgba(239, 68, 68, 0.25), inset 0 0 40px rgba(239, 68, 68, 0.06)",
          fontSize: 88,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          fontVariantNumeric: "tabular-nums",
          color: CORAL,
          textShadow:
            "0 0 40px rgba(239, 68, 68, 0.35), 0 8px 30px rgba(0, 0, 0, 0.6)",
          whiteSpace: "nowrap",
          opacity: warning,
          translate: interpolate(warning, [0, 1], ["0px 40px", "0px 0px"]),
          scale: interpolate(warning, [0, 1], [0.8, 1]),
        }}
      >
        $31,200 ATO TAX TRAP
      </div>
    </AbsoluteFill>
  );
};

const TaxTrapImpact: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(frame, [78, 90], [0.3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return <Audio src={staticFile("sfx/metal-impact.wav")} volume={volume} />;
};

const SoundDesign: React.FC = () => {
  return (
    <>
      <Sequence from={6} durationInFrames={20}>
      </Sequence>
      <Sequence from={21} durationInFrames={45}>
      </Sequence>
      <Sequence from={120} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={132} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={180} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={250} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={315} durationInFrames={90}>
        <TaxTrapImpact />
      </Sequence>
      <Sequence from={405} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.2} />
      </Sequence>
    </>
  );
};

export const ColdOpenIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeToCanvas = interpolate(frame, [405, 420], [0, 1], {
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
          scale: interpolate(frame, [0, 420], [1, 1.07], {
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
      <Stakes />
      <Hook />
      <SoundDesign />

      <AbsoluteFill style={{ opacity: fadeToCanvas }}>
        <CanvasBackground />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
