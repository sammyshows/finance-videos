import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "./constants";
import { ForLeaseSign } from "./ForLeaseSign";
import { HouseGraphic } from "./HouseHeader";

type IconStep = {
  readonly startFrame: number;
  readonly node: React.ReactNode;
};

type Props = {
  readonly centerX: number;
  readonly centerY: number;
  readonly size: number;
  readonly badge: string;
  readonly startFrame: number;
  readonly badgeFrame: number;
  readonly badgeBackground: string;
  readonly badgeColor: string;
  readonly badgeShadow: string;
  readonly rotate?: number;
  readonly badgeScale?: number;
  readonly badgeOffsetY?: number;
  readonly forLeaseFrame?: number;
  readonly exitStartFrame?: number;
  readonly icons?: readonly IconStep[];
};

export const HouseBadge: React.FC<Props> = ({
  centerX,
  centerY,
  size,
  badge,
  startFrame,
  badgeFrame,
  badgeBackground,
  badgeColor,
  badgeShadow,
  rotate = -3,
  badgeScale = 1,
  badgeOffsetY = 0,
  forLeaseFrame,
  exitStartFrame,
  icons,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const height = (size * 104) / 120;

  const reveal = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 13, stiffness: 120, mass: 0.9 },
  });

  const badgeIn = spring({
    frame: frame - badgeFrame,
    fps,
    config: { damping: 9, stiffness: 210, mass: 0.6 },
  });

  const badgeOpacity = interpolate(
    frame,
    [badgeFrame, badgeFrame + 4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const houseOutOpacity =
    icons && icons.length > 1
      ? interpolate(
          frame,
          [icons[1].startFrame - 2, icons[1].startFrame + 4],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 1;

  const exitGrow =
    exitStartFrame === undefined
      ? 0
      : spring({
          frame: frame - exitStartFrame,
          fps,
          config: { damping: 10, stiffness: 220, mass: 0.5 },
        });

  const exitShrink =
    exitStartFrame === undefined
      ? 0
      : spring({
          frame: frame - (exitStartFrame + 10),
          fps,
          config: { damping: 16, stiffness: 120, mass: 0.9 },
        });

  const exitScale =
    exitStartFrame === undefined
      ? 1
      : Math.max(0, (1 + 0.18 * exitGrow) * (1 - exitShrink));

  return (
    <div
      style={{
        position: "absolute",
        left: centerX,
        top: centerY,
        width: 0,
        height: 0,
        scale: exitScale,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -size / 2,
          top: -height / 2,
          width: size,
          height,
          opacity: reveal,
          scale: reveal,
          translate: `0px ${(1 - reveal) * 26}px`,
          transformOrigin: "center bottom",
          filter: "drop-shadow(0 18px 30px rgba(15, 23, 42, 0.2))",
        }}
      >
        {icons && icons.length > 0 ? (
          icons.map((step, index) => {
            // Next icon by TIME, not array order, so disabled / out-of-order
            // icons (e.g. a parked beat) don't leave an earlier icon stuck on.
            const nextStart = icons.reduce(
              (min, other) =>
                other.startFrame > step.startFrame
                  ? Math.min(min, other.startFrame)
                  : min,
              Number.POSITIVE_INFINITY,
            );
            const isFirst = index === 0;
            const inP = isFirst
              ? 1
              : interpolate(
                  frame,
                  [step.startFrame, step.startFrame + 6],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
            const outP =
              nextStart === Number.POSITIVE_INFINITY
                ? 1
                : interpolate(frame, [nextStart - 2, nextStart + 4], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
            const pop = spring({
              frame: frame - step.startFrame,
              fps,
              config: { damping: 12, stiffness: 180, mass: 0.7 },
            });
            const iconScale = isFirst ? 1 : 0.6 + 0.4 * pop;

            return (
              <div
                key={index}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: inP * outP,
                  scale: iconScale,
                  transformOrigin: "center center",
                }}
              >
                {step.node}
              </div>
            );
          })
        ) : (
          <HouseGraphic size={size} />
        )}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: -height / 2 - 58 + badgeOffsetY,
          translate: `-50% ${(1 - badgeIn) * -90}px`,
          scale: (0.55 + 0.45 * badgeIn) * badgeScale,
          rotate: `${rotate}deg`,
          opacity: badgeOpacity,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: badgeBackground,
            color: badgeColor,
            border: "2px solid rgba(255, 255, 255, 0.7)",
            boxShadow: badgeShadow,
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
          }}
        >
          {badge}
        </div>
      </div>

      {forLeaseFrame !== undefined ? (
        <div
          style={{
            position: "absolute",
            left: size / 2 - 70,
            top: -18,
            scale: 1.1,
            opacity: houseOutOpacity,
            transformOrigin: "center bottom",
          }}
        >
          <ForLeaseSign side="left" startFrame={forLeaseFrame} />
        </div>
      ) : null}
    </div>
  );
};
