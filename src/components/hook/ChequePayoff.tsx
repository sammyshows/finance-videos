import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LAYOUT } from "./constants";

export const CHEQUE_WIDTH = 160;
export const CHEQUE_HEIGHT = 96;

export const Cheque: React.FC = () => (
  <svg
    width={CHEQUE_WIDTH}
    height={CHEQUE_HEIGHT}
    viewBox="0 0 160 96"
    fill="none"
  >
    <rect
      x="1.5"
      y="1.5"
      width="157"
      height="93"
      rx="9"
      fill="#FFFFFF"
      stroke="#CBD5E1"
      strokeWidth="3"
    />
    <rect x="11" y="9" width="138" height="11" rx="4" fill="#ECFDF5" />
    <path
      d="M14 34 H92"
      stroke="#94A3B8"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M14 46 H70"
      stroke="#CBD5E1"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <rect
      x="104"
      y="27"
      width="46"
      height="22"
      rx="5"
      fill="#F0F9FF"
      stroke="#BAE6FD"
      strokeWidth="2"
    />
    <circle cx="127" cy="38" r="6" fill="#10B981" />
    <path
      d="M124 38 l2 2 l4 -4"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 61 H120"
      stroke="#E2E8F0"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M14 73 H96"
      stroke="#E2E8F0"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M98 83 C 104 73, 112 87, 120 77 C 126 70, 134 85, 144 75"
      stroke="#2563EB"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export type ChequeSpec = {
  readonly inFrame: number;
  readonly flyFrame: number;
  readonly from: { readonly x: number; readonly y: number };
  readonly to: { readonly x: number; readonly y: number };
  readonly rotate?: number;
  readonly scale?: number;
};

type Props = {
  readonly cheques: readonly ChequeSpec[];
  readonly flyDuration: number;
  readonly clipX?: number;
};

export const ChequePayoff: React.FC<Props> = ({
  cheques,
  flyDuration,
  clipX,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        clipPath:
          clipX === undefined
            ? undefined
            : `inset(0 ${LAYOUT.width - clipX}px 0 0)`,
      }}
    >
      {cheques.map((cheque, index) => {
        const popIn = spring({
          frame: frame - cheque.inFrame,
          fps,
          config: { damping: 12, stiffness: 180, mass: 0.7 },
        });

        const inOpacity = interpolate(
          frame,
          [cheque.inFrame, cheque.inFrame + 4],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        const flyP = interpolate(
          frame,
          [cheque.flyFrame, cheque.flyFrame + flyDuration],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          },
        );

        const hitFrame = cheque.flyFrame + flyDuration;
        const impact = interpolate(frame, [hitFrame, hitFrame + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        });

        const x = cheque.from.x + (cheque.to.x - cheque.from.x) * flyP;
        const y =
          cheque.from.y +
          (cheque.to.y - cheque.from.y) * flyP -
          70 * Math.sin(Math.PI * flyP);

        const scale =
          (0.55 + 0.45 * popIn) *
          (1 - 0.6 * impact) *
          (cheque.scale ?? 1);
        const opacity = inOpacity * (1 - impact);
        const rotate = (cheque.rotate ?? 0) + flyP * 18;

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: x - CHEQUE_WIDTH / 2,
              top: y - CHEQUE_HEIGHT / 2,
              opacity,
              scale,
              rotate: `${rotate}deg`,
              transformOrigin: "center center",
              filter: "drop-shadow(0 12px 22px rgba(15, 23, 42, 0.22))",
            }}
          >
            <Cheque />
          </div>
        );
      })}
    </div>
  );
};
