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
  loanMax: 600000,
  offsetMax: 150000,
  offsetHeight: 110,
} as const;

export const formatUSD = (value: number) =>
  `$${Math.round(value).toLocaleString("en-US")}`;

export const NEW_HOME = {
  centerX: 2400,
  centerY: 540,
  houseSize: 240,
  revealFrame: 992,
  badgeFrame: 1032,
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
  mergeEnd: 1420,
  zoomBackStart: 1480,
  zoomBackEnd: 1536,
  arrowFadeStart: 1566,
  offsetCollapseStart: 1584,
  offsetCollapseEnd: 1624,
  propertyTextIn: 1636,
  propertyTextOut: 1696,
  amount600Start: 1626,
  amount150Start: 1655,
  amount450Start: 1684,
  amountDrawFrames: 20,
  forLease: 1764,
  focusStart: 1808,
  focusEnd: 1878,
  focusScale: 1.25,
  focusX: 470,
  focusY: 490,
  taxSlideStart: 1808,
  taxSlideEnd: 1878,
  taxSlideDistance: 360,
  taxWriteStart: 1908,
  taxWriteEnd: 1964,
  taxUnderlineStart: 1962,
  taxUnderlineEnd: 1990,
  taxPrincipalStart: 1996,
  taxPrincipalEnd: 2010,
  taxRateStart: 2040,
  taxRateEnd: 2056,
  taxResultStart: 2086,
  taxResultEnd: 2100,
  taxCircleStart: 2108,
  taxCircleEnd: 2142,
  redrawFocusStart: 2152,
  redrawFocusEnd: 2232,
  measureBracketStart: 2232,
  measureBracketDraw: 22,
  measureNoteStart: 2256,
  redrawTaxWriteStart: 2278,
  redrawTaxWriteEnd: 2334,
  redrawTaxUnderlineStart: 2332,
  redrawTaxUnderlineEnd: 2360,
  redrawTaxPrincipalStart: 2366,
  redrawTaxPrincipalEnd: 2380,
  redrawTaxRateStart: 2410,
  redrawTaxRateEnd: 2426,
  redrawTaxResultStart: 2456,
  redrawTaxResultEnd: 2470,
  redrawTaxCircleStart: 2478,
  redrawTaxCircleEnd: 2512,
  bothZoomStart: 2530,
  bothZoomEnd: 2590,
  overviewScale: 0.9,
  circleLeftStart: 2620,
  circleLeftEnd: 2656,
  circleRightStart: 2668,
  circleRightEnd: 2704,
  bonusStart: 2720,
  redrawFocusX: 1450,
  redrawFocusY: 490,
  newHomeOutStart: 2092,
  newHomeOutEnd: 2138,
} as const;

export const CASH_BAG_EXIT_FRAME = TIMING.bagLaunch - 1;
export const END_OF_TRAP_FRAME = TIMING.redrawTaxCircleEnd;
export const REWIND_DURATION_IN_FRAMES = 150;
export const REWIND_FADE_OUT_START = 135;
export const REWIND_TIMECODE_START_SECONDS = 2 * 60 * 60 + 30 * 60;
export const REWIND_TIMECODE_END_SECONDS = 1 * 60 * 60 + 45 * 60;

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
