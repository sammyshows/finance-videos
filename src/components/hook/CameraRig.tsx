import { Easing, interpolate, useCurrentFrame } from "remotion";
import { useHookTiming } from "./HookTimingContext";

type Props = {
  readonly children: React.ReactNode;
  readonly customFrame?: number;
};

export const CameraRig: React.FC<Props> = ({ children, customFrame }) => {
  const currentFrame = useCurrentFrame();
  const frame = customFrame ?? currentFrame;
  const timing = useHookTiming();

  const baseScale = 1;

  const focusProgress = interpolate(
    frame,
    [
      timing.focusStart,
      timing.focusEnd,
      timing.bothZoomStart,
      timing.bothZoomEnd,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const rightFocusProgress = interpolate(
    frame,
    [timing.redrawFocusStart, timing.redrawFocusEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const scale = baseScale + (timing.focusScale - 1) * focusProgress;

  const focusX =
    timing.focusX + (timing.redrawFocusX - timing.focusX) * rightFocusProgress;
  const focusY =
    timing.focusY + (timing.redrawFocusY - timing.focusY) * rightFocusProgress;

  const baseTranslateY = 540 * (1 - baseScale);
  const focusTranslateX = 960 - scale * focusX;
  const focusTranslateY = 540 - scale * focusY;

  const translateX = focusTranslateX * focusProgress;
  const translateY =
    baseTranslateY + (focusTranslateY - baseTranslateY) * focusProgress;

  const overviewProgress = interpolate(
    frame,
    [timing.bothZoomStart, timing.bothZoomEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const pullback = interpolate(
    overviewProgress,
    [0, 1],
    [1, timing.overviewScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const finalScale = scale * pullback;
  const finalTranslateX = translateX * pullback + 960 * (1 - pullback);
  const finalTranslateY = translateY * pullback + 540 * (1 - pullback);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "0px 0px",
        transform: `translate(${finalTranslateX}px, ${finalTranslateY}px) scale(${finalScale})`,
      }}
    >
      {children}
    </div>
  );
};
