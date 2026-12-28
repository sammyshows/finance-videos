// ═══════════════════════════════════════════════════════════════════════════
// TIMINGS SPEC — how timing is defined and applied across the whole video.
// ═══════════════════════════════════════════════════════════════════════════
//
// WHAT THIS IS
//   The single source of truth for WHEN things happen, keyed to the voiceover
//   (public/audio/voiceover.wav, ~6:22). It is part spec / part data: a few files
//   import it literally, the rest treat it as a read-me you re-time by hand.
//
// UNITS / CLOCK
//   - Values are ABSOLUTE frames from the master timeline start, written as
//     seconds via s(sec) = Math.round(sec * FPS). FPS = 30.
//   - BEATS.<name> is an absolute frame. e.g. s(25) === 750 === 25.0s.
//   - Components animate on SCENE-LOCAL frames. Convert with:
//       localFrame = BEATS.<beat> - BEATS.<sceneStart>
//     e.g. offset badge: 750 - BEATS.hookStart(570) = 180.
//
// WHO CONSUMES IT (three tiers)
//   1. LITERAL / AUTO — imported and used directly:
//        - ColdOpenIntro.tsx → every opening beat (words, pills, agenda, fade).
//        - MasterVideo.tsx   → scene starts (BEATS.opening, BEATS.hookStart) +
//                              composition length (AUDIO_DURATION_SEC / FPS / buffer).
//   2. DECOUPLED / DATA-DRIVEN — the Hook Comparison reads HOOK_TIMING in
//      components/hook/constants.ts, whose "anchor" fields are derived from BEATS
//      (via hookLocal). Edit the BEAT and the animation follows. Scene 4 + Rewind
//      read DEFAULT_HOOK_TIMING (the untouched original) so they never move.
//   3. MANUAL — Scene 4 and the Closing scene still use hardcoded local frames;
//      re-time them by hand using the work-back formula below.
//
// HOW TO ALIGN AN ELEMENT (work backwards)
//   1. sceneStartFrame = the BEAT that opens its scene (e.g. BEATS.hookStart).
//   2. localFrame = BEATS.<beat> - sceneStartFrame.
//   3. Set the component's frame anchor to localFrame (i.e. add a delay of
//      localFrame - currentFrame). Keep the animation's natural duration; if two
//      beats are closer than that duration, COMPRESS the duration to fit.
//   Re-time a scene's chain together (home -> badges -> bars -> fill -> deposit ->
//   arrows) so relative order is preserved.
//
// THE "+20s" ZERO QUIRK (important)
//   Raw values live in RAW_BEATS. After definition, any beat still at 0 that is
//   NOT one of the FIRST 5 keys is auto-placed at:
//       PARK_BASE = MAX_PROVIDED + 20 SECONDS   (+ s(20) frames = +600 frames)
//   with a small +20-frame stagger per unfilled beat.
//   Why: an unfilled 0 would otherwise mean "frame 0" and fire everything at the
//   very start, breaking order. Parking them ~20s AFTER the last known beat keeps
//   them clearly separated from the filled content while you finish. The tiny
//   stagger keeps Remotion's interpolate ranges strictly increasing (putting them
//   all on one frame crashes interpolate and piles events together). So a 0 here
//   does NOT mean 0s — it means "not set yet; sit ~20s after the last beat".
//     - To place an event, just fill its real s(sec); the quirk no longer applies.
//     - The first 5 keys (opening, openingOffset, openingVs, openingRedraw,
//       openingBothProvide) are exempt so the video can legitimately start at 0.
//     - The buffer is 20 SECONDS (600 frames), then +20 frames per unfilled beat.
//
// STATUS (keep this current)
//   - Cold Open: fully wired to BEATS.
//   - Hook Comparison: scene start + early chain wired via HOOK_TIMING from BEATS
//     (home reveal/badges, bars, fill, align, offset appear/deposit, the $200k/$800k
//     pulses, left arrow + interest label). Later hook beats + Scene 4 + Closing are
//     still hardcoded and get wired as their beats are filled.

export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);
export const AUDIO_DURATION_SEC = 382;
export const END_SCREEN_BUFFER_FRAMES = s(10);

const RAW_BEATS = {
  // ───────────────────────── Scene 1 — Cold Open ─────────────────────────
  opening: 0, // city timelapse fades in; "OFFSET vs REDRAW" title
  openingOffset: s(0), // "OFFSET" word springs in
  openingVs: s(0.8), // "vs" word springs in (with REDRAW)
  openingRedraw: s(0.8), // "REDRAW" word springs in
  openingBothProvide: s(2.1), // "Both provide:" label springs in above the pills
  openingSameInterest: s(3.0), // green-check pill "SAME INTEREST SAVINGS" pops in
  openingAccessToMoney: s(5.2), // green-check pill "ACCESS TO YOUR MONEY" pops in
  openingTaxDifference: s(9.2), // red-cross pill "EXPENSIVE TAX DIFFERENCE" pops in
  openingPointsClear: s(11.5), // the three pills fade out to clear the stage
  openingAgendaOne: s(11.9), // agenda line "1. Optimise for Tax" springs in
  openingAgendaTwo: s(14.4), // agenda line "2. The Hidden Traps" springs in
  openingToDiagram: s(18), // city footage fades to the canvas diagram

  // ──────────────────── Scene 3a — Hook Comparison ──────────────────────
  hookStart: s(19), // scene opens; house + centre divider appear
  hookHomeReveal: s(19.5), // house icon reveals at top centre 
  hookHomeBadge: s(20), // "HOME" badge drops onto the house
  hookOffsetBadge: s(25), // "OFFSET" badge drops over the left bar
  hookRedrawBadge: s(27.3), // "REDRAW" badge drops over the right bar
  hookBarsRise: s(30), // loan + redraw bar containers scale up
  hookLoansFill: s(31.3), // both loan bars fill up to $800k
  hookOffsetAligns: s(34), // offset bar slides into place beneath the loan
  hookOffsetAppears: s(35.5), // offset account bar appears (empty) beneath the loan
  hookOffsetDeposit: s(38), // cash particles drop in; offset bar fills
  hookAmount200Pulse: s(43.3), // offset $200k value springs bigger, holds, shrinks
  hookAmount800Pulse: s(45.4), // loan $800k value springs bigger, holds, shrinks
  hookLeftArrow: s(49.5), // left hand-drawn arrow sketches toward the loan
  hookLeftInterestLabel: s(53), // "INTEREST CHARGED ON $600k" label pops
  hookRedrawDrops: s(59.7), // redraw balance drops to $600k (ghost segment)
  hookRightArrow: s(64.5), // right hand-drawn arrow sketches in
  hookRightInterestLabel: s(65.5), // "$600k" label pops on the right
  hookNewHomeReveal: s(74.7), // a second house reveals at bottom centre
  hookNewHomeBadge: s(74.9), // "NEW HOME" badge pops on it
  hookRedrawRegrows: s(79), // redraw bar regrows back to $800k
  hookMoneyBagLaunch: s(80.8), // $200k cash bag launches into the air
  hookMoneyBagLand: s(81.8), // cash bag lands beside the redraw bar
  hookMergeToHome: s(90.5), // cash bag hops across and merges into the new home
  hookOffsetCollapse: s(98), // offset bar drains/fades as the loan consolidates
  hookCarDrive: s(99), // car drives down the divider
  hookBarSlide: s(100.5), // loan bar slides over as the offset fades
  hookInvestmentBadge: s(102.5), // "INVESTMENT" badge slams onto the home
  hookForLease: s(103.5), // "FOR LEASE" sign pops on the home
  hookAmount600: s(105), // "$600k" handwriting draws on the loan bar
  hookAmount150: s(105.6), // "$200k" handwriting draws on the redraw top
  hookAmount450: s(106.2), // "$600k" handwriting draws on the redraw base
  hookHouseExit: s(113), // the home shrinks and exits (focus moves to the bars)
  hookZoomLeft: s(113), // camera pushes in on the offset side
  hookTaxWrite: s(117.5), // "Tax Deductible Interest" title writes on (left)
  hookTaxUnderline: s(118.5), // underline sweeps beneath the title
  hookTaxPrincipal: s(123.5), // "$800,000" principal writes
  hookTaxRate: s(128), // "× 6% annual interest" writes
  hookTaxResult: s(130), // "= $48,000" result pops
  hookZoomRight: s(135), // camera pans to the redraw side
  hookMeasureBracket: s(147), // measurement bracket draws on the redraw bar
  hookPrivateNote: s(150), // "private use (not deductible)" note writes
  hookRedrawTaxWrite: s(156), // redraw tax title writes on
  hookRedrawTaxUnderline: s(157), // underline sweeps on the redraw side
  hookRedrawTaxPrincipal: s(157.5), // "$600,000" principal writes
  hookRedrawTaxRate: s(161.8), // "× 6%" writes
  hookRedrawTaxResult: s(165), // "= $36,000" result pops
  hookZoomBoth: s(170.5), // camera zooms out to show both sides
  hookCircleRight: s(172.8), // circle drawn around the right result
  hookBonus: s(173.5), // "+$12,000 tax deduction with offset" bonus pops
  hookTaxHighlight: s(186.5), // both "Tax Deductible Interest" titles highlight yellow left->right
  hookTaxCircle: s (189), // yellow circle drawn around the $48,000 result
  // hookRedrawTaxCircle: s(189), // circle around the redraw result
  hookOverlayIn: s(191), // frosted comparison overlay fades in over the diagram
  hookOverlayHome: s(191.8), // "HOME" house springs in on the left of the overlay
  hookOverlayInvestment: s(193), // "INVESTMENT" house springs in on the right (0.8s later)
  hookOverlayArrow: s(192.3), // arrow springs in, pointing to the investment house
  hookOverlayOut: s(200), // frosted comparison overlay fades out as the rewind begins

  // ─────────────────────── Scene 3b — Rewind ────────────────────────────
  rewindStart: s(200), // VHS rewind overlay kicks in; footage scrolls backward

  // ──────────────────── Scene 4 — Investment Property ───────────────────
  invStart: s(204), // top-down car drives in; scene opens
  invStampSlam: s(211), // "INVESTMENT" stamp slams onto the home
  invForLease: s(211.5), // "FOR LEASE" sign pops on the home
  invMergeStart: s(214), // merged house starts its transition
  invOffsetCollapse: s(215.5), // offset bar collapses/fades away
  invAmount800: s(217), // "$800k" written on the consolidated loan
  invAmount200: s(217.8), // "$200k" written on the redraw top
  invAmount600: s(218.6), // "$600k" written on the redraw base
  invHomeExit: s(219.5), // the house shrinks and exits
  invBarSlide: s(219.5), // loan bar slides toward the left
  invLeftTaxWrite: s(221), // "Tax Deductible Interest" title writes (left)
  invLeftTaxUnderline: s(222), // underline sweeps under the title
  invLeftTaxPrincipal: s(228), // principal value writes
  invLeftTaxRate: s(228.9), // "× 6%" writes
  invLeftTaxResult: s(233), // result value pops
  invLeftTaxCircle: s(233), // circle drawn around the left result
  invBracket: s(241.6), // measurement bracket draws on the redraw bar
  invIncomeNote: s(242.8), // "investment use (tax deductible)" note writes
  invRedrawSlide: s(247.5), // redraw bar slides to the right
  invRightTaxWrite: s(249), // redraw tax title writes (right)
  invRightTaxUnderline: s(250), // underline sweeps on the right
  invRightTaxPrincipal: s(251.2), // principal value writes
  invRightTaxRate: s(252.4), // "× 6%" writes
  invRightTaxResult: s(254.6), // result value pops
  invRightTaxCircle: s(256), // circle around the right result
  invHouse1: s(261), // private-use house pops in
  invHouse1Badge: s(261.5), // "Private" badge drops on it
  invHouse2: s(263), // income-producing house pops in
  invHouse2Badge: s(0), // "Income Producing" badge drops
  invBathIcon: s(280), // bathtub icon pops over the house
  invBeachIcon: s(281.6), // beach icon pops
  invCarIcon: s(5000), // car icon pops
  invForLease2: s(0), // "FOR LEASE" sign pops on it
  invBusinessIcon: s(286.5), // business icon pops
  invSharesIcon: s(288), // shares icon pops
  invRedrawZoom: s(289.5), // camera zooms onto the redraw bar
  invHousesExit: s(289.9), // both houses + icons exit
  invPrivateLabel: s(292), // "Private" handwriting draws on the bar
  invInvestmentLabel: s(292.8), // "Investment" handwriting draws
  invChequeIn: s(295), // first cheque appears
  invChequeFly: s(303), // first cheque flies into the loan
  invChequeHit1: s(303.9), // first cheque hits; loan ticks down
  invChequeGroupIn: s(306), // a group of cheques appears
  invChequeGroupFly: s(311), // cheque group flies in
  invChequeHits: s(311.8), // remaining cheques hit; balance drops
  invSoldHouse: s(313.5), // investment-badged house pops in (near the cheque area)
  invSoldSign: s(315.5), // bigger red SOLD sign drops onto the house
  invSoldCheques: s(319), // 3 cheques pop in above the house (1s after the sign)
  invSoldWallet: s(321), // wallet pops in (1s after the cheques)
  invSoldPayoff: s(324), // 2 cheques fly to the wallet; the third flies to the loan
  invSoldWalletHit1: s(324.6), // first cheque lands in the wallet (pulse bounce)
  invSoldWalletHit2: s(324.9), // second cheque lands in the wallet (pulse bounce)
  invSoldLoanHit: s(325.8), // third cheque hits the loan; investment portion clears
  invSoldExit: s(330), // house + wallet pop out
  invMixedPurposeText: s(5000), // "Mixed Purpose Loan" text appears
  invBarRestore: s(331), // loan bar restores to full
  invLoanSplit: s(333.2), // loan splits into private + investment portions
  invPrivateLoanLabel: s(334), // "ACTIVE LOAN $200k" label pops
  invPrivateChequeIn: s(342), // private cheques appear
  invPrivateChequeFly: s(351), // private cheques fly in
  invPrivateChequeHits: s(352), // private cheques hit; private loan shrinks

  // ───────────────────── Scene 5 — Closing Scene ────────────────────────
  closingStart: s(360.3), // canvas appears; "Purpose dictates Deductibility." pops
  closingSubtext: s(365), // supporting subtext fades in
  closingAtoReference: s(368.5), // "(ATO TR 2000/2)" reference fades in
  closingCityOutro: s(370), // card fades out; Melbourne city roll fades in
  closingHold: s(382), // final city roll holds to the last frame
} as const;

// ── "+20s" zero quirk (see header) ──────────────────────────────────────────
// Any beat still at 0 that is NOT in the first 5 keys is auto-placed at:
//   PARK_BASE = MAX_PROVIDED + 20 SECONDS   (+ s(20) frames = +600 frames)
// plus a small +20-frame stagger per unfilled beat so the values stay distinct
// and Remotion `interpolate` input ranges stay strictly increasing.
// Fill a real s(sec) to opt out.
const BEAT_KEYS = Object.keys(RAW_BEATS) as (keyof typeof RAW_BEATS)[];
const EXEMPT_KEYS = new Set(BEAT_KEYS.slice(0, 5));
const MAX_PROVIDED = Math.max(...BEAT_KEYS.map((key) => RAW_BEATS[key]));
const PARK_BASE = MAX_PROVIDED + s(20);
const PARK_STEP = 20;

const zeroOrder = new Map<keyof typeof RAW_BEATS, number>();
let zeroCount = 0;
for (const key of BEAT_KEYS) {
  if (RAW_BEATS[key] === 0 && !EXEMPT_KEYS.has(key)) {
    zeroCount += 1;
    zeroOrder.set(key, zeroCount);
  }
}

export const BEATS = Object.fromEntries(
  BEAT_KEYS.map((key) => {
    const isZero = RAW_BEATS[key] === 0 && !EXEMPT_KEYS.has(key);
    return [
      key,
      isZero
        ? PARK_BASE + PARK_STEP * ((zeroOrder.get(key) ?? 1) - 1)
        : RAW_BEATS[key],
    ];
  }),
) as { [K in keyof typeof RAW_BEATS]: number };
