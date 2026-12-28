---
name: video-template
description: Start a new video from this repo's template (timings.ts + src/kit)
version: 1.0.0
---

# New video from the template

Use this when the task is "make the next video" in this repo.

Read `TEMPLATE.md` for the full contract. Condensed workflow:

1. **Branch:** `git switch -c video/<slug> main`.
2. **Voiceover:** put the narration at `public/audio/voiceover.wav`, then set
   `AUDIO_DURATION_SEC` in `src/timings.ts` from:
   `ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/voiceover.wav`.
3. **Beats:** replace the sample `RAW_BEATS` in `src/timings.ts` with one beat
   per narration cue, in seconds via `s(sec)`. Keep them strictly increasing.
   A beat left at `0` is parked +20s after the last beat (see file header).
4. **Scenes:** add `src/scenes/<Name>/index.tsx` (+ `timing.ts` derived from
   `BEATS` via `localFrame = BEAT - sceneStart`). Reuse `src/kit/finance/*`
   before building new animation components.
5. **Register:** add each scene to `src/Root.tsx`; wire `src/MasterVideo.tsx`
   with `<Sequence from={BEATS.<sceneStart>}>` and uncomment the voiceover
   `<Audio>`.
6. **Sound:** add `<Sequence from={frame}><Audio src={staticFile("sfx/...")}/></Sequence>`
   per event (pops, whooshes, scribbles, impacts). Keep cues 0.18–0.25.
7. **Verify:** `npm run lint`, then `npm run dev`. Render dense ranges as PNG
   sequences to catch spring-overflow flashes; clamp bounded CSS interpolations
   (`blur`, `borderRadius`, `strokeWidth`).
8. **Render:** `npm run render` → `out/master.mp4` (`--scale=2 --image-format=png --crf=16`).
9. **Ship:** tag `git tag -a video/<slug>/final -m "<title> — final"`. Fill
   `VIDEO.md` with script, runtime, beat map, and assets.
