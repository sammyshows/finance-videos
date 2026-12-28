# Video template rules

**Starting a new video? Read `TEMPLATE.md` first.** It covers the branch model
(`main` = template, `video/<slug>` per video), the timing contract in
`src/timings.ts`, the `src/kit` animation kit, sound design, icons, and render
commands.

## Visual & Icon Rules
- Never use emojis or placeholder boxes for icons.
- For standard UI/finance concepts (houses, banks, shields, arrows, charts), import crisp SVGs from `lucide-react` first.
- If an icon isn't in `lucide-react`, query the `iconify` MCP tool by keyword to fetch a clean vector SVG, or draw a minimal inline `<svg>` matching the scene palette.

### Detailed Colorful Icons (hero/scene graphics)
- Lucide icons are monochrome line art. For detailed, colorful illustrations that match the custom house art (lifestyle/finance objects), use the **Fluent Emoji Flat** set via the `iconify` MCP: `fluent-emoji-flat:*`.
  - Examples: `fluent-emoji-flat:bathtub`, `:automobile`, `:beach-with-umbrella`, `:department-store`, `:chart-increasing`.
- Workflow: `iconify_search_icons` (palette `color`, prefix `fluent-emoji-flat`) → `iconify_get_icons` for the SVG → save it under `public/icons/<name>.svg`.
- Render saved icons in Remotion with `<Img src={staticFile("icons/<name>.svg")} width={...} height={...} />`.
- Already saved: `public/icons/bathtub.svg`, `car.svg`, `beach.svg`, `business.svg`, `shares.svg`.
- Other good detailed color sets: `noto:*`, `twemoji:*`, `openmoji:*`. Reserve `lucide-react` for simple monochrome UI glyphs.

## Spring & Animation Rules (avoid render-only glitches)
`spring()` **overshoots past 1** (e.g. `{damping:13, mass:0.7, stiffness:170}` peaks at ~1.095). If you feed raw spring output into `interpolate()` for a CSS property that has an **invalid range**, the intermediate frames become invalid CSS and the browser silently drops that declaration → a 1–2 frame flash. This is invisible in Remotion Studio (live playback skips past it) but obvious in the rendered/encoded video and when stepping frames.

- **Always clamp** interpolations that map a spring into a bounded CSS value:
  ```ts
  const progress = spring({ frame: frame - delay, fps, config: {...} });
  // WRONG — blur goes negative on overshoot frames → invalid → filter dropped → flash
  filter: `blur(${interpolate(progress, [0, 1], [8, 0])}px)`,
  // RIGHT
  filter: `blur(${interpolate(progress, [0, 1], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })}px)`,
  ```
- Most dangerous: `filter: blur()` / `drop-shadow()` radii, `borderRadius`, `strokeWidth`, and any `Math.max(0, …)`-style value. **Negative blur is invalid CSS** and is the #1 cause of pop-in text/icon flashes.
- `opacity`, `scale`, and `translate` overshoot are harmless (CSS clamps opacity to [0,1]; slight scale/position overshoot is the intended spring feel), so only clamp props with a hard invalid range.
- When reusing a spring for several props, clamp each `interpolate` individually — don't assume one clamp covers the others.
- **Verify fixes by rendering**, not just preview: render the affected frame range as a PNG sequence (`npx remotion render <id> out --sequence --frames=A-B --image-format=png`) and diff pre/post or per-frame luma to confirm the bad frames are gone.

## Sound Design Rules (Local Sonic Kit)
Whenever you create or update a Remotion scene with animated visual events, sync sound effects from `public/sfx/` using `<Audio>` from `@remotion/media` (or `remotion`).

- **Approved Local Files (`public/sfx/`):**
  - `card-pop.wav`: Cards, badges, icons, and houses popping in.
  - `whoosh-soft.wav`: Panel slides, transitions, and moving elements.
  - `bar-fill.wav`: Progress/loan bars filling or shrinking.
  - `tick.wav`: Number locks, checklist ticks, and counters.
  - `scribble.wav`: Hand-drawn arrows and highlights.
  - `thud-deep.wav`: Warnings, tax traps, and red loss reveals.
  - *(Leave subtle body-text fades silent unless it is a major headline impact.)*
- **Sync & Mix:** Wrap each `<Audio>` inside `<Sequence from={eventFrame} durationInFrames={45}>` matching the exact animation cue frame. Keep UI pops/whooshes/ticks subtle at `volume={0.18}` to `0.25`, and `thud-deep.wav` at `volume={0.30}` so they sit cleanly underneath voiceover narration.