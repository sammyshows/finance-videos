import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { COLORS, FONT_FAMILY } from "./components/hook/constants";
import { HandDrawnArrow } from "./components/hook/HandDrawnArrow";
import { HouseHeader } from "./components/hook/HouseHeader";
import { OffsetLoanVisual } from "./components/hook/OffsetLoanVisual";
import { RedrawLoanVisual } from "./components/hook/RedrawLoanVisual";

const SoundDesign: React.FC = () => {
  return (
    <>
      <Sequence durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={12} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
      </Sequence>
      <Sequence from={70} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={100} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={150} durationInFrames={56}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={180} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={320} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={494} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={730} durationInFrames={18}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={600} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={850} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
    </>
  );
};

export const HookComparison: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.04) 1.4px, transparent 1.4px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 960,
          top: 70,
          width: 1,
          height: 940,
          background:
            "linear-gradient(180deg, rgba(148, 163, 184, 0) 0%, rgba(148, 163, 184, 0.22) 12%, rgba(148, 163, 184, 0.22) 88%, rgba(148, 163, 184, 0) 100%)",
        }}
      />

      <HouseHeader side="left" centerX={480} startFrame={0} badgeFrame={70} />
      <HouseHeader side="right" centerX={1440} startFrame={12} badgeFrame={100} />

      <OffsetLoanVisual />
      <RedrawLoanVisual />

      <HandDrawnArrow side="left" startFrame={520} textFrame={600} />
      <HandDrawnArrow side="right" startFrame={770} textFrame={850} />

      <SoundDesign />
    </AbsoluteFill>
  );
};
