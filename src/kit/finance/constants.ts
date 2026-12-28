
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

// Canonical demo timing for the finance kit. Scenes that need their own pacing
// copy this into a local `<Scene>_TIMING` (derived from BEATS) and provide it
// through `<KitTimingContext.Provider>`, leaving this default untouched.
export const DEFAULT_KIT_TIMING = {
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

export type KitTiming = {
  [K in keyof typeof DEFAULT_KIT_TIMING]: number;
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
