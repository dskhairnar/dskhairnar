# Profile animation

An 8-second terminal intro, authored with Remotion. Both theme variants are committed in `../assets/`; the profile does not depend on a hosted typing-banner service.

```sh
npm ci
npm run dev
npx remotion render ProfileDark ../assets/intro-dark.gif --codec=gif
npx remotion render ProfileLight ../assets/intro-light.gif --codec=gif
npm run lint
```

Edit `src/Composition.tsx` to change the copy and typing timing. The name and role also exist as readable text in the profile README.

## Contribution Snake

`.github/workflows/contribution-snake.yml` generates light and dark SVGs daily at 02:23 UTC (07:53 IST), and supports manual dispatch. It uses the repository's built-in Actions token and needs no personal access token. Actions are pinned to commit SHAs.

The Snake reads GitHub's contribution calendar through the public API. Its visibility and totals may differ from the owner's signed-in profile; it does not claim to reproduce the screenshot's contribution total. The remaining summary cards are third-party public-data views and are cached independently.

Animation libraries: [Remotion](https://www.remotion.dev/) and [Platane/snk](https://github.com/Platane/snk).
