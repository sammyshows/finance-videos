export const FONT_FAMILY =
  'Inter, "Inter var", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const COLORS = {
  background: "#121417",
  primary: "#F8FAFC",
  muted: "#94A3B8",
  blue: "#3B82F6",
  yellow: "#FACC15",
  emerald: "#10B981",
  amber: "#FBBF24",
  ghost: "rgba(148, 163, 184, 0.14)",
  ghostBorder: "rgba(148, 163, 184, 0.45)",
  track: "rgba(255, 255, 255, 0.035)",
  trackBorder: "rgba(255, 255, 255, 0.07)",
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
  revealFrame: 1150,
  badgeFrame: 1190,
} as const;

export const TIMING = {
  textFadeOut: 910,
  regrowStart: 930,
  regrowEnd: 990,
  bagLaunch: 985,
  bagThud: 1007,
  zoomOutStart: 1076,
  zoomOutEnd: 1132,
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
  forLease: 1712,
} as const;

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
