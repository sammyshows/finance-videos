# Finance videos — Remotion template

`main` is the reusable template for this channel's videos. Each video lives on a
`video/<slug>` branch and is preserved as a `video/<slug>/final` tag.

**Starting a new video? Read [`TEMPLATE.md`](./TEMPLATE.md).**

## Commands

```bash
npm i
npm run dev           # Remotion Studio
npm run lint          # eslint + tsc
npm run render        # out/master.mp4 — 2x, png frames, crf 16
npm run render:still  # single 2x png still
```

## Docs

- [Remotion fundamentals](https://www.remotion.dev/docs/the-fundamentals)
- [TEMPLATE.md](./TEMPLATE.md) — branch model, timing contract, animation kit
