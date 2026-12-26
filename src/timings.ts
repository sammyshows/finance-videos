// Timing skeleton for the master video voiceover (public/audio/voiceover.wav, ~6:22).
// Fill each value with the second the on-screen action should begin, e.g. s(37.4).
// Entries are listed in visual/chronological order. NOT wired into any Sequence yet.

export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);
export const AUDIO_DURATION_SEC = 382;
export const END_SCREEN_BUFFER_FRAMES = s(10);

export const BEATS = {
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
  hookHomeReveal: s(20), // house icon reveals at top centre
  hookHomeBadge: s(20.6), // "HOME" badge drops onto the house
  hookOffsetBadge: s(25), // "OFFSET" badge drops over the left bar
  hookRedrawBadge: s(28), // "REDRAW" badge drops over the right bar
  hookBarsRise: s(30), // loan + redraw bar containers scale up
  hookLoansFill: s(32), // both loan bars fill up to $800k
  hookOffsetAligns: s(36), // offset bar slides into place beneath the loan
  hookOffsetDeposit: s(40.5), // cash particles drop in; offset bar fills
  hookLeftArrow: s(42), // left hand-drawn arrow sketches toward the loan
  hookLeftInterestLabel: s(44), // "INTEREST CHARGED ON $600k" label pops
  hookRedrawDrops: s(0), // redraw balance drops to $600k (ghost segment)
  hookRightArrow: s(0), // right hand-drawn arrow sketches in
  hookRightInterestLabel: s(0), // "$600k" label pops on the right
  hookNewHomeReveal: s(0), // a second house reveals at bottom centre
  hookNewHomeBadge: s(0), // "NEW HOME" badge pops on it
  hookRedrawRegrows: s(0), // redraw bar regrows back to $800k
  hookMoneyBagLaunch: s(0), // $200k cash bag launches into the air
  hookMoneyBagLand: s(0), // cash bag lands beside the redraw bar
  hookMergeToHome: s(0), // cash bag hops across and merges into the new home
  hookInvestmentBadge: s(0), // "INVESTMENT" badge slams onto the home
  hookPropertyTitle: s(0), // "Investment Property" title appears
  hookForLease: s(0), // "FOR LEASE" sign pops on the home
  hookPropertyTitleOut: s(0), // "Investment Property" title clears
  hookAmount600: s(0), // "$600k" handwriting draws on the loan bar
  hookAmount150: s(0), // "$200k" handwriting draws on the redraw top
  hookAmount450: s(0), // "$600k" handwriting draws on the redraw base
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
