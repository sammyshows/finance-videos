import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from "remotion";
import { COLORS, FONT_FAMILY } from "./components/hook/constants";
import { CanvasBackground } from "./components/primitives/CanvasBackground";

const FOOTAGE = staticFile("footage/melbourne-freeway-timelapse.mp4");

const KineticWord: React.FC<{
  children: React.ReactNode;
  delay: number;
  fontSize: number;
  letterSpacing: string;
}> = ({ children, delay, fontSize, letterSpacing }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, mass: 0.7, stiffness: 110 },
  });

  return (
    <div
      style={{
        opacity: progress,
        translate: interpolate(progress, [0, 1], ["0px 70px", "0px 0px"]),
        filter: `blur(${interpolate(progress, [0, 1], [12, 0])}px)`,
        fontSize,
        fontWeight: 800,
        lineHeight: 0.92,
        letterSpacing,
        color: COLORS.primary,
        textShadow: "0 10px 48px rgba(0, 0, 0, 0.45)",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {children}
    </div>
  );
};

const KineticLoanText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ruleProgress = spring({
    frame: frame - 4,
    fps,
    config: { damping: 200, mass: 0.7, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 150,
        paddingRight: 120,
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: 128,
          height: 6,
          borderRadius: 3,
          backgroundColor: COLORS.blue,
          marginBottom: 32,
          transformOrigin: "left center",
          scale: `${ruleProgress} 1`,
          opacity: ruleProgress,
        }}
      />
      <KineticWord delay={10} fontSize={164} letterSpacing="-0.045em">
        $600,000
      </KineticWord>
      <KineticWord delay={18} fontSize={164} letterSpacing="-0.045em">
        Loan
      </KineticWord>
    </AbsoluteFill>
  );
};

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CanvasBackground />
      <AbsoluteFill
        style={{
          scale: interpolate(frame, [0, durationInFrames - 1], [1, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          filter: "saturate(0.7)",
        }}
      >
        <Video
          src={FOOTAGE}
          muted
          loop
          trimBefore={2 * fps}
          style={{ width: "100%", height: "100%" }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ backgroundColor: COLORS.background, opacity: 0.55 }} />

      <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
        <KineticLoanText />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Intro: React.FC = () => {
  return <Scene1 />;
};
