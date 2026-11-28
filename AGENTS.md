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