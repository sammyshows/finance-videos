import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { CameraRig } from "./components/hook/CameraRig";
import { COLORS, FONT_FAMILY, NEW_HOME, TIMING } from "./components/hook/constants";
import { HandDrawnArrow } from "./components/hook/HandDrawnArrow";
import { HouseHeader } from "./components/hook/HouseHeader";
import { MoneyBagDrop } from "./components/hook/MoneyBagDrop";
import { NewHomeReveal } from "./components/hook/NewHomeReveal";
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
      <Sequence from={TIMING.regrowStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.bagLaunch} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.bagThud} durationInFrames={40}>
        <Audio src={staticFile("sfx/money-bag-drop.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={TIMING.zoomOutStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={NEW_HOME.revealFrame} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={NEW_HOME.badgeFrame + 5} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.mergeStart} durationInFrames={70}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.mergeEnd} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={TIMING.zoomBackStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.arrowFadeStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.offsetCollapseStart} durationInFrames={45}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.forLease} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.forLease + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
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

      <CameraRig>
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
        <div
          style={{
            position: "absolute",
            left: 1920,
            top: 70,
            width: 1,
            height: 940,
            background:
              "linear-gradient(180deg, rgba(148, 163, 184, 0) 0%, rgba(148, 163, 184, 0.22) 12%, rgba(148, 163, 184, 0.22) 88%, rgba(148, 163, 184, 0) 100%)",
          }}
        />

        <MoneyBagDrop />
        <HouseHeader
          side="left"
          centerX={480}
          startFrame={0}
          badgeFrame={70}
          forLeaseFrame={TIMING.forLease}
        />
        <HouseHeader
          side="right"
          centerX={1440}
          startFrame={12}
          badgeFrame={100}
          forLeaseFrame={TIMING.forLease}
        />

        <OffsetLoanVisual />
        <RedrawLoanVisual />
        <NewHomeReveal />

        <HandDrawnArrow
          side="left"
          startFrame={520}
          textFrame={600}
          fadeOutFrame={TIMING.arrowFadeStart}
          slideWithLoan
        />
        <HandDrawnArrow
          side="right"
          startFrame={770}
          textFrame={850}
          fadeOutFrame={TIMING.textFadeOut}
        />
      </CameraRig>

      <SoundDesign />
    </AbsoluteFill>
  );
};
