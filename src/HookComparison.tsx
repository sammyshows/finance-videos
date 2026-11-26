import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY } from "./components/hook/constants";
import { HandDrawnArrow } from "./components/hook/HandDrawnArrow";
import { HouseHeader } from "./components/hook/HouseHeader";
import { OffsetLoanVisual } from "./components/hook/OffsetLoanVisual";
import { RedrawLoanVisual } from "./components/hook/RedrawLoanVisual";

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

      <HouseHeader side="left" centerX={480} startFrame={0} badgeFrame={35} />
      <HouseHeader side="right" centerX={1440} startFrame={6} badgeFrame={50} />

      <OffsetLoanVisual />
      <RedrawLoanVisual />

      <HandDrawnArrow side="left" startFrame={260} textFrame={300} />
      <HandDrawnArrow side="right" startFrame={385} textFrame={425} />
    </AbsoluteFill>
  );
};
