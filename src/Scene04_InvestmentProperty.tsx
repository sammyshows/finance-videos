import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HookComparison } from "./HookComparison";
import { CameraRig } from "./components/hook/CameraRig";
import { ChequePayoff } from "./components/hook/ChequePayoff";
import { DoodleAmount } from "./components/hook/DoodleAmount";
import { HouseBadge } from "./components/hook/HouseBadge";
import { HouseGraphic } from "./components/hook/HouseHeader";
import { InvestmentStamp } from "./components/hook/InvestmentStamp";
import { RedrawBracketNote } from "./components/hook/RedrawBracketNote";
import { SoldInvestmentSequence } from "./components/hook/SoldInvestmentSequence";
import { SplitLoanBadge } from "./components/hook/SplitLoanBadge";
import { TaxDeductibleInterest } from "./components/hook/TaxDeductibleInterest";
import {
  CASH_BAG_LANDED_FRAME,
  COLORS,
  FONT_FAMILY,
  LAYOUT,
  TIMING,
  formatUSD,
} from "./components/hook/constants";
import { BEATS } from "./timings";

// Scene 4 local frames are derived from BEATS relative to invStart.
const inv = (beat: number) => beat - BEATS.invStart;

const REVERSE_CAR_START = inv(BEATS.invStart);
const REVERSE_CAR_END = REVERSE_CAR_START + 140;
const BADGE_SLAM_START = inv(BEATS.invStampSlam);
const BADGE_IMPACT = BADGE_SLAM_START + 12;
const FOR_LEASE_FRAME = inv(BEATS.invForLease);
const RAMP_FRAMES = 18;
const MERGE_BEGIN_LOCAL = inv(BEATS.invMergeStart);
const PAUSE_END = MERGE_BEGIN_LOCAL - RAMP_FRAMES;

const COLLAPSE_DURATION =
  TIMING.offsetCollapseEnd - TIMING.offsetCollapseStart;
const COLLAPSE_LOCAL = inv(BEATS.invOffsetCollapse);

// After the merge begins, sceneFrame advances 1:1 with localFrame. Mapping the
// offset-collapse beat into sceneFrame space makes the drain follow the beat
// (and finish before the loan amounts are written) instead of the legacy 1445.
const sceneFrameForLocal = (local: number) =>
  TIMING.mergeStart + (local - MERGE_BEGIN_LOCAL);
const COLLAPSE_SCENE_START = Math.max(
  TIMING.mergeStart,
  sceneFrameForLocal(COLLAPSE_LOCAL),
);
const COLLAPSE_SCENE_END = COLLAPSE_SCENE_START + COLLAPSE_DURATION;
const ARROW_FADE_SCENE = COLLAPSE_SCENE_START;
const MERGE_END_SCENE = COLLAPSE_SCENE_END + 7;

const MERGE_END_LOCAL =
  MERGE_BEGIN_LOCAL + (TIMING.mergeEnd - TIMING.mergeStart);
const HOUSE_EXIT_LOCAL = inv(BEATS.invHomeExit);
const EXIT_LOCAL = HOUSE_EXIT_LOCAL;

const BAR_SLIDE_START = inv(BEATS.invBarSlide);
const BAR_SLIDE_END = BAR_SLIDE_START + 70;
const BAR_SLIDE_DISTANCE = -255;
const LEFT_MATH_START = inv(BEATS.invLeftTaxWrite);

const LEFT_MATH_TIMING = {
  writeStart: LEFT_MATH_START,
  writeEnd: LEFT_MATH_START + 56,
  underlineStart: inv(BEATS.invLeftTaxUnderline),
  underlineEnd: inv(BEATS.invLeftTaxUnderline) + 28,
  principalStart: inv(BEATS.invLeftTaxPrincipal),
  principalEnd: inv(BEATS.invLeftTaxPrincipal) + 14,
  rateStart: inv(BEATS.invLeftTaxRate),
  rateEnd: inv(BEATS.invLeftTaxRate) + 16,
  resultStart: inv(BEATS.invLeftTaxResult),
  resultEnd: inv(BEATS.invLeftTaxResult) + 14,
  circleStart: inv(BEATS.invLeftTaxCircle),
  circleEnd: inv(BEATS.invLeftTaxCircle) + 34,
};

const BRACKET_START = inv(BEATS.invBracket);
const NOTE_START = inv(BEATS.invIncomeNote);
const REDRAW_SLIDE_START = inv(BEATS.invRedrawSlide);
const REDRAW_SLIDE_END = REDRAW_SLIDE_START + 70;
const REDRAW_SLIDE_DISTANCE = 360;
const RIGHT_MATH_START = inv(BEATS.invRightTaxWrite);

const RIGHT_MATH_TIMING = {
  writeStart: RIGHT_MATH_START,
  writeEnd: RIGHT_MATH_START + 56,
  underlineStart: inv(BEATS.invRightTaxUnderline),
  underlineEnd: inv(BEATS.invRightTaxUnderline) + 28,
  principalStart: inv(BEATS.invRightTaxPrincipal),
  principalEnd: inv(BEATS.invRightTaxPrincipal) + 14,
  rateStart: inv(BEATS.invRightTaxRate),
  rateEnd: inv(BEATS.invRightTaxRate) + 16,
  resultStart: inv(BEATS.invRightTaxResult),
  resultEnd: inv(BEATS.invRightTaxResult) + 14,
  circleStart: inv(BEATS.invRightTaxCircle),
  circleEnd: inv(BEATS.invRightTaxCircle) + 34,
};

const HOUSE1_FRAME = inv(BEATS.invHouse1);
const HOUSE2_FRAME = inv(BEATS.invHouse2);
const HOUSE_BADGE_DELAY = 16;
const HOUSE2_SIGN_FRAME = inv(BEATS.invForLease2);

const HOUSE_SIZE = 340;
const ICON_SIZE = 250;

const AMOUNT_800_START = inv(BEATS.invAmount800);
const AMOUNT_200_START = inv(BEATS.invAmount200);
const AMOUNT_600_START = inv(BEATS.invAmount600);
const AMOUNT_DRAW_FRAMES = 18;

const SOLD_HOUSE_FRAME = inv(BEATS.invSoldHouse);
const SOLD_SIGN_FRAME = inv(BEATS.invSoldSign);
const SOLD_CHEQUES_FRAME = inv(BEATS.invSoldCheques);
const SOLD_WALLET_FRAME = inv(BEATS.invSoldWallet);
const SOLD_PAYOFF_FRAME = inv(BEATS.invSoldPayoff);
const SOLD_WALLET_HIT_1 = inv(BEATS.invSoldWalletHit1);
const SOLD_WALLET_HIT_2 = inv(BEATS.invSoldWalletHit2);
const SOLD_LOAN_HIT = inv(BEATS.invSoldLoanHit);
const SOLD_EXIT_FRAME = inv(BEATS.invSoldExit);
const SOLD_INVESTMENT_CLEAR_FRAMES = 16;
const SOLD_INVESTMENT_REFILL_FRAMES = 24;

const PRIVATE_BATH_FRAME = inv(BEATS.invBathIcon);
const PRIVATE_CAR_FRAME = inv(BEATS.invCarIcon);
const PRIVATE_BEACH_FRAME = inv(BEATS.invBeachIcon);
const INVEST_BUSINESS_FRAME = inv(BEATS.invBusinessIcon);
const INVEST_SHARES_FRAME = inv(BEATS.invSharesIcon);

const ICONS_EXIT_START = inv(BEATS.invHousesExit);
const REDRAW_ZOOM_START = inv(BEATS.invRedrawZoom);
const REDRAW_ZOOM_END = REDRAW_ZOOM_START + 70;
const ANNOTATION_FADE_START = REDRAW_ZOOM_START + 3;
const ANNOTATION_FADE_DURATION = 6;

const HOUSE_BLUR_IN_START = HOUSE1_FRAME - 12;
const HOUSE_BLUR_IN_END = HOUSE1_FRAME + 18;
const HOUSE_BLUR_OUT_START = REDRAW_ZOOM_START;
const HOUSE_BLUR_OUT_END = REDRAW_ZOOM_START + 50;

const AMOUNT_FADE_START = HOUSE_BLUR_IN_START;
const AMOUNT_FADE_DURATION = 22;

const LABEL_DRAW_FRAMES = 18;
const PRIVATE_LABEL_START = inv(BEATS.invPrivateLabel);
const INVEST_LABEL_START = inv(BEATS.invInvestmentLabel);

const CHEQUE_FLY_DURATION = 22;
const CHEQUE_IN_START = inv(BEATS.invChequeIn);
const CHEQUE_FLY_START = inv(BEATS.invChequeFly);
const CHEQUE_HIT_1 = inv(BEATS.invChequeHit1);

const CHEQUE_GROUP_IN_START = inv(BEATS.invChequeGroupIn);
const CHEQUE_GROUP_IN_STAGGER = 8;
const CHEQUE_GROUP_FLY_START = inv(BEATS.invChequeGroupFly);
const CHEQUE_GROUP_FLY_STAGGER = 7;
const CHEQUE_HIT_2 = inv(BEATS.invChequeHits);
const CHEQUE_HIT_3 = CHEQUE_HIT_2 + CHEQUE_GROUP_FLY_STAGGER;
const CHEQUE_HIT_4 = CHEQUE_HIT_2 + CHEQUE_GROUP_FLY_STAGGER * 2;

const CHEQUE_HITS = [CHEQUE_HIT_1, CHEQUE_HIT_2, CHEQUE_HIT_3, CHEQUE_HIT_4];

const MIXED_TEXT_START = inv(BEATS.invMixedPurposeText);
const BAR_RESTORE_START = inv(BEATS.invBarRestore);

const REDRAW_BAR_CENTER_X = LAYOUT.rightLoanX + REDRAW_SLIDE_DISTANCE;
const REDRAW_BAR_LEFT = REDRAW_BAR_CENTER_X - LAYOUT.barWidth / 2;

const SPLIT_OFFSET_X = -700;
const PRIVATE_LOAN_CENTER_X = REDRAW_BAR_CENTER_X + SPLIT_OFFSET_X;
const SPLIT_START = inv(BEATS.invLoanSplit);
const SPLIT_DURATION = 40;
// Sits directly over the top "REDRAW" badge (HomeIntro: rightLoanX, CENTER_Y - 5).
const SPLIT_BADGE_X = LAYOUT.rightLoanX;
const SPLIT_BADGE_Y = 205;
const SPLIT_BADGE_START = SPLIT_START + 30;

const PRIVATE_CHEQUE_IN_START = inv(BEATS.invPrivateChequeIn);
const PRIVATE_CHEQUE_IN_STAGGER = 8;
const PRIVATE_CHEQUE_FLY_START = inv(BEATS.invPrivateChequeFly);
const PRIVATE_CHEQUE_FLY_STAGGER = 7;
const PRIVATE_CHEQUE_HIT_1 = inv(BEATS.invPrivateChequeHits);
const PRIVATE_CHEQUE_HIT_2 = PRIVATE_CHEQUE_HIT_1 + PRIVATE_CHEQUE_FLY_STAGGER;
const PRIVATE_CHEQUE_HIT_3 =
  PRIVATE_CHEQUE_HIT_1 + PRIVATE_CHEQUE_FLY_STAGGER * 2;
const PRIVATE_CHEQUE_HITS = [
  PRIVATE_CHEQUE_HIT_1,
  PRIVATE_CHEQUE_HIT_2,
  PRIVATE_CHEQUE_HIT_3,
];
const PRIVATE_LOAN_BASE_VALUE = 600000;
const PRIVATE_CHEQUE_PAYMENT = 50000;
const PRIVATE_SHRINK_PER_HIT = PRIVATE_CHEQUE_PAYMENT / PRIVATE_LOAN_BASE_VALUE;
const PRIVATE_SHRINK_LEAD = 9;

const CHEQUES = [
  {
    inFrame: CHEQUE_IN_START,
    flyFrame: CHEQUE_FLY_START,
    from: { x: 1400, y: 610 },
    to: { x: REDRAW_BAR_CENTER_X, y: 620 },
    rotate: -6,
    scale: 1.2,
  },
  {
    inFrame: CHEQUE_GROUP_IN_START,
    flyFrame: CHEQUE_GROUP_FLY_START,
    from: { x: 1400, y: 500 },
    to: { x: REDRAW_BAR_CENTER_X, y: 560 },
    rotate: -4,
  },
  {
    inFrame: CHEQUE_GROUP_IN_START + CHEQUE_GROUP_IN_STAGGER,
    flyFrame: CHEQUE_GROUP_FLY_START + CHEQUE_GROUP_FLY_STAGGER,
    from: { x: 1330, y: 615 },
    to: { x: REDRAW_BAR_CENTER_X, y: 650 },
    rotate: 5,
  },
  {
    inFrame: CHEQUE_GROUP_IN_START + CHEQUE_GROUP_IN_STAGGER * 2,
    flyFrame: CHEQUE_GROUP_FLY_START + CHEQUE_GROUP_FLY_STAGGER * 2,
    from: { x: 1470, y: 615 },
    to: { x: REDRAW_BAR_CENTER_X, y: 740 },
    rotate: 7,
  },
  {
    inFrame: PRIVATE_CHEQUE_IN_START,
    flyFrame: PRIVATE_CHEQUE_FLY_START,
    from: { x: 1400, y: 500 },
    to: { x: REDRAW_BAR_CENTER_X, y: 560 },
    rotate: -4,
  },
  {
    inFrame: PRIVATE_CHEQUE_IN_START + PRIVATE_CHEQUE_IN_STAGGER,
    flyFrame: PRIVATE_CHEQUE_FLY_START + PRIVATE_CHEQUE_FLY_STAGGER,
    from: { x: 1330, y: 615 },
    to: { x: REDRAW_BAR_CENTER_X, y: 650 },
    rotate: 5,
  },
  {
    inFrame: PRIVATE_CHEQUE_IN_START + PRIVATE_CHEQUE_IN_STAGGER * 2,
    flyFrame: PRIVATE_CHEQUE_FLY_START + PRIVATE_CHEQUE_FLY_STAGGER * 2,
    from: { x: 1470, y: 615 },
    to: { x: REDRAW_BAR_CENTER_X, y: 740 },
    rotate: 7,
  },
];

export const INVESTMENT_PROPERTY_DURATION =
  BEATS.closingStart - BEATS.invStart;

export const Scene04_InvestmentProperty: React.FC = () => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shrunkScale =
    1 -
    0.05 *
      CHEQUE_HITS.reduce(
        (sum, hit) =>
          sum +
          spring({
            frame: localFrame - (hit - 9),
            fps,
            config: { damping: 24, stiffness: 140, mass: 0.8 },
          }),
        0,
      );

  const restore = spring({
    frame: localFrame - BAR_RESTORE_START,
    fps,
    config: { damping: 22, stiffness: 110, mass: 0.9 },
  });

  const privateShrink = PRIVATE_CHEQUE_HITS.reduce(
    (sum, hit) =>
      sum +
      spring({
        frame: localFrame - (hit - PRIVATE_SHRINK_LEAD),
        fps,
        config: { damping: 24, stiffness: 140, mass: 0.8 },
      }),
    0,
  );

  const privateBarScale = Math.max(
    0.55,
    1 - PRIVATE_SHRINK_PER_HIT * privateShrink,
  );

  const barScale = Math.min(1, shrunkScale + (1 - shrunkScale) * restore);

  const blueHeight = (LAYOUT.barMaxHeight - LAYOUT.offsetHeight) * barScale;
  const orangeHeight = LAYOUT.offsetHeight * barScale;
  const blueCenterY = LAYOUT.baselineY - blueHeight / 2;
  const orangeCenterY = LAYOUT.baselineY - blueHeight - orangeHeight / 2;

  const mixedTextIn = spring({
    frame: localFrame - MIXED_TEXT_START,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  const mixedTextOpacityIn = interpolate(
    localFrame,
    [MIXED_TEXT_START, MIXED_TEXT_START + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const mixedTextFadeOut = interpolate(
    localFrame,
    [BAR_RESTORE_START, BAR_RESTORE_START + 24],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const splitProgress = interpolate(
    localFrame,
    [SPLIT_START, SPLIT_START + SPLIT_DURATION],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const privateLabelX =
    REDRAW_BAR_CENTER_X + (PRIVATE_LOAN_CENTER_X - REDRAW_BAR_CENTER_X) * splitProgress;
  const privateArc = 50 * Math.sin(Math.PI * splitProgress);
  const privateLabelY =
    orangeCenterY +
    (LAYOUT.baselineY - LAYOUT.offsetHeight / 2 - orangeCenterY) * splitProgress -
    privateArc;

  const privateLoanLabelStart = inv(BEATS.invPrivateLoanLabel);

  const privateLoanLabelPop = spring({
    frame: localFrame - privateLoanLabelStart,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  const privateLoanLabelOpacity = interpolate(
    localFrame,
    [privateLoanLabelStart, privateLoanLabelStart + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const extraLoanSlideX = interpolate(
    localFrame,
    [BAR_SLIDE_START, BAR_SLIDE_END],
    [0, BAR_SLIDE_DISTANCE],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const redrawSlideX = interpolate(
    localFrame,
    [REDRAW_SLIDE_START, REDRAW_SLIDE_END],
    [0, REDRAW_SLIDE_DISTANCE],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const cameraFrame = interpolate(
    localFrame,
    [REDRAW_ZOOM_START, REDRAW_ZOOM_END],
    [TIMING.bothZoomEnd, TIMING.bothZoomStart],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const dividerFade = interpolate(
    localFrame,
    [REDRAW_ZOOM_START, REDRAW_ZOOM_END],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const investmentDrain = interpolate(
    localFrame,
    [SOLD_LOAN_HIT, SOLD_LOAN_HIT + SOLD_INVESTMENT_CLEAR_FRAMES],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const investmentRefill = interpolate(
    localFrame,
    [BAR_RESTORE_START, BAR_RESTORE_START + SOLD_INVESTMENT_REFILL_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const soldInvestmentScale =
    localFrame >= BAR_RESTORE_START ? investmentRefill : investmentDrain;

  const investmentLabelFade =
    localFrame >= BAR_RESTORE_START ? investmentRefill : investmentDrain;

  const houseBlurIn = interpolate(
    localFrame,
    [HOUSE_BLUR_IN_START, HOUSE_BLUR_IN_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const houseBlurOut = interpolate(
    localFrame,
    [HOUSE_BLUR_OUT_START, HOUSE_BLUR_OUT_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const houseBlurOpacity = houseBlurIn * (1 - houseBlurOut);

  const amountFade = interpolate(
    localFrame,
    [AMOUNT_FADE_START, AMOUNT_FADE_START + AMOUNT_FADE_DURATION],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const sceneFrame = (() => {
    if (localFrame <= PAUSE_END) {
      return CASH_BAG_LANDED_FRAME;
    }

    if (localFrame <= MERGE_BEGIN_LOCAL) {
      return interpolate(
        localFrame,
        [PAUSE_END, MERGE_BEGIN_LOCAL],
        [CASH_BAG_LANDED_FRAME, TIMING.mergeStart],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        },
      );
    }

    return Math.min(
      TIMING.mergeStart + (localFrame - MERGE_BEGIN_LOCAL),
      MERGE_END_SCENE,
    );
  })();

  return (
    <AbsoluteFill>
      <HookComparison
        customFrame={sceneFrame}
        cameraFrame={cameraFrame}
        attention={false}
        arrowFadeFrame={ARROW_FADE_SCENE}
        offsetCollapseStart={COLLAPSE_SCENE_START}
        offsetCollapseEnd={COLLAPSE_SCENE_END}
        offsetFadeFrame={COLLAPSE_SCENE_END - 12}
        newHomeExitFrame={localFrame}
        newHomeExitStart={HOUSE_EXIT_LOCAL}
        loanSlideOffset={extraLoanSlideX}
        redrawSlideOffset={redrawSlideX}
        redrawBarScale={barScale}
        redrawSplitProgress={splitProgress}
        redrawSplitOffsetX={SPLIT_OFFSET_X}
        redrawPrivateBarScale={privateBarScale}
        redrawInvestmentBarScale={soldInvestmentScale}
        dividerFade={dividerFade}
        reverseCar={{
          frame: localFrame,
          startFrame: REVERSE_CAR_START,
          endFrame: REVERSE_CAR_END,
        }}
      />

      <CameraRig customFrame={cameraFrame}>
        <ChequePayoff
          cheques={CHEQUES}
          flyDuration={CHEQUE_FLY_DURATION}
          clipX={REDRAW_BAR_LEFT}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <div
          style={{
            position: "absolute",
            left: PRIVATE_LOAN_CENTER_X - LAYOUT.barWidth / 2,
            top: LAYOUT.baselineY - LAYOUT.offsetHeight - 102,
            width: 200,
            opacity: privateLoanLabelOpacity,
            scale: 0.75 + 0.25 * privateLoanLabelPop,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 2.5,
              color: COLORS.muted,
            }}
          >
            ACTIVE LOAN
          </div>
          <div
            style={{
              marginTop: 2,
              fontFamily: FONT_FAMILY,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -0.5,
              color: COLORS.primary,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {formatUSD(LAYOUT.offsetMax)}
          </div>
        </div>
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <div
          style={{
            position: "absolute",
            left: REDRAW_BAR_CENTER_X,
            top: blueCenterY,
            translate: "-50% -50%",
          }}
        >
          <DoodleAmount
            text="Private"
            startFrame={PRIVATE_LABEL_START}
            color="#FFFFFF"
            fontSize={30}
            drawFrames={LABEL_DRAW_FRAMES}
            rotate={-4}
            shadowColor="rgba(15, 23, 42, 0.25)"
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: privateLabelX,
            top: privateLabelY,
            translate: "-50% -50%",
            opacity: investmentLabelFade,
          }}
        >
          <DoodleAmount
            text="Investment"
            startFrame={INVEST_LABEL_START}
            color="#FFFFFF"
            fontSize={30}
            drawFrames={LABEL_DRAW_FRAMES}
            rotate={3}
            shadowColor="rgba(15, 23, 42, 0.25)"
          />
        </div>
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <div
          style={{
            position: "absolute",
            left: 1300,
            top: 540,
            translate: "-50% -50%",
            textAlign: "center",
            opacity: mixedTextOpacityIn * mixedTextFadeOut,
            scale: 0.9 + 0.1 * mixedTextIn,
            transformOrigin: "center center",
            fontFamily: FONT_FAMILY,
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: 0.5,
            color: COLORS.primary,
            whiteSpace: "pre-line",
          }}
        >
          {"Mixed Purpose\nLoan"}
        </div>
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <InvestmentStamp
          slamStart={BADGE_SLAM_START}
          impactFrame={BADGE_IMPACT}
          forLeaseFrame={FOR_LEASE_FRAME}
          exitStartFrame={HOUSE_EXIT_LOCAL}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <TaxDeductibleInterest
          left={315}
          top={490}
          timing={LEFT_MATH_TIMING}
          showPrincipal={false}
          showCircle={false}
          resultValue={0}
          resultShiftY={-16}
          circleStart={LEFT_MATH_TIMING.circleStart}
          circleEnd={LEFT_MATH_TIMING.circleEnd}
          fadeOutFrame={ANNOTATION_FADE_START}
          fadeOutDuration={ANNOTATION_FADE_DURATION}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <RedrawBracketNote
          bracketStart={BRACKET_START}
          noteStart={NOTE_START}
          slideX={redrawSlideX}
          fadeOutFrame={ANNOTATION_FADE_START}
          fadeOutDuration={ANNOTATION_FADE_DURATION}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <TaxDeductibleInterest
          left={1140}
          top={490}
          principal={200000}
          resultValue={12000}
          timing={RIGHT_MATH_TIMING}
          circleStart={RIGHT_MATH_TIMING.circleStart}
          circleEnd={RIGHT_MATH_TIMING.circleEnd}
          fadeOutFrame={ANNOTATION_FADE_START}
          fadeOutDuration={ANNOTATION_FADE_DURATION}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <div
          style={{
            position: "absolute",
            left: LAYOUT.leftLoanX + extraLoanSlideX,
            top: LAYOUT.baselineY - LAYOUT.barMaxHeight / 2,
            translate: "-50% -50%",
            opacity: amountFade,
          }}
        >
          <DoodleAmount
            text="800k"
            startFrame={AMOUNT_800_START}
            color="#FFFFFF"
            fontSize={38}
            drawFrames={AMOUNT_DRAW_FRAMES}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: LAYOUT.rightLoanX + redrawSlideX,
            top: LAYOUT.baselineY - LAYOUT.barMaxHeight + LAYOUT.offsetHeight / 2,
            translate: "-50% -50%",
            opacity: amountFade,
          }}
        >
          <DoodleAmount
            text="200k"
            startFrame={AMOUNT_200_START}
            color="#FFFFFF"
            fontSize={38}
            drawFrames={AMOUNT_DRAW_FRAMES}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: LAYOUT.rightLoanX + redrawSlideX,
            top:
              LAYOUT.baselineY -
              LAYOUT.barMaxHeight +
              LAYOUT.offsetHeight +
              (LAYOUT.barMaxHeight - LAYOUT.offsetHeight) / 2,
            translate: "-50% -50%",
            opacity: amountFade,
          }}
        >
          <DoodleAmount
            text="600k"
            startFrame={AMOUNT_600_START}
            color="#FFFFFF"
            fontSize={38}
            drawFrames={AMOUNT_DRAW_FRAMES}
          />
        </div>
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <SplitLoanBadge
          startFrame={SPLIT_BADGE_START}
          centerX={SPLIT_BADGE_X}
          centerY={SPLIT_BADGE_Y}
        />
      </CameraRig>

      <AbsoluteFill
        style={{
          opacity: houseBlurOpacity,
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          backgroundColor: "rgba(246, 248, 251, 0.55)",
        }}
      />

      <CameraRig customFrame={cameraFrame}>
        <HouseBadge
          centerX={650}
          centerY={540}
          size={HOUSE_SIZE}
          badge="Private"
          startFrame={HOUSE1_FRAME}
          badgeFrame={HOUSE1_FRAME + HOUSE_BADGE_DELAY}
          badgeBackground={COLORS.amber}
          badgeColor="#3B2205"
          badgeShadow="0 12px 34px rgba(217, 119, 6, 0.35)"
          rotate={-4}
          exitStartFrame={ICONS_EXIT_START}
          icons={[
            {
              startFrame: HOUSE1_FRAME,
              node: <HouseGraphic size={HOUSE_SIZE} />,
            },
            {
              startFrame: PRIVATE_BATH_FRAME,
              node: (
                <Img
                  src={staticFile("icons/bathtub.svg")}
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />
              ),
            },
            {
              startFrame: PRIVATE_CAR_FRAME,
              node: (
                <Img
                  src={staticFile("icons/car.svg")}
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />
              ),
            },
            {
              startFrame: PRIVATE_BEACH_FRAME,
              node: (
                <Img
                  src={staticFile("icons/beach.svg")}
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />
              ),
            },
          ]}
        />
        <HouseBadge
          centerX={1270}
          centerY={540}
          size={HOUSE_SIZE}
          badge="Income Producing"
          startFrame={HOUSE2_FRAME}
          badgeFrame={HOUSE2_FRAME + HOUSE_BADGE_DELAY}
          badgeBackground={COLORS.emerald}
          badgeColor="#FFFFFF"
          badgeShadow="0 12px 34px rgba(5, 150, 105, 0.4)"
          rotate={4}
          forLeaseFrame={HOUSE2_SIGN_FRAME}
          exitStartFrame={ICONS_EXIT_START}
          icons={[
            {
              startFrame: HOUSE2_FRAME,
              node: <HouseGraphic size={HOUSE_SIZE} />,
            },
            {
              startFrame: INVEST_BUSINESS_FRAME,
              node: (
                <Img
                  src={staticFile("icons/business.svg")}
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />
              ),
            },
            {
              startFrame: INVEST_SHARES_FRAME,
              node: (
                <Img
                  src={staticFile("icons/shares.svg")}
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />
              ),
            },
          ]}
        />
      </CameraRig>

      <CameraRig customFrame={cameraFrame}>
        <SoldInvestmentSequence
          houseFrame={SOLD_HOUSE_FRAME}
          signFrame={SOLD_SIGN_FRAME}
          chequesFrame={SOLD_CHEQUES_FRAME}
          walletFrame={SOLD_WALLET_FRAME}
          payoffFrame={SOLD_PAYOFF_FRAME}
          walletHit1Frame={SOLD_WALLET_HIT_1}
          walletHit2Frame={SOLD_WALLET_HIT_2}
          loanHitFrame={SOLD_LOAN_HIT}
          exitFrame={SOLD_EXIT_FRAME}
          loanTarget={{ x: REDRAW_BAR_CENTER_X, y: 560 }}
        />
      </CameraRig>

      <Sequence from={REVERSE_CAR_START} durationInFrames={REVERSE_CAR_END - REVERSE_CAR_START}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={FOR_LEASE_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={FOR_LEASE_FRAME + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} from={1} />
      </Sequence>
      <Sequence from={MERGE_BEGIN_LOCAL} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={MERGE_END_LOCAL} durationInFrames={30}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={COLLAPSE_LOCAL} durationInFrames={45}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={EXIT_LOCAL} durationInFrames={60}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={BAR_SLIDE_START} durationInFrames={70}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={LEFT_MATH_TIMING.writeStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={LEFT_MATH_TIMING.underlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={LEFT_MATH_TIMING.resultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={BRACKET_START} durationInFrames={30}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={REDRAW_SLIDE_START} durationInFrames={70}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={RIGHT_MATH_TIMING.writeStart} durationInFrames={60}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={RIGHT_MATH_TIMING.underlineStart} durationInFrames={30}>
        <Audio src={staticFile("sfx/marker-line.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={RIGHT_MATH_TIMING.principalStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={RIGHT_MATH_TIMING.rateStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={RIGHT_MATH_TIMING.resultStart} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={HOUSE_BLUR_IN_START} durationInFrames={36}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={HOUSE1_FRAME} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={HOUSE1_FRAME + HOUSE_BADGE_DELAY} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={HOUSE2_FRAME} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={HOUSE2_FRAME + HOUSE_BADGE_DELAY} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={HOUSE2_SIGN_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={HOUSE2_SIGN_FRAME + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} from={1} />
      </Sequence>
      <Sequence from={PRIVATE_BATH_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={PRIVATE_CAR_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={PRIVATE_BEACH_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={INVEST_BUSINESS_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={INVEST_SHARES_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={ICONS_EXIT_START} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={HOUSE_BLUR_OUT_START} durationInFrames={36}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={REDRAW_ZOOM_START} durationInFrames={70}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={CHEQUE_IN_START} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CHEQUE_FLY_START} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={CHEQUE_HIT_1} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={CHEQUE_GROUP_IN_START} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence
        from={CHEQUE_GROUP_IN_START + CHEQUE_GROUP_IN_STAGGER}
        durationInFrames={20}
      >
        <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
      </Sequence>
      <Sequence
        from={CHEQUE_GROUP_IN_START + CHEQUE_GROUP_IN_STAGGER * 2}
        durationInFrames={20}
      >
        <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={CHEQUE_GROUP_FLY_START} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence
        from={CHEQUE_GROUP_FLY_START + CHEQUE_GROUP_FLY_STAGGER}
        durationInFrames={30}
      >
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence
        from={CHEQUE_GROUP_FLY_START + CHEQUE_GROUP_FLY_STAGGER * 2}
        durationInFrames={30}
      >
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={CHEQUE_HIT_2} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CHEQUE_HIT_3} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CHEQUE_HIT_4} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={PRIVATE_LABEL_START} durationInFrames={24}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={INVEST_LABEL_START} durationInFrames={24}>
        <Audio src={staticFile("sfx/scribble.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={MIXED_TEXT_START} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={BAR_RESTORE_START} durationInFrames={45}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SPLIT_START} durationInFrames={45}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SPLIT_BADGE_START + 6} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={PRIVATE_CHEQUE_IN_START} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence
        from={PRIVATE_CHEQUE_IN_START + PRIVATE_CHEQUE_IN_STAGGER}
        durationInFrames={20}
      >
        <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
      </Sequence>
      <Sequence
        from={PRIVATE_CHEQUE_IN_START + PRIVATE_CHEQUE_IN_STAGGER * 2}
        durationInFrames={20}
      >
        <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={PRIVATE_CHEQUE_FLY_START} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence
        from={PRIVATE_CHEQUE_FLY_START + PRIVATE_CHEQUE_FLY_STAGGER}
        durationInFrames={30}
      >
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence
        from={PRIVATE_CHEQUE_FLY_START + PRIVATE_CHEQUE_FLY_STAGGER * 2}
        durationInFrames={30}
      >
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={PRIVATE_CHEQUE_HIT_1} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={PRIVATE_CHEQUE_HIT_2} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={PRIVATE_CHEQUE_HIT_3} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={SOLD_HOUSE_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={SOLD_SIGN_FRAME} durationInFrames={30}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SOLD_SIGN_FRAME + 8} durationInFrames={24}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={SOLD_CHEQUES_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SOLD_WALLET_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SOLD_PAYOFF_FRAME} durationInFrames={40}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={SOLD_WALLET_HIT_1} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={SOLD_WALLET_HIT_2} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={SOLD_LOAN_HIT} durationInFrames={24}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={SOLD_EXIT_FRAME} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.22} />
      </Sequence>
    </AbsoluteFill>
  );
};
