import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CanvasBackground } from "../../kit/CanvasBackground";
import { COLORS, FONT_FAMILY } from "../../kit/finance/constants";
import { DoodleAmount } from "../../kit/finance/DoodleAmount";
import { KitTimingContext } from "../../kit/finance/KitTimingContext";
import { BEATS } from "../../timings";
import { TEMPLATE_TIMING } from "./timing";

// Scene length is derived from BEATS, so it follows the voiceover.
export const TEMPLATE_SCENE_DURATION = BEATS.scene2Outro - BEATS.opening;

const local = (beat: number) => beat - BEATS.opening;

export const TemplateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({
    frame: frame - local(BEATS.title),
    fps,
    config: { damping: 13, mass: 0.7, stiffness: 170 },
  });
  const titleY = interpolate(titleIn, [0, 1], [40, 0]);
  const subtitleOpacity = interpolate(
    frame,
    [local(BEATS.subtitle), local(BEATS.subtitle) + 18],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <KitTimingContext.Provider value={TEMPLATE_TIMING}>
      <CanvasBackground />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_FAMILY,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 104,
            fontWeight: 800,
            letterSpacing: -2,
            color: COLORS.primary,
            opacity: Math.min(1, titleIn),
            translate: `0px ${titleY}px`,
            scale: `${0.9 + 0.1 * titleIn}`,
          }}
        >
          Template Scene
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            color: COLORS.muted,
            opacity: subtitleOpacity,
          }}
        >
          Replace me with your first scene
        </div>
        <div style={{ marginTop: 40 }}>
          <DoodleAmount
            text="build here"
            startFrame={local(BEATS.scene2Start)}
            color={COLORS.blue}
            fontSize={64}
          />
        </div>
      </AbsoluteFill>

      <Sequence from={local(BEATS.title)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={local(BEATS.subtitle)} durationInFrames={24}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={local(BEATS.scene2Start)} durationInFrames={20}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
    </KitTimingContext.Provider>
  );
};
