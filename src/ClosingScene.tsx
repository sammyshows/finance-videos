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
import { AUDIO_DURATION_SEC, BEATS, s } from "./timings";

const closingLocal = (beat: number) => beat - BEATS.closingStart;

export const TRANSITION_FRAMES = 15;
// The closing runs from closingStart to the end of the voiceover (382s), so the
// composition is cropped exactly where the audio ends.
export const CLOSING_SCENE_DURATION =
  s(AUDIO_DURATION_SEC) - BEATS.closingStart;

const CARD_ENTRANCE_FRAMES = 18;
const CARD_EXIT_FRAMES = 18;
const CITY_FADE_IN_FRAMES = 24;
// Slowed so the city clip fills the roll all the way to 382s.
const CITY_PLAYBACK_RATE = 0.8;

const CityOutro: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, CITY_FADE_IN_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(
    frame,
    [0, durationInFrames],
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
          playbackRate={CITY_PLAYBACK_RATE}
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

  const cardExitStart = closingLocal(BEATS.closingCityOutro);
  const cardExitEnd = cardExitStart + CARD_EXIT_FRAMES;
  const cityStart = cardExitStart;
  const cityDuration = Math.max(0, CLOSING_SCENE_DURATION - cityStart);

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

  const taxRuleInStart = closingLocal(BEATS.closingAtoReference);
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
        durationInFrames={cityDuration}
        name="Melbourne City Roll"
      >
        <CityOutro durationInFrames={cityDuration} />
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

      <Sequence durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
    </AbsoluteFill>
  );
};
