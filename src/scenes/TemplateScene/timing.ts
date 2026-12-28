import {
  DEFAULT_KIT_TIMING,
  type KitTiming,
} from "../../kit/finance/constants";
import { BEATS } from "../../timings";

// Scene-local frame for a master beat (see src/timings.ts).
const local = (beat: number) => beat - BEATS.opening;

// Data-driven timing: start from the kit's canonical demo timing, then override
// only the anchors this scene needs. Re-timing a BEAT moves the animation.
export const TEMPLATE_TIMING: KitTiming = {
  ...DEFAULT_KIT_TIMING,
  homeRevealFrame: local(BEATS.title),
  homeBadgeFrame: local(BEATS.subtitle),
  barsRiseFrame: local(BEATS.scene2Start),
};
