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
  HOOK_COMPARISON_DURATION_IN_FRAMES,
  REWIND_DURATION_IN_FRAMES,
} from "./components/hook/constants";
import {
  AUDIO_DURATION_SEC,
  BEATS,
  END_SCREEN_BUFFER_FRAMES,
  FPS,
} from "./timings";

const COLD_OPEN_DURATION = BEATS.hookStart - BEATS.opening;
const TAX_TRAP_DURATION =
  HOOK_COMPARISON_DURATION_IN_FRAMES + REWIND_DURATION_IN_FRAMES;
const TAX_TRAP_START = BEATS.hookStart;
const INVESTMENT_PROPERTY_START = TAX_TRAP_START + TAX_TRAP_DURATION;
const CLOSING_SCENE_START =
  INVESTMENT_PROPERTY_START + INVESTMENT_PROPERTY_DURATION;

export const MASTER_VIDEO_DURATION =
  Math.round(AUDIO_DURATION_SEC * FPS) + END_SCREEN_BUFFER_FRAMES;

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
        translate: "-2px 0px"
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
