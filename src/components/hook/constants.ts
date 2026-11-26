export const FONT_FAMILY =
  'Inter, "Inter var", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const COLORS = {
  background: "#121417",
  primary: "#F8FAFC",
  muted: "#94A3B8",
  blue: "#3B82F6",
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
  houseY: 190,
  loanMax: 600000,
  offsetMax: 150000,
  offsetHeight: 110,
} as const;

export const formatUSD = (value: number) =>
  `$${Math.round(value).toLocaleString("en-US")}`;
