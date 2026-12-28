import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CHEQUE_HEIGHT,
  CHEQUE_WIDTH,
  Cheque,
} from "./ChequePayoff";
import { COLORS } from "./constants";
import { HouseBadge } from "./HouseBadge";
import { SoldSign } from "./SoldSign";

const HOUSE_X = 1230;
const HOUSE_Y = 690;
const HOUSE_SIZE = 210;
const BADGE_SCALE = 0.7;
const WALLET_X = 900;
const WALLET_Y = 540;
const WALLET_SIZE = 108;
const CHEQUE_SIZE = 0.7;

type Point = { readonly x: number; readonly y: number };

const CHEQUE_A: Point = { x: 1120, y: 410 };
const CHEQUE_B: Point = { x: 1230, y: 355 };
const CHEQUE_C: Point = { x: 1340, y: 410 };

type FlyingChequeProps = {
  readonly inFrame: number;
  readonly flyFrame: number;
  readonly hitFrame: number;
  readonly from: Point;
  readonly to: Point;
  readonly rotate?: number;
};

const FlyingCheque: React.FC<FlyingChequeProps> = ({
  inFrame,
  flyFrame,
  hitFrame,
  from,
  to,
  rotate = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popIn = spring({
    frame: frame - inFrame,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  const inOpacity = interpolate(frame, [inFrame, inFrame + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flyP = interpolate(frame, [flyFrame, hitFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const impact = interpolate(frame, [hitFrame, hitFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const x = from.x + (to.x - from.x) * flyP;
  const y = from.y + (to.y - from.y) * flyP - 70 * Math.sin(Math.PI * flyP);
  const scale = (0.55 + 0.45 * popIn) * (1 - 0.6 * impact) * CHEQUE_SIZE;
  const opacity = inOpacity * (1 - impact);

  return (
    <div
      style={{
        position: "absolute",
        left: x - CHEQUE_WIDTH / 2,
        top: y - CHEQUE_HEIGHT / 2,
        opacity,
        scale,
        rotate: `${rotate + flyP * 16}deg`,
        transformOrigin: "center center",
        filter: "drop-shadow(0 12px 22px rgba(15, 23, 42, 0.22))",
      }}
    >
      <Cheque />
    </div>
  );
};

type Props = {
  readonly houseFrame: number;
  readonly signFrame: number;
  readonly chequesFrame: number;
  readonly walletFrame: number;
  readonly payoffFrame: number;
  readonly walletHit1Frame: number;
  readonly walletHit2Frame: number;
  readonly loanHitFrame: number;
  readonly exitFrame: number;
  readonly loanTarget: Point;
};

export const SoldInvestmentSequence: React.FC<Props> = ({
  houseFrame,
  signFrame,
  chequesFrame,
  walletFrame,
  payoffFrame,
  walletHit1Frame,
  walletHit2Frame,
  loanHitFrame,
  exitFrame,
  loanTarget,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitGrow = spring({
    frame: frame - exitFrame,
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.5 },
  });

  const exitShrink = spring({
    frame: frame - (exitFrame + 10),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const exitScale = Math.max(0, (1 + 0.18 * exitGrow) * (1 - exitShrink));

  const exitOpacity = interpolate(
    frame,
    [exitFrame + 4, exitFrame + 16],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const walletPop = spring({
    frame: frame - walletFrame,
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.7 },
  });

  const walletOpacity = interpolate(
    frame,
    [walletFrame, walletFrame + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const walletPulse = (hit: number) => {
    const up = spring({
      frame: frame - hit,
      fps,
      config: { damping: 7, stiffness: 220, mass: 0.6 },
    });
    const down = spring({
      frame: frame - (hit + 16),
      fps,
      config: { damping: 12, stiffness: 180, mass: 0.7 },
    });
    return 0.22 * up * (1 - down);
  };

  const walletScale =
    (0.7 + 0.3 * walletPop) *
    (1 + walletPulse(walletHit1Frame) + walletPulse(walletHit2Frame));

  const walletTarget: Point = { x: WALLET_X, y: WALLET_Y };

  return (
    <AbsoluteFill>
      <HouseBadge
        centerX={HOUSE_X}
        centerY={HOUSE_Y}
        size={HOUSE_SIZE}
        badge="INVESTMENT"
        startFrame={houseFrame}
        badgeFrame={houseFrame + 10}
        badgeScale={BADGE_SCALE}
        badgeOffsetY={14}
        exitStartFrame={exitFrame}
        badgeBackground={COLORS.emerald}
        badgeColor="#FFFFFF"
        badgeShadow="0 12px 34px rgba(5, 150, 105, 0.4)"
        rotate={3}
      />

      <div
        style={{
          position: "absolute",
          left: HOUSE_X + 75,
          top: HOUSE_Y + 35,
          width: 0,
          height: 0,
          opacity: exitOpacity,
          scale: exitScale,
          transformOrigin: "center center",
        }}
      >
        <SoldSign startFrame={signFrame} width={88} />
      </div>

      <div
        style={{
          position: "absolute",
          left: WALLET_X,
          top: WALLET_Y,
          translate: "-50% -50%",
          opacity: walletOpacity * exitOpacity,
          scale: walletScale * exitScale,
          transformOrigin: "center center",
          filter: "drop-shadow(0 14px 22px rgba(15, 23, 42, 0.25))",
        }}
      >
        <Img
          src={staticFile("icons/wallet-open.svg")}
          width={WALLET_SIZE}
          height={WALLET_SIZE}
        />
      </div>

      <FlyingCheque
        inFrame={chequesFrame}
        flyFrame={payoffFrame}
        hitFrame={walletHit1Frame}
        from={CHEQUE_A}
        to={walletTarget}
        rotate={-6}
      />
      <FlyingCheque
        inFrame={chequesFrame + 3}
        flyFrame={payoffFrame}
        hitFrame={walletHit2Frame}
        from={CHEQUE_B}
        to={walletTarget}
        rotate={4}
      />
      <FlyingCheque
        inFrame={chequesFrame + 6}
        flyFrame={payoffFrame}
        hitFrame={loanHitFrame}
        from={CHEQUE_C}
        to={loanTarget}
        rotate={8}
      />
    </AbsoluteFill>
  );
};
