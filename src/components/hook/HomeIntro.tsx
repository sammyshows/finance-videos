import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, LAYOUT, NEW_HOME } from "./constants";
import { useHookTiming } from "./HookTimingContext";
import { ForLeaseSign } from "./ForLeaseSign";
import { HouseGraphic } from "./HouseHeader";

const HOUSE_SIZE = NEW_HOME.houseSize;
const HOUSE_HEIGHT = (HOUSE_SIZE * 104) / 120;
const CENTER_X = LAYOUT.dividerX;
const CENTER_Y = 210;

type DropBadgeProps = {
  readonly centerX: number;
  readonly centerY: number;
  readonly startFrame: number;
  readonly label: string;
  readonly background: string;
  readonly color: string;
  readonly shadow: string;
  readonly rotate?: number;
  readonly dropFrom?: number;
};

const DropBadge: React.FC<DropBadgeProps> = ({
  centerX,
  centerY,
  startFrame,
  label,
  background,
  color,
  shadow,
  rotate = 0,
  dropFrom = 70,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 11, stiffness: 170, mass: 0.7 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: centerX,
        top: centerY,
        translate: "-50% -50%",
      }}
    >
      <div
        style={{
          translate: `0px ${(1 - drop) * -dropFrom}px`,
          opacity,
          scale: 0.7 + 0.3 * drop,
          rotate: `${rotate}deg`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: background,
            color,
            border: "2px solid rgba(255, 255, 255, 0.7)",
            boxShadow: shadow,
            fontFamily: FONT_FAMILY,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

type Props = {
  readonly forLeaseFrame?: number;
  readonly exitFrameOverride?: number;
  readonly exitStartFrame?: number;
};

export const HomeIntro: React.FC<Props> = ({
  forLeaseFrame,
  exitFrameOverride,
  exitStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();
  const exitStart = exitStartFrame ?? timing.newHomeExitStart;

  const reveal = spring({
    frame: frame - timing.homeRevealFrame,
    fps,
    config: { damping: 13, stiffness: 120, mass: 0.9 },
  });

  const exitFrame = exitFrameOverride ?? frame;

  const exitShrink = spring({
    frame: exitFrame - exitStart,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const exitScale = Math.max(0, 1 - exitShrink);

  const homeBadgeY = CENTER_Y - HOUSE_HEIGHT / 2 - 34;
  const offsetBadgeY = CENTER_Y - 5;
  const redrawBadgeY = CENTER_Y - 5;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: exitScale,
          transformOrigin: `${CENTER_X}px ${CENTER_Y}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: CENTER_X,
            top: CENTER_Y,
            width: 0,
            height: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -HOUSE_SIZE / 2,
              top: -HOUSE_HEIGHT / 2,
              width: HOUSE_SIZE,
              height: HOUSE_HEIGHT,
              opacity: reveal,
              scale: reveal,
              translate: `0px ${(1 - reveal) * 26}px`,
              transformOrigin: "center bottom",
              filter: "drop-shadow(0 18px 30px rgba(15, 23, 42, 0.2))",
            }}
          >
            <HouseGraphic size={HOUSE_SIZE} />
          </div>

          {forLeaseFrame !== undefined ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 20,
                scale: 1.1,
                transformOrigin: "center bottom",
              }}
            >
              <ForLeaseSign side="left" startFrame={forLeaseFrame} />
            </div>
          ) : null}
        </div>

        <DropBadge
          centerX={CENTER_X}
          centerY={homeBadgeY}
          startFrame={timing.homeBadgeFrame}
          label="HOME"
          background={COLORS.amber}
          color="#3B2205"
          shadow="0 12px 34px rgba(217, 119, 6, 0.35)"
          rotate={-4}
        />

        <DropBadge
          centerX={CENTER_X}
          centerY={homeBadgeY}
          startFrame={timing.investmentBadge}
          label="INVESTMENT"
          background={COLORS.emerald}
          color="#FFFFFF"
          shadow="0 16px 42px rgba(5, 150, 105, 0.45)"
          rotate={2}
          dropFrom={150}
        />
      </div>

      <DropBadge
        centerX={LAYOUT.leftHomeX}
        centerY={offsetBadgeY}
        startFrame={timing.offsetBadgeFrame}
        label="OFFSET"
        background={COLORS.emerald}
        color="#FFFFFF"
        shadow="0 10px 30px rgba(16, 185, 129, 0.35)"
        rotate={-6}
      />

      <DropBadge
        centerX={LAYOUT.rightLoanX}
        centerY={redrawBadgeY}
        startFrame={timing.redrawBadgeFrame}
        label="REDRAW"
        background={COLORS.blue}
        color="#FFFFFF"
        shadow="0 10px 30px rgba(59, 130, 246, 0.35)"
        rotate={6}
      />
    </>
  );
};
