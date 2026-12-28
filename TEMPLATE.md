# Video Template

`main` is the reusable template. Each video lives on its own branch and is kept
forever as a tag. This file is the map for humans and AI agents starting a new
video.

## Repo model

- `main` — template only. No topic content, no voiceover, no footage.
- `video/<slug>` — one branch per video, cut from `main`.
- `video/<slug>/final` — annotated tag of the shipped cut (immutable reference).
- Generic kit improvements made on a video branch get **cherry-picked back to
  `main`**; never merge a whole video branch into `main`.

```bash
git switch -c video/my-topic main     # start
# ...build...
git tag -a video/my-topic/final -m "My topic — final"
```

## Start a new video

1. `git switch -c video/<slug> main`
2. Record/generate the voiceover → `public/audio/voiceover.wav`.
3. Set the runtime from the real file:
   ```bash
   ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/voiceover.wav
   ```
   Update `AUDIO_DURATION_SEC` in `src/timings.ts` (and add `END_SCREEN_BUFFER_FRAMES` if you hold on the end card).
4. Fill `RAW_BEATS` in `src/timings.ts` — one beat per narration cue, in order.
5. Create scenes under `src/scenes/<SceneName>/` (see structure below).
6. Register each scene in `src/Root.tsx` for standalone preview.
7. Wire scenes into `src/MasterVideo.tsx` with `Sequence from={BEATS.<sceneStart>}` and uncomment the voiceover `<Audio>`.
8. Verify, then render:
   ```bash
   npm run lint
   npm run dev          # Remotion Studio
   npm run render       # out/master.mp4, 2x, png frames, crf 16
   ```

## File map

```
src/
  timings.ts                 # BEATS + s() + zero-quirk (single source of truth)
  Root.tsx                   # registers compositions
  MasterVideo.tsx            # Sequences from BEATS + voiceover audio
  scenes/<SceneName>/
    index.tsx                # the scene, exported with <SCENE>_DURATION
    timing.ts                # <SCENE>_TIMING derived from BEATS
    components/              # scene-specific pieces
  kit/
    CanvasBackground.tsx     # paper/canvas backdrop
    finance/                 # reusable finance animation kit (see below)
public/
  audio/                     # voiceover (LFS)
  footage/                   # b-roll (LFS)
  sfx/                       # shared sound effects (in repo)
  icons/                     # shared svg icons (in repo)
out/                         # renders (gitignored)
```

## Timing model

`src/timings.ts` is the clock. Everything is absolute frames from the master
timeline start, written in seconds:

```ts
export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);
```

Scene components animate on **scene-local** frames:

```ts
localFrame = BEATS.<beat> - BEATS.<sceneStart>
```

Three tiers:

1. **Literal** — `MasterVideo.tsx` imports `BEATS` for scene starts and lengths.
2. **Data-driven** — a scene builds `<SCENE>_TIMING` from `BEATS` (see
   `src/scenes/TemplateScene/timing.ts`) and passes it through
   `KitTimingContext`. Re-timing a beat moves the animation.
3. **Manual** — hardcoded local frames for one-offs. Keep chains in order
   (reveal → badge → bars → labels → arrows).

Rules:
- Keep beats strictly increasing; duplicate frames break `interpolate` ranges.
- A beat left at `0` is **not** 0s — the +20s zero-quirk parks it 20s after the
  last provided beat. Fill a real `s(sec)` to place it. First 5 keys are exempt.
- Read the header of `src/timings.ts` before editing.

## Animation kit

`src/kit/finance/` is the proven finance-diagram kit. Reuse before rebuilding:
`HandDrawnArrow`, `DoodleAmount`, `HouseBadge`, `HouseHeader`, `HomeIntro`,
`NewHomeReveal`, `OffsetLoanVisual`, `RedrawLoanVisual`, `MoneyBagDrop`,
`CashFlowParticles`, `ChequePayoff`, `SoldSign`, `SoldInvestmentSequence`,
`ForLeaseSign`, `InvestmentStamp`, `SplitLoanBadge`, `TaxDeductibleInterest`,
`TaxDeductionBonus`, `OverlayComparison`, `CameraRig`, `CarDrive`,
`VhsRewindOverlay`.

- `constants.ts` holds `COLORS`, `FONT_FAMILY`, `LAYOUT`, `NEW_HOME`,
  `formatUSD`, `DEFAULT_KIT_TIMING` and the `KitTiming` type.
- `KitTimingContext.tsx` exposes `KitTimingContext` / `useKitTiming`. Wrap a
  scene in `<KitTimingContext.Provider value={...}>` to re-time it.
- `VhsRewindOverlay` takes `durationInFrames` / `fadeOutStart` props.

Follow `AGENTS.md`:
- `spring()` overshoots past 1 — **clamp** every `interpolate` that feeds a
  bounded CSS value (`blur`, `borderRadius`, `strokeWidth`, radii). Negative blur
  is invalid and drops the declaration for a frame → visible flash.
- `opacity`, `scale`, `translate` overshoot is fine.
- Verify by rendering a PNG sequence over dense ranges, not just Studio playback.

## Sound design

`public/sfx/` is shared. Wrap each cue in a `Sequence` on its event frame:

```tsx
<Sequence from={eventFrame} durationInFrames={45}>
  <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
</Sequence>
```

Mapping: pops/badges → `pop.wav`; slides/transitions → `small-whoosh.wav`;
handwriting/arrows → `scribble.wav`; bar fills → `whoosh`/`small-whoosh`;
impacts/traps → `money-bag-drop.wav` / `thud` at ~0.30. Keep UI cues 0.18–0.25
under the voiceover. Leave body-text fades silent.

## Icons

- Simple UI glyphs → `lucide-react`.
- Detailed colorful objects → `iconify` `fluent-emoji-flat:*`, saved to
  `public/icons/<name>.svg`, rendered with
  `<Img src={staticFile("icons/<name>.svg")} />`.
- No emojis or placeholder boxes.

## Render & verify

```bash
npm run lint
npm run dev
npm run render        # remotion render MasterVideo out/master.mp4 --scale=2 --image-format=png --crf=16
npm run render:still  # single 2x png still
```

`--scale=2` renders at 3840×2160. `--image-format=png` uses lossless frames
before h264 encode; `--crf=16` is high quality.

## Assets

- Commit small shared assets (`sfx/`, `icons/`).
- Put voiceover and footage under **Git LFS** (`public/audio/`, `public/footage/`)
  so the repo doesn't bloat. `out/` is gitignored.
- Deleting media on `main` does not shrink history; old videos stay in their
  tags.

## Per-video notes

Copy `VIDEO.md` into each video branch and fill it: topic, script, runtime, beat
map, asset sources, render command.
