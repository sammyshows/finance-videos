import { createContext, useContext } from "react";
import { DEFAULT_KIT_TIMING, type KitTiming } from "./constants";

export const KitTimingContext = createContext<KitTiming>(DEFAULT_KIT_TIMING);

export const useKitTiming = (): KitTiming => useContext(KitTimingContext);
