import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  COLORS,
  FONT_FAMILY,
  LAYOUT,
  NEW_HOME,
  TIMING,
  attentionRamp,
} from "./constants";

const LOAN_TOP = LAYOUT.baselineY - LAYOUT.barMaxHeight;

const BAG_SIZE = 200;
const BAR_LEFT = LAYOUT.rightLoanX - LAYOUT.barWidth / 2;
const START_X = LAYOUT.rightLoanX;
const START_Y = LOAN_TOP + 150;
const END_X = BAR_LEFT - BAG_SIZE / 2 + 25;
const END_Y = LAYOUT.baselineY - BAG_SIZE / 2 + 10;

const FLIGHT_DURATION = TIMING.bagThud - TIMING.bagLaunch;
const JUMP_HEIGHT = 240;

const MoneyBag: React.FC = () => (
  <svg width={BAG_SIZE} height={BAG_SIZE} viewBox="0 0 24 24" fill="none">
    <path
      fill="#ffdda1"
      d="M14.9 10.194a.5.5 0 0 0-.298-.1H9.41a.5.5 0 0 0-.298.1c-2.15 1.642-4.556 4.82-4.556 7.346C4.555 21.105 6.54 23 12 23s7.446-1.895 7.446-5.46c0-2.526-2.396-5.704-4.546-7.346"
    />
    <path
      fill="#ffbc44"
      d="M12 18.451c-4.014 0-6.155-1.025-7-2.985a5.7 5.7 0 0 0-.445 2.071c0 3.565 1.985 5.46 7.445 5.46s7.446-1.895 7.446-5.46a5.7 5.7 0 0 0-.444-2.074c-.847 1.96-2.985 2.988-7.002 2.988"
    />
    <path
      stroke="#191919"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.526 8.106h6.95"
    />
    <path
      fill="#ffbc44"
      stroke="#191919"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.713 2.444a.497.497 0 0 0-.633-.695l-2.084.894l-.531-1.33a.496.496 0 0 0-.923 0l-.534 1.333l-2.084-.894a.496.496 0 0 0-.633.695c.58 1.004.988 2.1 1.204 3.239a.496.496 0 0 0 .497.435h4.035a.496.496 0 0 0 .497-.435a10.3 10.3 0 0 1 1.19-3.242z"
    />
    <text
      x="12"
      y="18.1"
      textAnchor="middle"
      fontFamily={FONT_FAMILY}
      fontSize="3.6"
      fontWeight="800"
      letterSpacing="-0.15"
      fill="#191919"
    >
      $150k
    </text>
    <path
      stroke="#191919"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.9 10.194a.5.5 0 0 0-.298-.1H9.41a.5.5 0 0 0-.298.1c-2.15 1.642-4.556 4.82-4.556 7.346C4.555 21.105 6.54 23 12 23s7.446-1.895 7.446-5.46c0-2.526-2.396-5.704-4.546-7.346"
    />
  </svg>
);

type MoneyBagDropProps = {
  readonly attention?: boolean;
};

export const MoneyBagDrop: React.FC<MoneyBagDropProps> = ({
  attention: attentionEnabled = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < TIMING.bagLaunch) {
    return null;
  }

  const p = Math.min(
    1,
    Math.max(0, (frame - TIMING.bagLaunch) / FLIGHT_DURATION),
  );

  const arc = Easing.in(Easing.quad)(p);

  const x = START_X + (END_X - START_X) * Easing.inOut(Easing.quad)(p);
  const y =
    START_Y + (END_Y - START_Y) * arc - JUMP_HEIGHT * Math.sin(Math.PI * arc);

  const launchPop = spring({
    frame: frame - TIMING.bagLaunch,
    fps,
    config: { damping: 11, stiffness: 200, mass: 0.7 },
  });

  const sinceThud = frame - TIMING.bagThud;

  const squash = interpolate(sinceThud, [0, 4, 12], [0, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const popScale = 0.7 + 0.3 * launchPop;

  const attention = attentionEnabled
    ? attentionRamp(frame, TIMING.bagAttention)
    : 0;
  const attentionScale = 1 + 0.16 * attention;

  const mergeP = interpolate(
    frame,
    [TIMING.mergeStart, TIMING.mergeEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const isMerging = frame >= TIMING.mergeStart;
  const targetX = NEW_HOME.centerX;
  const targetY = NEW_HOME.centerY + 10;

  const anticipation = Math.min(mergeP / 0.2, 1);
  const launchP = Math.min(Math.max((mergeP - 0.2) / 0.8, 0), 1);

  const dip = 16 * Math.sin(Math.PI * anticipation);
  const travelP = Easing.inOut(Easing.cubic)(launchP);
  const mergeX = END_X + (targetX - END_X) * travelP;
  const mergeY =
    END_Y +
    (targetY - END_Y) * travelP +
    dip -
    200 * Math.sin(Math.PI * launchP);

  const finalX = isMerging ? mergeX : x;
  const finalY = isMerging ? mergeY : y;

  const hopSquashIn = interpolate(mergeP, [0, 0.1, 0.2], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const hopStretch = interpolate(
    mergeP,
    [0.2, 0.34, 0.72, 0.84],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );
  const hopSquashLand = interpolate(mergeP, [0.84, 0.92, 1], [0, 1, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const hopSquash = Math.max(hopSquashIn, hopSquashLand);
  const hopScaleX = 1 + 0.22 * hopSquash - 0.1 * hopStretch;
  const hopScaleY = 1 - 0.28 * hopSquash + 0.14 * hopStretch;

  const mergeScale = interpolate(mergeP, [0, 0.82, 1], [1, 1, 0.3]);
  const mergeOpacity = interpolate(mergeP, [0, 0.88, 1], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scaleX =
    popScale *
    (1 + 0.3 * squash) *
    attentionScale *
    mergeScale *
    hopScaleX;
  const scaleY =
    popScale *
    (1 - 0.3 * squash) *
    attentionScale *
    mergeScale *
    hopScaleY;

  const rebound =
    sinceThud > 0
      ? Math.sin((Math.min(sinceThud, 7) / 7) * Math.PI) *
        1.4 *
        Math.exp(-sinceThud / 7)
      : 0;

  const ringProgress = interpolate(sinceThud, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {sinceThud >= 0 ? (
        <div
          style={{
            position: "absolute",
            left: END_X - 60,
            top: LAYOUT.baselineY - 24,
            width: 120,
            height: 48,
            borderRadius: "50%",
            border: `3px solid ${COLORS.amber}`,
            opacity: (1 - ringProgress) * 0.7,
            scale: `${0.4 + ringProgress * 1.6} ${0.4 + ringProgress * 1.2}`,
            transformOrigin: "center center",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: finalX - BAG_SIZE / 2,
          top: finalY - BAG_SIZE / 2 - rebound,
          width: BAG_SIZE,
          height: BAG_SIZE,
          scale: `${scaleX} ${scaleY}`,
          opacity: mergeOpacity,
          transformOrigin: "center bottom",
          filter: `drop-shadow(0 14px 20px rgba(15, 23, 42, 0.2)) drop-shadow(0 0 ${24 * attention}px rgba(217, 119, 6, ${0.5 * attention}))`,
        }}
      >
        <MoneyBag />
      </div>
    </div>
  );
};
