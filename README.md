# I Love You in 117 Languages

An interactive, animated 3D rose built with Three.js and Vite. Explore multilingual expressions of the same feeling through the rose animation, phrase search and a customizable gift note.

![Vite](https://img.shields.io/badge/Vite-6-646CFF)
![Three.js](https://img.shields.io/badge/Three.js-3D-black)
![License](https://img.shields.io/badge/license-MIT-green)

![Rose preview](src/rose-still.jpg)

## Project lineage

Amanjeet's customized version of the original MIT-licensed multilingual rose by Rohit (CodeSmash). Original copyright notices and the embedded rose module's license are preserved in [LICENSE](LICENSE) and [src/rose/LICENSE](src/rose/LICENSE). This is a derivative project, not a claim to authorship of the original graphics or language collection.

The public version generalizes the private gift note and recipient, excludes local deployment configuration and preserves the interactive source. Translation accuracy has not been independently verified.

## Features

- Animated rose geometry and shader-based rendering.
- Multilingual phrase data, exploration and search.
- Playback, replay, overview and fullscreen controls.
- Gift-style opening and a generic customizable note.
- Vite development and static production builds.

## Run locally

Install Node.js and npm, then run:

```sh
npm ci
npm run dev
```

Use the local URL printed by Vite. For a production build:

```sh
npm run build
```

The output is generated in `dist/`. For a standalone HTML gift, use `npm run build:gift`. The repository does not include generated output, account configuration or private content. A fresh build was not independently run for this publication.

## Source layout

| Path | Purpose |
| --- | --- |
| `src/main.js` | Scene and visual interaction |
| `src/ui.js` | User-interface features |
| `src/rose/data/languages.ts` | Language data |
| `src/rose/graphics/` | Geometry, shaders, text atlas and timeline |
| `src/style.css` | Layout and styling |
| `index.html` | Entry point and generic note |
| `bundle-gift.mjs` | Standalone gift packaging |

## Contributing

Suggestions for translation correction, accessibility, performance and compatibility are welcome. Include a reliable language source or native-speaker review where relevant. Do not add names, private notes, personal photos or private deployment credentials to shared commits.

## Roadmap

- Verify language translations with native speakers.
- Improve keyboard and screen-reader access.
- Test different GPUs, browser sizes and reduced-motion preferences.
- Document a reproducible static-site deployment.
