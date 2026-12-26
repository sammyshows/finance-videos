import { createContext, useContext } from "react";
import { DEFAULT_HOOK_TIMING, type HookTiming } from "./constants";

export const HookTimingContext = createContext<HookTiming>(DEFAULT_HOOK_TIMING);

export const useHookTiming = (): HookTiming => useContext(HookTimingContext);
