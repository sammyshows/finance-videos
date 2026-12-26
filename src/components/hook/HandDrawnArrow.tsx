import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, LAYOUT } from "./constants";
import { useHookTiming } from "./HookTimingContext";

type Props = {
  readonly side: "left" | "right";
  readonly startFrame: number;
  readonly textFrame: number;
  readonly fadeOutFrame?: number;
  readonly slideWithLoan?: boolean;
};

const ARROW_PATHS = {
  left: {
    shaft:
      "M 150 640 C 210 668 252 648 254 606 C 256 572 240 546 278 532",
    headA: "M 278 532 L 256 529",
    headB: "M 278 532 L 263 549",
  },
  right: {
    shaft:
      "M 1738 652 C 1692 650 1660 614 1640 584 C 1628 566 1600 548 1538 532",
    headA: "M 1538 532 L 1559 527",
    headB: "M 1538 532 L 1554 547",
  },
} as const;

export const HandDrawnArrow: React.FC<Props> = ({
  side,
  startFrame,
  textFrame,
  fadeOutFrame,
  slideWithLoan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = useHookTiming();

  const loanShiftX = slideWithLoan
    ? interpolate(
        frame,
        [timing.zoomBackStart, timing.zoomBackEnd],
        [0, LAYOUT.leftHomeX - LAYOUT.leftLoanX],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        },
      )
    : 0;

  const shaftProgress = interpolate(
    frame,
    [startFrame, startFrame + 32],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.45, 0, 0.55, 1),
    },
  );

  const headProgress = interpolate(
    frame,
    [startFrame + 32, startFrame + 40],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const textPop = spring({
    frame: frame - textFrame,
    fps,
    config: { damping: 10, stiffness: 190, mass: 0.7 },
  });

  const outOpacity =
    fadeOutFrame === undefined
      ? 1
      : interpolate(frame, [fadeOutFrame, fadeOutFrame + 18], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        });

  const isLeft = side === "left";

  return (
    <>
      <svg
        width={LAYOUT.width}
        height={LAYOUT.height}
        viewBox={`0 0 ${LAYOUT.width} ${LAYOUT.height}`}
        style={{
          position: "absolute",
          inset: 0,
          overflow: "visible",
          opacity: outOpacity,
          translate: `${loanShiftX}px 0px`,
        }}
      >
        {shaftProgress > 0 ? (
          <>
            <path
              d={ARROW_PATHS[side].shaft}
              fill="none"
              stroke={COLORS.amber}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - shaftProgress}
            />
            <g transform="translate(1.4 1.6)">
              <path
                d={ARROW_PATHS[side].shaft}
                fill="none"
                stroke={COLORS.amber}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.4}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - shaftProgress}
              />
            </g>
          </>
        ) : null}
        {headProgress > 0 ? (
          <>
            <path
              d={ARROW_PATHS[side].headA}
              fill="none"
              stroke={COLORS.amber}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - headProgress}
            />
            <path
              d={ARROW_PATHS[side].headB}
              fill="none"
              stroke={COLORS.amber}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - headProgress}
            />
            <g transform="translate(1.4 1.6)">
              <path
                d={ARROW_PATHS[side].headA}
                fill="none"
                stroke={COLORS.amber}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.4}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - headProgress}
              />
              <path
                d={ARROW_PATHS[side].headB}
                fill="none"
                stroke={COLORS.amber}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.4}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - headProgress}
              />
            </g>
          </>
        ) : null}
      </svg>

      <div
        style={{
          position: "absolute",
          top: 664,
          width: 260,
          left: isLeft ? 40 : undefined,
          right: isLeft ? undefined : 96,
          textAlign: isLeft ? "left" : "right",
          opacity:
            interpolate(frame, [textFrame, textFrame + 6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }) * outOpacity,
          scale: 0.75 + 0.25 * textPop,
          translate: `${loanShiftX}px ${(1 - textPop) * 8}px`,
          transformOrigin: isLeft ? "left center" : "right center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 2.5,
            color: COLORS.amber,
            opacity: 0.85,
          }}
        >
          INTEREST CHARGED ON
        </div>
        <div
          style={{
            marginTop: 2,
            fontFamily: FONT_FAMILY,
            fontSize: 46,
            fontWeight: 800,
            letterSpacing: -1,
            color: COLORS.amber,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          $600k
        </div>
      </div>
    </>
  );
};
