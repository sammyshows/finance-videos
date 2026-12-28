import { BEATS } from "../../timings";

export const FONT_FAMILY =
  'Inter, "Inter var", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const COLORS = {
  background: "#F6F8FB",
  primary: "#0F172A",
  muted: "#64748B",
  blue: "#2563EB",
  yellow: "#F59E0B",
  emerald: "#059669",
  amber: "#D97706",
  ghost: "rgba(100, 116, 139, 0.12)",
  ghostBorder: "rgba(100, 116, 139, 0.5)",
  track: "rgba(15, 23, 42, 0.035)",
  trackBorder: "rgba(15, 23, 42, 0.08)",
} as const;

export const LAYOUT = {
  width: 1920,
  height: 1080,
  dividerX: 960,
  baselineY: 860,
  barWidth: 190,
  barMaxHeight: 440,
  leftLoanX: 375,
  leftOffsetX: 585,
  rightLoanX: 1440,
  leftHomeX: 480,
  houseY: 190,
  loanMax: 800000,
  offsetMax: 200000,
  offsetHeight: 110,
} as const;

export const formatUSD = (value: number) =>
  `$${Math.round(value).toLocaleString("en-US")}`;

export const NEW_HOME = {
  centerX: 960,
  centerY: 940,
  houseSize: 240,
  revealFrame: 992,
  badgeFrame: 992,
} as const;

export const TIMING = {
  textFadeOut: 910,
  regrowStart: 1092,
  regrowEnd: 1152,
  bagLaunch: 1147,
  bagThud: 1169,
  zoomOutStart: 918,
  zoomOutEnd: 974,
  zoomOutScale: 2 / 3,
  offsetAttention: 1250,
  bagAttention: 1310,
  mergeStart: 1355,
  mergeEnd: 1385,
  newHomeExitStart: 2175,
  zoomBackStart: 1535,
  zoomBackEnd: 1591,
  carDriveStart: 1651,
  carDriveEnd: 1791,
  arrowFadeStart: 1566,
  offsetCollapseStart: 1445,
  offsetCollapseEnd: 1475,
  propertyTextIn: 1878,
  propertyTextOut: 1938,
  amount600Start: 1993,
  amount150Start: 2022,
  amount450Start: 2051,
  amountDrawFrames: 20,
  investmentBadge: 1851,
  forLease: 1933,
  focusStart: 2175,
  focusEnd: 2245,
  focusScale: 1.25,
  focusX: 470,
  focusY: 490,
  taxSlideStart: 2175,
  taxSlideEnd: 2245,
  taxSlideDistance: 360,
  taxWriteStart: 2275,
  taxWriteEnd: 2331,
  taxUnderlineStart: 2329,
  taxUnderlineEnd: 2357,
  taxPrincipalStart: 2363,
  taxPrincipalEnd: 2377,
  taxRateStart: 2407,
  taxRateEnd: 2423,
  taxResultStart: 2453,
  taxResultEnd: 2467,
  taxCircleStart: 2475,
  taxCircleEnd: 2509,
  redrawFocusStart: 2519,
  redrawFocusEnd: 2599,
  measureBracketStart: 2599,
  measureBracketDraw: 22,
  measureNoteStart: 2623,
  redrawTaxWriteStart: 2645,
  redrawTaxWriteEnd: 2701,
  redrawTaxUnderlineStart: 2699,
  redrawTaxUnderlineEnd: 2727,
  redrawTaxPrincipalStart: 2733,
  redrawTaxPrincipalEnd: 2747,
  redrawTaxRateStart: 2777,
  redrawTaxRateEnd: 2793,
  redrawTaxResultStart: 2823,
  redrawTaxResultEnd: 2837,
  redrawTaxCircleStart: 2845,
  redrawTaxCircleEnd: 2879,
  bothZoomStart: 2897,
  bothZoomEnd: 2957,
  overviewScale: 0.9,
  circleLeftStart: 2987,
  circleLeftEnd: 3023,
  circleRightStart: 3035,
  circleRightEnd: 3071,
  bonusStart: 3087,
  redrawFocusX: 1450,
  redrawFocusY: 490,
  newHomeOutStart: 2459,
  newHomeOutEnd: 2505,
} as const;

export const CASH_BAG_LANDED_FRAME = TIMING.bagThud + 16;
// Hook comparison length is driven by the rewind beat, so the rewind follows the
// voiceover instead of a fixed 3167-frame cut. (rewindStart is parked by the +20s
// rule until it's filled, which extends the hook to contain all its beats.)
export const HOOK_COMPARISON_DURATION_IN_FRAMES =
  BEATS.rewindStart - BEATS.hookStart;
export const END_OF_HOOK_COMPARISON_FRAME =
  HOOK_COMPARISON_DURATION_IN_FRAMES - 1;
export const REWIND_DURATION_IN_FRAMES = 90;
export const REWIND_FADE_OUT_START = REWIND_DURATION_IN_FRAMES - 15;

// ── Hook timing decoupling ──────────────────────────────────────────────
// DEFAULT_HOOK_TIMING is the original timing, used by Scene 4 + Rewind (do not
// edit). HOOK_TIMING is a separate, independent copy used by the standalone Hook
// Comparison so it can be re-timed to the voiceover without affecting Scene 4.
// Early "anchor" fields in HOOK_TIMING are derived from BEATS (falling back to the
// legacy local frame when a beat is still s(0)).
const HOOK_START = BEATS.hookStart;
const hookLocal = (beat: number, fallback: number) =>
  beat > 0 ? beat - HOOK_START : fallback;
const depositLocal = hookLocal(BEATS.hookOffsetDeposit, 330);

export const DEFAULT_HOOK_TIMING = {
  ...TIMING,
  revealFrame: NEW_HOME.revealFrame,
  badgeFrame: NEW_HOME.badgeFrame,
  homeRevealFrame: 0,
  homeBadgeFrame: 30,
  offsetBadgeFrame: 70,
  redrawBadgeFrame: 100,
  barsRiseFrame: 150,
  loansFillFrame: 180,
  offsetAlignFrame: 252,
  offsetAppearsFrame: 320,
  offsetDepositFrame: 330,
  amount200PulseFrame: 475,
  amount800PulseFrame: 520,
  leftArrowFrame: 520,
  leftInterestLabelFrame: 600,
  rightArrowFrame: 770,
  rightInterestLabelFrame: 850,
  redrawDropFrame: 630,
  taxHighlightStart: 1_000_000,
  overlayIn: 1_000_000,
  overlayOut: 1_000_100,
  overlayHomeFrame: 1_000_200,
  overlayInvestmentFrame: 1_000_300,
  overlayArrowFrame: 1_000_400,
};

export const HOOK_TIMING = {
  ...TIMING,
  revealFrame: hookLocal(BEATS.hookNewHomeReveal, NEW_HOME.revealFrame),
  badgeFrame: hookLocal(BEATS.hookNewHomeBadge, NEW_HOME.badgeFrame),
  homeRevealFrame: hookLocal(BEATS.hookHomeReveal, 0),
  homeBadgeFrame: hookLocal(BEATS.hookHomeBadge, 30),
  offsetBadgeFrame: hookLocal(BEATS.hookOffsetBadge, 70),
  redrawBadgeFrame: hookLocal(BEATS.hookRedrawBadge, 100),
  barsRiseFrame: hookLocal(BEATS.hookBarsRise, 150),
  loansFillFrame: hookLocal(BEATS.hookLoansFill, 180),
  offsetAlignFrame: hookLocal(BEATS.hookOffsetAligns, 252),
  offsetAppearsFrame:
    BEATS.hookOffsetAppears > 0
      ? BEATS.hookOffsetAppears - HOOK_START
      : hookLocal(BEATS.hookOffsetAligns, 252) + 30,
  offsetDepositFrame: depositLocal,
  amount200PulseFrame:
    BEATS.hookAmount200Pulse > 0
      ? BEATS.hookAmount200Pulse - HOOK_START
      : depositLocal + 145,
  amount800PulseFrame:
    BEATS.hookAmount800Pulse > 0
      ? BEATS.hookAmount800Pulse - HOOK_START
      : depositLocal + 190,
  leftArrowFrame: hookLocal(BEATS.hookLeftArrow, 520),
  leftInterestLabelFrame: hookLocal(BEATS.hookLeftInterestLabel, 600),
  rightArrowFrame: hookLocal(BEATS.hookRightArrow, 770),
  rightInterestLabelFrame: hookLocal(BEATS.hookRightInterestLabel, 850),
  redrawDropFrame: hookLocal(BEATS.hookRedrawDrops, 630),

  // Remaining hook beats, wired so the "+20 frames" zero rule parks them after
  // the last provided beat instead of firing at their legacy frames.
  regrowStart: hookLocal(BEATS.hookRedrawRegrows, TIMING.regrowStart),
  regrowEnd:
    hookLocal(BEATS.hookRedrawRegrows, TIMING.regrowStart) +
    (TIMING.regrowEnd - TIMING.regrowStart),
  bagLaunch: hookLocal(BEATS.hookMoneyBagLaunch, TIMING.bagLaunch),
  bagThud: hookLocal(BEATS.hookMoneyBagLand, TIMING.bagThud),
  mergeStart: hookLocal(BEATS.hookMergeToHome, TIMING.mergeStart),
  mergeEnd:
    hookLocal(BEATS.hookMergeToHome, TIMING.mergeStart) +
    (TIMING.mergeEnd - TIMING.mergeStart),
  offsetCollapseStart: hookLocal(
    BEATS.hookOffsetCollapse,
    TIMING.offsetCollapseStart,
  ),
  offsetCollapseEnd:
    hookLocal(BEATS.hookOffsetCollapse, TIMING.offsetCollapseStart) +
    (TIMING.offsetCollapseEnd - TIMING.offsetCollapseStart),
  textFadeOut: hookLocal(BEATS.hookOffsetCollapse, TIMING.textFadeOut),
  zoomBackStart: hookLocal(BEATS.hookBarSlide, TIMING.zoomBackStart),
  zoomBackEnd:
    hookLocal(BEATS.hookBarSlide, TIMING.zoomBackStart) +
    (TIMING.zoomBackEnd - TIMING.zoomBackStart),
  carDriveStart: hookLocal(BEATS.hookCarDrive, TIMING.carDriveStart),
  carDriveEnd:
    hookLocal(BEATS.hookCarDrive, TIMING.carDriveStart) +
    (TIMING.carDriveEnd - TIMING.carDriveStart),
  newHomeExitStart: hookLocal(BEATS.hookHouseExit, TIMING.newHomeExitStart),
  offsetAttention: depositLocal + 40,
  bagAttention: hookLocal(BEATS.hookMoneyBagLand, TIMING.bagThud) + 140,
  investmentBadge: hookLocal(BEATS.hookInvestmentBadge, TIMING.investmentBadge),
  forLease: hookLocal(BEATS.hookForLease, TIMING.forLease),
  amount600Start: hookLocal(BEATS.hookAmount600, TIMING.amount600Start),
  amount150Start: hookLocal(BEATS.hookAmount150, TIMING.amount150Start),
  amount450Start: hookLocal(BEATS.hookAmount450, TIMING.amount450Start),
  focusStart: hookLocal(BEATS.hookZoomLeft, TIMING.focusStart),
  focusEnd:
    hookLocal(BEATS.hookZoomLeft, TIMING.focusStart) +
    (TIMING.focusEnd - TIMING.focusStart),
  taxSlideStart: hookLocal(BEATS.hookZoomLeft, TIMING.focusStart),
  taxSlideEnd:
    hookLocal(BEATS.hookZoomLeft, TIMING.focusStart) +
    (TIMING.taxSlideEnd - TIMING.taxSlideStart),
  taxWriteStart: hookLocal(BEATS.hookTaxWrite, TIMING.taxWriteStart),
  taxWriteEnd:
    hookLocal(BEATS.hookTaxWrite, TIMING.taxWriteStart) +
    (TIMING.taxWriteEnd - TIMING.taxWriteStart),
  taxUnderlineStart: hookLocal(BEATS.hookTaxUnderline, TIMING.taxUnderlineStart),
  taxUnderlineEnd:
    hookLocal(BEATS.hookTaxUnderline, TIMING.taxUnderlineStart) +
    (TIMING.taxUnderlineEnd - TIMING.taxUnderlineStart),
  taxPrincipalStart: hookLocal(BEATS.hookTaxPrincipal, TIMING.taxPrincipalStart),
  taxPrincipalEnd:
    hookLocal(BEATS.hookTaxPrincipal, TIMING.taxPrincipalStart) +
    (TIMING.taxPrincipalEnd - TIMING.taxPrincipalStart),
  taxRateStart: hookLocal(BEATS.hookTaxRate, TIMING.taxRateStart),
  taxRateEnd:
    hookLocal(BEATS.hookTaxRate, TIMING.taxRateStart) +
    (TIMING.taxRateEnd - TIMING.taxRateStart),
  taxResultStart: hookLocal(BEATS.hookTaxResult, TIMING.taxResultStart),
  taxResultEnd:
    hookLocal(BEATS.hookTaxResult, TIMING.taxResultStart) +
    (TIMING.taxResultEnd - TIMING.taxResultStart),
  taxCircleStart: hookLocal(BEATS.hookTaxCircle, TIMING.taxCircleStart),
  taxCircleEnd:
    hookLocal(BEATS.hookTaxCircle, TIMING.taxCircleStart) +
    (TIMING.taxCircleEnd - TIMING.taxCircleStart),
  redrawFocusStart: hookLocal(BEATS.hookZoomRight, TIMING.redrawFocusStart),
  redrawFocusEnd:
    hookLocal(BEATS.hookZoomRight, TIMING.redrawFocusStart) +
    (TIMING.redrawFocusEnd - TIMING.redrawFocusStart),
  measureBracketStart: hookLocal(
    BEATS.hookMeasureBracket,
    TIMING.measureBracketStart,
  ),
  measureNoteStart: hookLocal(BEATS.hookPrivateNote, TIMING.measureNoteStart),
  redrawTaxWriteStart: hookLocal(
    BEATS.hookRedrawTaxWrite,
    TIMING.redrawTaxWriteStart,
  ),
  redrawTaxWriteEnd:
    hookLocal(BEATS.hookRedrawTaxWrite, TIMING.redrawTaxWriteStart) +
    (TIMING.redrawTaxWriteEnd - TIMING.redrawTaxWriteStart),
  redrawTaxUnderlineStart: hookLocal(
    BEATS.hookRedrawTaxUnderline,
    TIMING.redrawTaxUnderlineStart,
  ),
  redrawTaxUnderlineEnd:
    hookLocal(BEATS.hookRedrawTaxUnderline, TIMING.redrawTaxUnderlineStart) +
    (TIMING.redrawTaxUnderlineEnd - TIMING.redrawTaxUnderlineStart),
  redrawTaxPrincipalStart: hookLocal(
    BEATS.hookRedrawTaxPrincipal,
    TIMING.redrawTaxPrincipalStart,
  ),
  redrawTaxPrincipalEnd:
    hookLocal(BEATS.hookRedrawTaxPrincipal, TIMING.redrawTaxPrincipalStart) +
    (TIMING.redrawTaxPrincipalEnd - TIMING.redrawTaxPrincipalStart),
  redrawTaxRateStart: hookLocal(
    BEATS.hookRedrawTaxRate,
    TIMING.redrawTaxRateStart,
  ),
  redrawTaxRateEnd:
    hookLocal(BEATS.hookRedrawTaxRate, TIMING.redrawTaxRateStart) +
    (TIMING.redrawTaxRateEnd - TIMING.redrawTaxRateStart),
  redrawTaxResultStart: hookLocal(
    BEATS.hookRedrawTaxResult,
    TIMING.redrawTaxResultStart,
  ),
  redrawTaxResultEnd:
    hookLocal(BEATS.hookRedrawTaxResult, TIMING.redrawTaxResultStart) +
    (TIMING.redrawTaxResultEnd - TIMING.redrawTaxResultStart),
  bothZoomStart: hookLocal(BEATS.hookZoomBoth, TIMING.bothZoomStart),
  bothZoomEnd:
    hookLocal(BEATS.hookZoomBoth, TIMING.bothZoomStart) +
    (TIMING.bothZoomEnd - TIMING.bothZoomStart),
  circleRightStart: hookLocal(BEATS.hookCircleRight, TIMING.circleRightStart),
  circleRightEnd:
    hookLocal(BEATS.hookCircleRight, TIMING.circleRightStart) +
    (TIMING.circleRightEnd - TIMING.circleRightStart),
  bonusStart: hookLocal(BEATS.hookBonus, TIMING.bonusStart),
  taxHighlightStart: hookLocal(BEATS.hookTaxHighlight, 1_000_000),
  overlayIn: hookLocal(BEATS.hookOverlayIn, 1_000_000),
  overlayOut: hookLocal(BEATS.hookOverlayOut, 1_000_100),
  overlayHomeFrame: hookLocal(BEATS.hookOverlayHome, 1_000_200),
  overlayInvestmentFrame: hookLocal(BEATS.hookOverlayInvestment, 1_000_300),
  overlayArrowFrame: hookLocal(BEATS.hookOverlayArrow, 1_000_400),
};

export type HookTiming = {
  [K in keyof typeof DEFAULT_HOOK_TIMING]: number;
};

export const attentionRamp = (frame: number, start: number) => {
  const duration = 14;
  const t = frame - start;

  if (t <= 0) {
    return 0;
  }

  if (t >= duration) {
    return 1;
  }

  const p = t / duration;

  return 1 - Math.pow(1 - p, 3);
};
