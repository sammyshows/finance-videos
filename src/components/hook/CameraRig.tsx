import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TIMING } from "./constants";

export const CameraRig: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(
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

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "0px 540px",
        transform: `scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
};
