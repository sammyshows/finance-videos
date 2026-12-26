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
  hookRightArrow: s(70), // right hand-drawn arrow sketches in
  hookRightInterestLabel: s(0), // "$600k" label pops on the right
  hookNewHomeReveal: s(0), // a second house reveals at bottom centre
  hookNewHomeBadge: s(0), // "NEW HOME" badge pops on it
  hookRedrawRegrows: s(0), // redraw bar regrows back to $800k
  hookMoneyBagLaunch: s(0), // $200k cash bag launches into the air
  hookMoneyBagLand: s(0), // cash bag lands beside the redraw bar
  hookMergeToHome: s(0), // cash bag hops across and merges into the new home
  hookOffsetCollapse: s(0), // offset bar drains/fades as the loan consolidates
  hookBarSlide: s(0), // loan bar slides over as the offset fades
  hookCarDrive: s(0), // car drives down the divider
  hookInvestmentBadge: s(0), // "INVESTMENT" badge slams onto the home
  hookPropertyTitle: s(0), // "Investment Property" title appears
  hookForLease: s(0), // "FOR LEASE" sign pops on the home
  hookPropertyTitleOut: s(0), // "Investment Property" title clears
  hookAmount600: s(0), // "$600k" handwriting draws on the loan bar
  hookAmount150: s(0), // "$200k" handwriting draws on the redraw top
  hookAmount450: s(0), // "$600k" handwriting draws on the redraw base
  hookHouseExit: s(0), // the home shrinks and exits (focus moves to the bars)
  hookZoomLeft: s(0), // camera pushes in on the offset side
  hookTaxWrite: s(0), // "Tax Deductible Interest" title writes on (left)
  hookTaxUnderline: s(0), // underline sweeps beneath the title
  hookTaxPrincipal: s(0), // "$800,000" principal writes
  hookTaxRate: s(0), // "× 6% annual interest" writes
  hookTaxResult: s(0), // "= $48,000" result pops
  hookTaxCircle: s(0), // hand-drawn circle around the result
  hookZoomRight: s(0), // camera pans to the redraw side
  hookMeasureBracket: s(0), // measurement bracket draws on the redraw bar
  hookPrivateNote: s(0), // "private use (not deductible)" note writes
  hookRedrawTaxWrite: s(0), // redraw tax title writes on
  hookRedrawTaxUnderline: s(0), // underline sweeps on the redraw side
  hookRedrawTaxPrincipal: s(0), // "$600,000" principal writes
  hookRedrawTaxRate: s(0), // "× 6%" writes
  hookRedrawTaxResult: s(0), // "= $36,000" result pops
  hookRedrawTaxCircle: s(0), // circle around the redraw result
  hookZoomBoth: s(0), // camera zooms out to show both sides
  hookCircleLeft: s(0), // circle drawn around the left result
  hookCircleRight: s(0), // circle drawn around the right result
  hookBonus: s(0), // "+$12,000 tax deduction with offset" bonus pops

  // ─────────────────────── Scene 3b — Rewind ────────────────────────────
  rewindStart: s(0), // VHS rewind overlay kicks in; footage scrolls backward
  rewindFadeOut: s(0), // rewind overlay fades out to the replayed frame

  // ──────────────────── Scene 4 — Investment Property ───────────────────
  invStart: s(0), // top-down car drives in; scene opens
  invStampSlam: s(0), // "INVESTMENT" stamp slams onto the home
  invForLease: s(0), // "FOR LEASE" sign pops on the home
  invMergeStart: s(0), // merged house starts its transition
  invOffsetCollapse: s(0), // offset bar collapses/fades away
  invHomeExit: s(0), // the house shrinks and exits
  invBarSlide: s(0), // loan bar slides toward the left
  invLeftTaxWrite: s(0), // "Tax Deductible Interest" title writes (left)
  invLeftTaxUnderline: s(0), // underline sweeps under the title
  invLeftTaxPrincipal: s(0), // principal value writes
  invLeftTaxRate: s(0), // "× 6%" writes
  invLeftTaxResult: s(0), // result value pops
  invLeftTaxCircle: s(0), // circle drawn around the left result
  invBracket: s(0), // measurement bracket draws on the redraw bar
  invIncomeNote: s(0), // "income producing (tax deductible)" note writes
  invRedrawSlide: s(0), // redraw bar slides to the right
  invRightTaxWrite: s(0), // redraw tax title writes (right)
  invRightTaxUnderline: s(0), // underline sweeps on the right
  invRightTaxPrincipal: s(0), // principal value writes
  invRightTaxRate: s(0), // "× 6%" writes
  invRightTaxResult: s(0), // result value pops
  invRightTaxCircle: s(0), // circle around the right result
  invHouse1: s(0), // private-use house pops in
  invHouse1Badge: s(0), // "Private" badge drops on it
  invBathIcon: s(0), // bathtub icon pops over the house
  invCarIcon: s(0), // car icon pops
  invBeachIcon: s(0), // beach icon pops
  invHouse2: s(0), // income-producing house pops in
  invHouse2Badge: s(0), // "Income Producing" badge drops
  invForLease2: s(0), // "FOR LEASE" sign pops on it
  invBusinessIcon: s(0), // business icon pops
  invSharesIcon: s(0), // shares icon pops
  invHousesExit: s(0), // both houses + icons exit
  invRedrawZoom: s(0), // camera zooms onto the redraw bar
  invPrivateLabel: s(0), // "Private" handwriting draws on the bar
  invInvestmentLabel: s(0), // "Investment" handwriting draws
  invChequeIn: s(0), // first cheque appears
  invChequeFly: s(0), // first cheque flies into the loan
  invChequeHit1: s(0), // first cheque hits; loan ticks down
  invChequeGroupIn: s(0), // a group of cheques appears
  invChequeGroupFly: s(0), // cheque group flies in
  invChequeHits: s(0), // remaining cheques hit; balance drops
  invMixedPurposeText: s(0), // "Mixed Purpose Loan" text appears
  invBarRestore: s(0), // loan bar restores to full
  invLoanSplit: s(0), // loan splits into private + investment portions
  invPrivateLoanLabel: s(0), // "ACTIVE LOAN $200k" label pops
  invPrivateChequeIn: s(0), // private cheques appear
  invPrivateChequeFly: s(0), // private cheques fly in
  invPrivateChequeHits: s(0), // private cheques hit; private loan shrinks

  // ───────────────────── Scene 5 — Closing Scene ────────────────────────
  closingStart: s(0), // canvas appears; "Purpose dictates Deductibility." pops
  closingSubtext: s(0), // supporting subtext fades in
  closingAtoReference: s(0), // "(ATO TR 2000/2)" reference fades in
  closingCityOutro: s(0), // card fades out; Melbourne city roll fades in
  closingHold: s(0), // final city roll holds to the last frame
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
