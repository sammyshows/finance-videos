import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TIMING } from "./constants";

type Props = {
  readonly children: React.ReactNode;
  readonly customFrame?: number;
};

export const CameraRig: React.FC<Props> = ({ children, customFrame }) => {
  const currentFrame = useCurrentFrame();
  const frame = customFrame ?? currentFrame;

  const baseScale = interpolate(
    frame,
    [
      TIMING.zoomOutStart,
      TIMING.zoomOutEnd,
      TIMING.zoomBackStart,
      TIMING.zoomBackEnd,
    ],
    [1, TIMING.zoomOutScale, TIMING.zoomOutScale, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const focusProgress = interpolate(
    frame,
    [
      TIMING.focusStart,
      TIMING.focusEnd,
      TIMING.bothZoomStart,
      TIMING.bothZoomEnd,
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
    [TIMING.redrawFocusStart, TIMING.redrawFocusEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const scale = baseScale + (TIMING.focusScale - 1) * focusProgress;

  const focusX =
    TIMING.focusX + (TIMING.redrawFocusX - TIMING.focusX) * rightFocusProgress;
  const focusY =
    TIMING.focusY + (TIMING.redrawFocusY - TIMING.focusY) * rightFocusProgress;

  const baseTranslateY = 540 * (1 - baseScale);
  const focusTranslateX = 960 - scale * focusX;
  const focusTranslateY = 540 - scale * focusY;

  const translateX = focusTranslateX * focusProgress;
  const translateY =
    baseTranslateY + (focusTranslateY - baseTranslateY) * focusProgress;

  const overviewProgress = interpolate(
    frame,
    [TIMING.bothZoomStart, TIMING.bothZoomEnd],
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
    [1, TIMING.overviewScale],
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
