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

const COLD_OPEN_DURATION = 555;
const TAX_TRAP_DURATION =
  HOOK_COMPARISON_DURATION_IN_FRAMES + REWIND_DURATION_IN_FRAMES;
const PREVIOUS_END =
  COLD_OPEN_DURATION + TAX_TRAP_DURATION + INVESTMENT_PROPERTY_DURATION;

const VISUAL_DURATION = PREVIOUS_END + CLOSING_SCENE_DURATION;
export const VOICEOVER_FRAMES = 11481;
export const MASTER_VIDEO_DURATION = Math.max(
  VISUAL_DURATION,
  VOICEOVER_FRAMES,
);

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
    <AbsoluteFill>
      <Sequence durationInFrames={COLD_OPEN_DURATION} name="Cold Open">
        <ColdOpenIntro />
      </Sequence>
      <Sequence
        from={COLD_OPEN_DURATION}
        durationInFrames={TAX_TRAP_DURATION}
        name="Scene 3 - Tax Trap + Rewind"
      >
        <Scene03TaxTrap />
      </Sequence>
      <Sequence
        from={COLD_OPEN_DURATION + TAX_TRAP_DURATION}
        durationInFrames={INVESTMENT_PROPERTY_DURATION}
        name="Scene 4 - Investment Property"
      >
        <FadeOutToCanvas durationInFrames={INVESTMENT_PROPERTY_DURATION}>
          <Scene04_InvestmentProperty />
        </FadeOutToCanvas>
      </Sequence>
      <Sequence
        from={PREVIOUS_END}
        durationInFrames={CLOSING_SCENE_DURATION}
        name="Closing Scene"
      >
        <ClosingScene />
      </Sequence>
      <Audio src={staticFile("voiceover/Offset vs Redraw.wav")} />
    </AbsoluteFill>
  );
};
