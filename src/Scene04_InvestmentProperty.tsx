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
import { TaxDeductibleInterest } from "./components/hook/TaxDeductibleInterest";
import {
  CASH_BAG_LANDED_FRAME,
  COLORS,
  FONT_FAMILY,
  LAYOUT,
  TIMING,
  formatUSD,
} from "./components/hook/constants";

const REVERSE_CAR_START = 0;
const REVERSE_CAR_END = 140;
const BADGE_SLAM_START = 200;
const BADGE_IMPACT = 212;
const FOR_LEASE_FRAME = 260;
const PAUSE_END = FOR_LEASE_FRAME + 60;
const RAMP_FRAMES = 18;
const MERGE_BEGIN_LOCAL = PAUSE_END + RAMP_FRAMES;
const ARROW_FADE_SCENE = TIMING.offsetCollapseStart;
const COLLAPSE_SCENE_START = TIMING.offsetCollapseStart;
const COLLAPSE_SCENE_END = TIMING.offsetCollapseEnd;
const MERGE_END_SCENE = COLLAPSE_SCENE_END + 7;

const MERGE_END_LOCAL =
  MERGE_BEGIN_LOCAL + (TIMING.mergeEnd - TIMING.mergeStart);
const COLLAPSE_LOCAL =
  MERGE_BEGIN_LOCAL + (COLLAPSE_SCENE_START - TIMING.mergeStart);
const COLLAPSE_END_LOCAL =
  MERGE_BEGIN_LOCAL + (COLLAPSE_SCENE_END - TIMING.mergeStart);
const HOUSE_EXIT_LOCAL = COLLAPSE_END_LOCAL + 60;
const HOUSE_EXIT_DURATION = 64;
const EXIT_LOCAL = HOUSE_EXIT_LOCAL;

const BAR_SLIDE_START = EXIT_LOCAL + HOUSE_EXIT_DURATION + 60;
const BAR_SLIDE_END = BAR_SLIDE_START + 70;
const BAR_SLIDE_DISTANCE = -255;
const LEFT_MATH_START = BAR_SLIDE_END + 30;

const LEFT_MATH_TIMING = {
  writeStart: LEFT_MATH_START,
  writeEnd: LEFT_MATH_START + 56,
  underlineStart: LEFT_MATH_START + 54,
  underlineEnd: LEFT_MATH_START + 82,
  principalStart: LEFT_MATH_START + 82,
  principalEnd: LEFT_MATH_START + 96,
  rateStart: LEFT_MATH_START + 96,
  rateEnd: LEFT_MATH_START + 110,
  resultStart: LEFT_MATH_START + 92,
  resultEnd: LEFT_MATH_START + 106,
  circleStart: LEFT_MATH_START + 114,
  circleEnd: LEFT_MATH_START + 148,
};

const BRACKET_START = LEFT_MATH_TIMING.circleEnd + 24;
const NOTE_START = BRACKET_START + 24;
const REDRAW_SLIDE_START = NOTE_START + 30;
const REDRAW_SLIDE_END = REDRAW_SLIDE_START + 70;
const REDRAW_SLIDE_DISTANCE = 360;
const RIGHT_MATH_START = REDRAW_SLIDE_END + 12;

const RIGHT_MATH_TIMING = {
  writeStart: RIGHT_MATH_START,
  writeEnd: RIGHT_MATH_START + 56,
  underlineStart: RIGHT_MATH_START + 54,
  underlineEnd: RIGHT_MATH_START + 82,
  principalStart: RIGHT_MATH_START + 88,
  principalEnd: RIGHT_MATH_START + 102,
  rateStart: RIGHT_MATH_START + 132,
  rateEnd: RIGHT_MATH_START + 148,
  resultStart: RIGHT_MATH_START + 178,
  resultEnd: RIGHT_MATH_START + 192,
  circleStart: RIGHT_MATH_START + 200,
  circleEnd: RIGHT_MATH_START + 234,
};

const HOUSE1_FRAME = RIGHT_MATH_TIMING.circleEnd + 64;
const HOUSE2_FRAME = HOUSE1_FRAME + 36;
const HOUSE_BADGE_DELAY = 16;
const HOUSE2_SIGN_FRAME = HOUSE2_FRAME + 18;

const HOUSE_SIZE = 340;
const ICON_SIZE = 250;

const AMOUNT_600_START = COLLAPSE_END_LOCAL;
const AMOUNT_150_START = COLLAPSE_END_LOCAL + 20;
const AMOUNT_450_START = COLLAPSE_END_LOCAL + 40;
const AMOUNT_DRAW_FRAMES = 18;

const PRIVATE_BATH_FRAME = HOUSE2_SIGN_FRAME + 60;
const PRIVATE_CAR_FRAME = PRIVATE_BATH_FRAME + 45;
const PRIVATE_BEACH_FRAME = PRIVATE_CAR_FRAME + 45;
const INVEST_BUSINESS_FRAME = PRIVATE_BEACH_FRAME + 60;
const INVEST_SHARES_FRAME = INVEST_BUSINESS_FRAME + 45;

const ICONS_EXIT_START = INVEST_SHARES_FRAME + 45;
const REDRAW_ZOOM_START = ICONS_EXIT_START;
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
const LABEL_TO_CHEQUE_DELAY = 60;
const PRIVATE_LABEL_START = REDRAW_ZOOM_END + 12;
const INVEST_LABEL_START = PRIVATE_LABEL_START + LABEL_DRAW_FRAMES;
const LABELS_END = INVEST_LABEL_START + LABEL_DRAW_FRAMES;

const CHEQUE_FLY_DURATION = 22;
const CHEQUE_IN_START = LABELS_END + LABEL_TO_CHEQUE_DELAY;
const CHEQUE_FLY_START = CHEQUE_IN_START + 20 + 60;
const CHEQUE_HIT_1 = CHEQUE_FLY_START + CHEQUE_FLY_DURATION;

const CHEQUE_GROUP_IN_START = CHEQUE_HIT_1 + 20 + 60;
const CHEQUE_GROUP_IN_STAGGER = 8;
const CHEQUE_GROUP_FLY_START =
  CHEQUE_GROUP_IN_START + CHEQUE_GROUP_IN_STAGGER * 2 + 30;
const CHEQUE_GROUP_FLY_STAGGER = 7;
const CHEQUE_HIT_2 = CHEQUE_GROUP_FLY_START + CHEQUE_FLY_DURATION;
const CHEQUE_HIT_3 =
  CHEQUE_GROUP_FLY_START + CHEQUE_GROUP_FLY_STAGGER + CHEQUE_FLY_DURATION;
const CHEQUE_HIT_4 =
  CHEQUE_GROUP_FLY_START +
  CHEQUE_GROUP_FLY_STAGGER * 2 +
  CHEQUE_FLY_DURATION;

const CHEQUE_HITS = [CHEQUE_HIT_1, CHEQUE_HIT_2, CHEQUE_HIT_3, CHEQUE_HIT_4];

const MIXED_TEXT_START = CHEQUE_HIT_4 + 76;
const BAR_RESTORE_START = MIXED_TEXT_START + 60;

const REDRAW_BAR_CENTER_X = LAYOUT.rightLoanX + REDRAW_SLIDE_DISTANCE;
const REDRAW_BAR_LEFT = REDRAW_BAR_CENTER_X - LAYOUT.barWidth / 2;

const SPLIT_OFFSET_X = -700;
const PRIVATE_LOAN_CENTER_X = REDRAW_BAR_CENTER_X + SPLIT_OFFSET_X;
const SPLIT_START = BAR_RESTORE_START + 60;
const SPLIT_DURATION = 40;

const PRIVATE_CHEQUE_IN_START = SPLIT_START + SPLIT_DURATION + 100;
const PRIVATE_CHEQUE_IN_STAGGER = 8;
const PRIVATE_CHEQUE_FLY_START =
  PRIVATE_CHEQUE_IN_START + PRIVATE_CHEQUE_IN_STAGGER * 2 + 30;
const PRIVATE_CHEQUE_FLY_STAGGER = 7;
const PRIVATE_CHEQUE_HIT_1 = PRIVATE_CHEQUE_FLY_START + CHEQUE_FLY_DURATION;
const PRIVATE_CHEQUE_HIT_2 =
  PRIVATE_CHEQUE_FLY_START + PRIVATE_CHEQUE_FLY_STAGGER + CHEQUE_FLY_DURATION;
const PRIVATE_CHEQUE_HIT_3 =
  PRIVATE_CHEQUE_FLY_START +
  PRIVATE_CHEQUE_FLY_STAGGER * 2 +
  CHEQUE_FLY_DURATION;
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

export const INVESTMENT_PROPERTY_DURATION = PRIVATE_CHEQUE_HIT_3 + 90;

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

  const privateLoanLabelStart = SPLIT_START + SPLIT_DURATION - 6;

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
        offsetFadeFrame={TIMING.offsetCollapseEnd - 12}
        newHomeExitFrame={localFrame}
        newHomeExitStart={HOUSE_EXIT_LOCAL}
        loanSlideOffset={extraLoanSlideX}
        redrawSlideOffset={redrawSlideX}
        redrawBarScale={barScale}
        redrawSplitProgress={splitProgress}
        redrawSplitOffsetX={SPLIT_OFFSET_X}
        redrawPrivateBarScale={privateBarScale}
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
            startFrame={AMOUNT_600_START}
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
            startFrame={AMOUNT_150_START}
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
            startFrame={AMOUNT_450_START}
            color="#FFFFFF"
            fontSize={38}
            drawFrames={AMOUNT_DRAW_FRAMES}
          />
        </div>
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

      <Sequence from={REVERSE_CAR_START} durationInFrames={REVERSE_CAR_END - REVERSE_CAR_START}>
        <Audio src={staticFile("sfx/small-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={BADGE_IMPACT} durationInFrames={30}>
        <Audio src={staticFile("sfx/metal-impact.wav")} volume={0.34} />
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
    </AbsoluteFill>
  );
};
