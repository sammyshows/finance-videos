// ═══════════════════════════════════════════════════════════════════════════
// TIMINGS SPEC — the single source of truth for WHEN things happen.
// ═══════════════════════════════════════════════════════════════════════════
//
// WHAT THIS IS
//   One data file keyed to the voiceover (public/audio/voiceover.wav). Fill in a
//   beat per narration cue, then let scenes derive their own local frames from it.
//
// UNITS / CLOCK
//   - Values are ABSOLUTE frames from the master timeline start, written as
//     seconds via s(sec) = Math.round(sec * FPS). FPS = 30.
//   - BEATS.<name> is an absolute frame. e.g. s(25) === 750 === 25.0s.
//   - Components animate on SCENE-LOCAL frames. Convert with:
//       localFrame = BEATS.<beat> - BEATS.<sceneStart>
//
// WHO CONSUMES IT (three tiers)
//   1. LITERAL / AUTO — imported directly: MasterVideo.tsx uses the scene-start
//      beats + AUDIO_DURATION_SEC to size and place every <Sequence>.
//   2. DECOUPLED / DATA-DRIVEN — a scene builds its own `<Scene>_TIMING` from
//      BEATS (via localFrame above) and passes it through KitTimingContext, so
//      re-timing one beat moves the animation without touching the kit.
//   3. MANUAL — hardcoded local frames for one-off bits; re-time by hand using
//      the work-back formula and keep relative order intact.
//
// HOW TO ALIGN AN ELEMENT (work backwards)
//   1. sceneStartFrame = the BEAT that opens its scene (e.g. BEATS.scene2Start).
//   2. localFrame = BEATS.<beat> - sceneStartFrame.
//   3. Set the component's frame anchor to localFrame. Keep the animation's
//      natural duration; if two beats are closer than that duration, COMPRESS.
//
// THE "+20s" ZERO QUIRK (important)
//   Any beat still at 0 that is NOT one of the FIRST 5 keys is auto-placed at:
//       PARK_BASE = MAX_PROVIDED + 20 SECONDS   (+ s(20) frames = +600 frames)
//   with a small +20-frame stagger per unfilled beat.
//   Why: an unfilled 0 would otherwise mean "frame 0" and fire everything at the
//   very start. Parking them ~20s AFTER the last known beat keeps them clearly
//   separated from the filled content while you finish. The tiny stagger keeps
//   Remotion's interpolate ranges strictly increasing. So a 0 here does NOT mean
//   0s — it means "not set yet; sit ~20s after the last beat".
//     - To place an event, just fill its real s(sec); the quirk no longer applies.
//     - The first 5 keys are exempt so the video can legitimately start at 0.
//
// KEEP BEATS STRICTLY INCREASING within a scene. Duplicate frames break
// interpolate ranges and pile events on top of each other.
// ═══════════════════════════════════════════════════════════════════════════

export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);

// Set from the real voiceover length (seconds), e.g.:
//   ffprobe -v error -show_entries format=duration -of csv=p=0 \
//     public/audio/voiceover.wav
// The placeholder below keeps the template renderable before audio exists.
export const AUDIO_DURATION_SEC = 10;
export const END_SCREEN_BUFFER_FRAMES = s(10);

// ── Replace these sample beats with your video's beats ──────────────────────
// Absolute frames, keyed to the voiceover. Group by scene, keep order.
const RAW_BEATS = {
  // Scene 1 — opening
  opening: 0, // first frame; title springs in
  title: s(1), // main title
  subtitle: s(2.5), // supporting line
  // Scene 2 — example scene (rename/expand per video)
  scene2Start: s(6), // scene opens
  scene2Outro: s(9), // scene hands off to the next
} as const;

// ── "+20s" zero quirk (see header) ──────────────────────────────────────────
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
