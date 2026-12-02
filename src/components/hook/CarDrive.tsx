import { Easing } from "remotion";
import { LAYOUT } from "./constants";

const CAR_WIDTH = 70;
const CAR_HEIGHT = 120;
const TOP_Y = 200;
const BOTTOM_Y = 960;

const TopDownCar: React.FC = () => (
  <svg width={CAR_WIDTH} height={CAR_HEIGHT} viewBox="0 0 70 120" fill="none">
    <rect x="1" y="22" width="11" height="20" rx="4" fill="#1F2937" />
    <rect x="58" y="22" width="11" height="20" rx="4" fill="#1F2937" />
    <rect x="1" y="82" width="11" height="20" rx="4" fill="#1F2937" />
    <rect x="58" y="82" width="11" height="20" rx="4" fill="#1F2937" />
    <rect
      x="11"
      y="4"
      width="48"
      height="112"
      rx="16"
      fill="#EF4444"
      stroke="#B91C1C"
      strokeWidth="2"
    />
    <rect x="20" y="14" width="30" height="16" rx="6" fill="#BFDBFE" />
    <rect x="22" y="34" width="26" height="46" rx="10" fill="#F87171" />
    <path d="M20 84 H50 L46 98 H24 Z" fill="#BFDBFE" />
    <rect x="16" y="108" width="10" height="6" rx="3" fill="#FDE68A" />
    <rect x="44" y="108" width="10" height="6" rx="3" fill="#FDE68A" />
    <rect x="16" y="6" width="10" height="5" rx="2.5" fill="#7F1D1D" />
    <rect x="44" y="6" width="10" height="5" rx="2.5" fill="#7F1D1D" />
    <rect x="4" y="60" width="8" height="6" rx="3" fill="#EF4444" />
    <rect x="58" y="60" width="8" height="6" rx="3" fill="#EF4444" />
  </svg>
);

type Props = {
  readonly frame: number;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly reverse?: boolean;
};

export const CarDrive: React.FC<Props> = ({
  frame,
  startFrame,
  endFrame,
  reverse = false,
}) => {
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const p = Math.min(
    1,
    Math.max(0, (frame - startFrame) / (endFrame - startFrame)),
  );
  const eased = Easing.inOut(Easing.cubic)(p);
  const fromY = reverse ? BOTTOM_Y : TOP_Y;
  const toY = reverse ? TOP_Y : BOTTOM_Y;
  const y = fromY + (toY - fromY) * eased;
  const bob = Math.sin(p * Math.PI * 7) * 5;
  const sway = Math.sin(p * Math.PI * 3.5) * 6;
  const rotate = Math.sin(p * Math.PI * 7) * 3;
  const scale = 1 + 0.04 * Math.sin(p * Math.PI * 7);

  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.dividerX + sway,
        top: y + bob,
        width: CAR_WIDTH,
        height: CAR_HEIGHT,
        translate: "-50% -50%",
        rotate: `${rotate}deg`,
        scale,
        filter: "drop-shadow(0 10px 14px rgba(15, 23, 42, 0.25))",
      }}
    >
      <TopDownCar />
    </div>
  );
};
