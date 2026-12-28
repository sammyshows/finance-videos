import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CanvasBackground } from "./components/primitives/CanvasBackground";
import { ColdOpenIntro } from "./ColdOpenIntro";
import { Scene03TaxTrap } from "./Scene03TaxTrap";
import {
  Scene04_InvestmentProperty,
  INVESTMENT_PROPERTY_DURATION,
} from "./Scene04_InvestmentProperty";
import {
  ClosingScene,
  CLOSING_SCENE_DURATION,
  TRANSITION_FRAMES,
} from "./ClosingScene";
import {
  AUDIO_DURATION_SEC,
  BEATS,
  FPS,
} from "./timings";

const COLD_OPEN_DURATION = BEATS.hookStart - BEATS.opening;
const TAX_TRAP_START = BEATS.hookStart;
// Scene 3 runs until Scene 4's invStart beat, so Scene 4's internal frames
// (derived from BEATS relative to invStart) line up with the master timeline.
const TAX_TRAP_DURATION = BEATS.invStart - BEATS.hookStart;
const INVESTMENT_PROPERTY_START = BEATS.invStart;
const CLOSING_SCENE_START = BEATS.closingStart;

export const MASTER_VIDEO_DURATION = Math.round(AUDIO_DURATION_SEC * FPS);

const FadeOutToCanvas: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const start = durationInFrames - TRANSITION_FRAMES;
  const opacity = interpolate(frame, [start, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [start, durationInFrames], [0, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <CanvasBackground />
      <AbsoluteFill style={{ opacity, translate: `0px ${translateY}px` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MasterVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        translate: "-3px 0px"
      }}
    >
      <Sequence
        from={BEATS.opening}
        durationInFrames={COLD_OPEN_DURATION}
        name="Cold Open"
      >
        <ColdOpenIntro />
      </Sequence>
      <Sequence
        from={TAX_TRAP_START}
        durationInFrames={TAX_TRAP_DURATION}
        name="Scene 3 - Tax Trap + Rewind"
      >
        <Scene03TaxTrap />
      </Sequence>
      <Sequence
        from={INVESTMENT_PROPERTY_START}
        durationInFrames={INVESTMENT_PROPERTY_DURATION}
        name="Scene 4 - Investment Property"
      >
        <FadeOutToCanvas durationInFrames={INVESTMENT_PROPERTY_DURATION}>
          <Scene04_InvestmentProperty />
        </FadeOutToCanvas>
      </Sequence>
      <Sequence
        from={CLOSING_SCENE_START}
        durationInFrames={CLOSING_SCENE_DURATION}
        name="Closing Scene"
      >
        <ClosingScene />
      </Sequence>
      <Audio src={staticFile("audio/voiceover.wav")} />
    </AbsoluteFill>
  );
};
