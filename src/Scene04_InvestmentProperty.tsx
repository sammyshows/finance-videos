import { AbsoluteFill } from "remotion";
import { HookComparison } from "./HookComparison";
import {
  CASH_BAG_LANDED_FRAME,
  END_OF_HOOK_COMPARISON_FRAME,
} from "./components/hook/constants";

export const INVESTMENT_PROPERTY_DURATION = 60;

export const Scene04_InvestmentProperty: React.FC = () => {
  return (
    <AbsoluteFill>
      <HookComparison
        customFrame={CASH_BAG_LANDED_FRAME}
        cameraFrame={END_OF_HOOK_COMPARISON_FRAME}
      />
    </AbsoluteFill>
  );
};
