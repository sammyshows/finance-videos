import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CanvasBackground } from "./components/primitives/CanvasBackground";
import { CameraRig } from "./components/hook/CameraRig";
import { CarDrive } from "./components/hook/CarDrive";
import { FONT_FAMILY, NEW_HOME, TIMING } from "./components/hook/constants";
import { HandDrawnArrow } from "./components/hook/HandDrawnArrow";
import { HomeIntro } from "./components/hook/HomeIntro";
import { MoneyBagDrop } from "./components/hook/MoneyBagDrop";
import { NewHomeReveal } from "./components/hook/NewHomeReveal";
import { OffsetLoanVisual } from "./components/hook/OffsetLoanVisual";
import { RedrawLoanVisual } from "./components/hook/RedrawLoanVisual";
import { TaxDeductibleInterest } from "./components/hook/TaxDeductibleInterest";
import { TaxDeductionBonus } from "./components/hook/TaxDeductionBonus";

const SoundDesign: React.FC = () => {
  return (
    <>
      <Sequence durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={30} durationInFrames={20}>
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
      <Sequence from={252} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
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
      <Sequence from={NEW_HOME.revealFrame} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={NEW_HOME.badgeFrame + 5} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.mergeStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.mergeEnd} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={TIMING.carDriveStart} durationInFrames={TIMING.carDriveEnd - TIMING.carDriveStart}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.investmentBadge + 12} durationInFrames={30}>
        <Audio src={staticFile("sfx/metal-impact.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={TIMING.amount600Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.amount150Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.amount450Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.forLease} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.forLease + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
      </Sequence>
      <Sequence from={TIMING.focusStart} durationInFrames={80}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.taxWriteStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.taxUnderlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.taxPrincipalStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.taxRateStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.taxResultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={TIMING.redrawFocusStart} durationInFrames={90}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.measureBracketStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.redrawTaxWriteStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.redrawTaxUnderlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.redrawTaxPrincipalStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.redrawTaxRateStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.redrawTaxResultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={TIMING.bothZoomStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.circleLeftStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.circleRightStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.bonusStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.28} />
      </Sequence>
    </>
  );
};

type HookComparisonProps = {
  readonly customFrame?: number;
  readonly cameraFrame?: number;
  readonly attention?: boolean;
  readonly arrowFadeFrame?: number;
  readonly offsetCollapseStart?: number;
  readonly offsetCollapseEnd?: number;
  readonly offsetFadeFrame?: number;
  readonly reverseCar?: {
    readonly frame: number;
    readonly startFrame: number;
    readonly endFrame: number;
  };
  readonly newHomeExitFrame?: number;
  readonly newHomeExitStart?: number;
  readonly loanSlideOffset?: number;
  readonly redrawSlideOffset?: number;
  readonly redrawBarScale?: number;
  readonly redrawSplitProgress?: number;
  readonly redrawSplitOffsetX?: number;
  readonly redrawPrivateBarScale?: number;
  readonly dividerFade?: number;
};

export const HookComparison: React.FC<HookComparisonProps> = ({
  customFrame,
  cameraFrame,
  attention = true,
  arrowFadeFrame,
  offsetCollapseStart,
  offsetCollapseEnd,
  offsetFadeFrame,
  reverseCar,
  newHomeExitFrame,
  newHomeExitStart,
  loanSlideOffset,
  redrawSlideOffset,
  redrawBarScale,
  redrawSplitProgress,
  redrawSplitOffsetX,
  redrawPrivateBarScale,
  dividerFade = 1,
}) => {
  const currentFrame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const frame = customFrame ?? currentFrame;

  const dividerOpacity = interpolate(
    frame,
    [TIMING.focusStart, TIMING.focusEnd],
    [1, 0.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <Sequence
        layout="none"
        freeze={customFrame}
        durationInFrames={durationInFrames}
        showInTimeline={false}
      >
        <CanvasBackground />

        <CameraRig customFrame={cameraFrame}>
          <div
            style={{
              position: "absolute",
              left: 960,
              top: 70,
              width: 1,
              height: 940,
              opacity: dividerOpacity * dividerFade,
              background:
                "linear-gradient(180deg, rgba(148, 163, 184, 0) 0%, rgba(100, 116, 139, 0.28) 12%, rgba(100, 116, 139, 0.28) 88%, rgba(148, 163, 184, 0) 100%)",
            }}
          />

          <CarDrive
            frame={frame}
            startFrame={TIMING.carDriveStart}
            endFrame={TIMING.carDriveEnd}
          />
          {reverseCar ? (
            <CarDrive
              frame={reverseCar.frame}
              startFrame={reverseCar.startFrame}
              endFrame={reverseCar.endFrame}
              reverse
            />
          ) : null}
          <MoneyBagDrop attention={attention} />
          <HomeIntro
            forLeaseFrame={TIMING.forLease}
            exitFrameOverride={newHomeExitFrame}
            exitStartFrame={newHomeExitStart}
          />

          <OffsetLoanVisual
            attention={attention}
            arrowFadeFrame={arrowFadeFrame}
            collapseStart={offsetCollapseStart}
            collapseEnd={offsetCollapseEnd}
            fadeStart={offsetFadeFrame}
            extraLoanSlideX={loanSlideOffset}
          />
          <RedrawLoanVisual
            extraSlideX={redrawSlideOffset}
            barScale={redrawBarScale}
            splitProgress={redrawSplitProgress}
            splitOffsetX={redrawSplitOffsetX}
            privateBarScale={redrawPrivateBarScale}
          />
          <NewHomeReveal
            exitFrameOverride={newHomeExitFrame}
            exitStartFrame={newHomeExitStart}
          />

          <HandDrawnArrow
            side="left"
            startFrame={520}
            textFrame={600}
            fadeOutFrame={arrowFadeFrame ?? TIMING.offsetCollapseStart}
            slideWithLoan
          />
          <HandDrawnArrow
            side="right"
            startFrame={770}
            textFrame={850}
            fadeOutFrame={TIMING.textFadeOut}
          />

          <TaxDeductibleInterest
            left={315}
            top={510}
            circleStart={TIMING.circleLeftStart}
            circleEnd={TIMING.circleLeftEnd}
          />
          <TaxDeductibleInterest
            principal={450000}
            left={1140}
            top={510}
            showCircle={false}
            circleStart={TIMING.circleRightStart}
            circleEnd={TIMING.circleRightEnd}
            timing={{
              writeStart: TIMING.redrawTaxWriteStart,
              writeEnd: TIMING.redrawTaxWriteEnd,
              underlineStart: TIMING.redrawTaxUnderlineStart,
              underlineEnd: TIMING.redrawTaxUnderlineEnd,
              principalStart: TIMING.redrawTaxPrincipalStart,
              principalEnd: TIMING.redrawTaxPrincipalEnd,
              rateStart: TIMING.redrawTaxRateStart,
              rateEnd: TIMING.redrawTaxRateEnd,
              resultStart: TIMING.redrawTaxResultStart,
              resultEnd: TIMING.redrawTaxResultEnd,
              circleStart: TIMING.redrawTaxCircleStart,
              circleEnd: TIMING.redrawTaxCircleEnd,
            }}
          />
          <TaxDeductionBonus />
        </CameraRig>
      </Sequence>

      {customFrame === undefined ? <SoundDesign /> : null}
    </AbsoluteFill>
  );
};
