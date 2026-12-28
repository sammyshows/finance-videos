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
import {
  DEFAULT_HOOK_TIMING,
  FONT_FAMILY,
  HOOK_TIMING,
} from "./components/hook/constants";
import {
  HookTimingContext,
  useHookTiming,
} from "./components/hook/HookTimingContext";
import { HandDrawnArrow } from "./components/hook/HandDrawnArrow";
import { HomeIntro } from "./components/hook/HomeIntro";
import { MoneyBagDrop } from "./components/hook/MoneyBagDrop";
import { NewHomeReveal } from "./components/hook/NewHomeReveal";
import { OffsetLoanVisual } from "./components/hook/OffsetLoanVisual";
import { OverlayComparison } from "./components/hook/OverlayComparison";
import { RedrawLoanVisual } from "./components/hook/RedrawLoanVisual";
import { TaxDeductibleInterest } from "./components/hook/TaxDeductibleInterest";
import { TaxDeductionBonus } from "./components/hook/TaxDeductionBonus";

const OVERLAY_FADE_FRAMES = 24;

const SoundDesign: React.FC = () => {  const timing = useHookTiming();
  return (
    <>
      <Sequence durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.homeBadgeFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
      </Sequence>
      <Sequence from={timing.offsetBadgeFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.redrawBadgeFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.barsRiseFrame} durationInFrames={56}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.loansFillFrame} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.offsetAlignFrame} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.offsetDepositFrame} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.leftArrowFrame - 26} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.redrawDropFrame + 100} durationInFrames={18}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.leftInterestLabelFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.rightInterestLabelFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.regrowStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.bagLaunch} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.bagThud} durationInFrames={40}>
        <Audio src={staticFile("sfx/money-bag-drop.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={timing.revealFrame} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.badgeFrame + 5} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.mergeStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.mergeEnd} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={timing.carDriveStart} durationInFrames={timing.carDriveEnd - timing.carDriveStart}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.investmentBadge + 12} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={timing.amount600Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={timing.amount150Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={timing.amount450Start} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={timing.forLease} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.forLease + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
      </Sequence>
      <Sequence from={timing.focusStart} durationInFrames={80}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.taxWriteStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.taxUnderlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.taxPrincipalStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.taxRateStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.taxResultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={timing.redrawFocusStart} durationInFrames={90}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.measureBracketStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.redrawTaxWriteStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.redrawTaxUnderlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={timing.redrawTaxPrincipalStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.redrawTaxRateStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.redrawTaxResultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={timing.taxCircleStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.circleRightStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={timing.bonusStart} durationInFrames={40}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={timing.overlayHomeFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.overlayInvestmentFrame} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={timing.overlayArrowFrame} durationInFrames={24}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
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
  readonly redrawInvestmentBarScale?: number;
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
  redrawInvestmentBarScale,
  dividerFade = 1,
}) => {
  const currentFrame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const frame = customFrame ?? currentFrame;
  const timing =
    customFrame === undefined ? HOOK_TIMING : DEFAULT_HOOK_TIMING;

  const dividerOpacity = interpolate(
    frame,
    [timing.focusStart, timing.focusEnd],
    [1, 0.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const overlayOpacity = interpolate(
    frame,
    [
      timing.overlayIn,
      timing.overlayIn + OVERLAY_FADE_FRAMES,
      timing.overlayOut,
      timing.overlayOut + OVERLAY_FADE_FRAMES,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <HookTimingContext.Provider value={timing}>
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
            startFrame={timing.carDriveStart}
            endFrame={timing.carDriveEnd}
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
            forLeaseFrame={timing.forLease}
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
            investmentScale={redrawInvestmentBarScale}
          />
          <NewHomeReveal
            exitFrameOverride={newHomeExitFrame}
            exitStartFrame={newHomeExitStart}
          />

          <HandDrawnArrow
            side="left"
            startFrame={timing.leftArrowFrame}
            textFrame={timing.leftInterestLabelFrame}
            fadeOutFrame={arrowFadeFrame ?? timing.offsetCollapseStart}
            slideWithLoan
          />
          <HandDrawnArrow
            side="right"
            startFrame={timing.rightArrowFrame}
            textFrame={timing.rightInterestLabelFrame}
            fadeOutFrame={timing.textFadeOut}
          />

          <TaxDeductibleInterest
            left={315}
            top={510}
          />
          <TaxDeductibleInterest
            principal={600000}
            left={1140}
            top={510}
            showCircle={false}
            circleStart={timing.circleRightStart}
            circleEnd={timing.circleRightEnd}
            timing={{
              writeStart: timing.redrawTaxWriteStart,
              writeEnd: timing.redrawTaxWriteEnd,
              underlineStart: timing.redrawTaxUnderlineStart,
              underlineEnd: timing.redrawTaxUnderlineEnd,
              principalStart: timing.redrawTaxPrincipalStart,
              principalEnd: timing.redrawTaxPrincipalEnd,
              rateStart: timing.redrawTaxRateStart,
              rateEnd: timing.redrawTaxRateEnd,
              resultStart: timing.redrawTaxResultStart,
              resultEnd: timing.redrawTaxResultEnd,
              circleStart: timing.redrawTaxCircleStart,
              circleEnd: timing.redrawTaxCircleEnd,
            }}
          />
          <TaxDeductionBonus />
        </CameraRig>
      </Sequence>

      {customFrame === undefined ? <SoundDesign /> : null}

      {customFrame === undefined ? (
        <AbsoluteFill
          style={{
            opacity: overlayOpacity,
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
            backgroundColor: "rgba(246, 248, 251, 0.55)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {customFrame === undefined ? (
        <AbsoluteFill style={{ opacity: overlayOpacity, pointerEvents: "none" }}>
          <OverlayComparison />
        </AbsoluteFill>
      ) : null}
      </AbsoluteFill>
    </HookTimingContext.Provider>
  );
};
