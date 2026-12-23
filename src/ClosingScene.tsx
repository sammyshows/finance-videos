import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CanvasBackground } from "./components/primitives/CanvasBackground";
import { COLORS, FONT_FAMILY } from "./components/hook/constants";

export const TRANSITION_FRAMES = 15;
export const RULE_CARD_DURATION = 350;
export const CITY_OUTRO_DURATION = 270;
export const CLOSING_SCENE_DURATION =
  TRANSITION_FRAMES + RULE_CARD_DURATION + CITY_OUTRO_DURATION;

const CARD_ENTRANCE_FRAMES = 18;
const CARD_EXIT_FRAMES = 18;
const CITY_FADE_IN_FRAMES = 24;

const CityOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, CITY_FADE_IN_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(
    frame,
    [0, CITY_OUTRO_DURATION],
    [1, 1.07],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <AbsoluteFill
        style={{
          scale,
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
    </AbsoluteFill>
  );
};

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardExitStart = TRANSITION_FRAMES + RULE_CARD_DURATION;
  const cardExitEnd = cardExitStart + CARD_EXIT_FRAMES;
  const cityStart = cardExitStart;
  const footerInStart = cardExitStart;
  const footerInEnd = footerInStart + CARD_ENTRANCE_FRAMES;

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200, mass: 0.9, stiffness: 120 },
  });

  const entranceOpacity = interpolate(
    frame,
    [0, CARD_ENTRANCE_FRAMES],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const exit = interpolate(
    frame,
    [cardExitStart, cardExitEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cardOpacity = entranceOpacity * (1 - exit);
  const cardTranslateY =
    interpolate(entrance, [0, 1], [24, 0]) +
    interpolate(exit, [0, 1], [0, -16]);
  const cardScale = interpolate(exit, [0, 1], [1, 0.98]);

  const subtextInStart = 92;
  const subtextInEnd = subtextInStart + CARD_ENTRANCE_FRAMES;
  const subtextOpacity = interpolate(
    frame,
    [subtextInStart, subtextInEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const subtextTranslateY = interpolate(
    frame,
    [subtextInStart, subtextInEnd],
    [12, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const taxRuleInStart = 152;
  const taxRuleInEnd = taxRuleInStart + CARD_ENTRANCE_FRAMES;
  const taxRuleOpacity = interpolate(
    frame,
    [taxRuleInStart, taxRuleInEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const taxRuleTranslateY = interpolate(
    frame,
    [taxRuleInStart, taxRuleInEnd],
    [12, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const footerOpacity = interpolate(
    frame,
    [footerInStart, footerInEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <CanvasBackground />

      <Sequence
        from={cityStart}
        durationInFrames={CITY_OUTRO_DURATION}
        name="Melbourne City Roll"
      >
        <CityOutro />
      </Sequence>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: 80,
        }}
      >
        <div
          style={{
            opacity: cardOpacity,
            translate: `0px ${cardTranslateY + 40}px`,
            scale: cardScale,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 1100,
            }}
          >
            <span style={{ color: COLORS.emerald }}>Purpose</span>{" "}
            <span style={{ color: COLORS.primary }}>
              dictates Deductibility.
            </span>
          </div>

          <div
            style={{
              marginTop: 30,
              fontSize: 38,
              fontWeight: 500,
              color: COLORS.muted,
              maxWidth: 1000,
              lineHeight: 1.35,
              opacity: subtextOpacity,
              translate: `0px ${subtextTranslateY}px`,
            }}
          >
            What the money is used for; not which property is backing the loan.
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 1.5,
              color: COLORS.muted,
              opacity: taxRuleOpacity,
              translate: `0px ${taxRuleTranslateY}px`,
            }}
          >
            (ATO TR 2000/2)
          </div>
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: footerOpacity,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: 0.3,
          color: COLORS.background,
        }}
      >
        General information only — speak with a registered tax agent or mortgage
        broker.
      </div>

      <Sequence durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
    </AbsoluteFill>
  );
};
