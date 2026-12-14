# Portfolio — Aashish Pandey

Interactive character-driven portfolio for **Aashish Pandey** — Founder & CEO at **Sutra**, B.Tech AI & Data Science builder, and IIRS/ISRO Geospatial & LiDAR trained developer.

**[See it live](https://neural-aashish.github.io/Portfolio-Aashish/)**

Built with plain HTML5, CSS3, and modern vanilla JavaScript — zero build step and zero external package dependencies.

Opens on a morning sky with **AASHISH** in bold display letters and an animated character seated with coffee and a yo-yo. Scrolling launches a free fall past the custom high-definition pixel-art portrait, computer vision & web builds, and career flight path while the sky shifts from morning to golden hour to night, ending in a superhero crouch ground-smash landing and a playable pixel-avatar mini-game.

![Hero: animated character sitting on an office chair in front of AASHISH](docs/hero.jpg)

| | |
| --- | --- |
| ![About section with Aashish's high-definition pixel portrait card and falling character](docs/about.jpg) | ![Selected work cards pinned like Polaroids](docs/work.jpg) |
| ![Experience timeline with a paper plane along the dotted route](docs/experience.jpg) | ![Night sky contact section with superhero crouch ground-smash landing and pixel-avatar game](docs/contact.jpg) |

## Highlights

- **Opening Sequence & Altimeter:** Climbs through procedural clouds to `3,800 m` before landing into the hero chair; scroll, click, or press a key anytime to skip.
- **Interactive SVG Character & Yo-Yo Physics:** Jointed SVG rig with spring-damped poses (`sit`, `fall`, `brace`, `squat`, `land`), cursor eye tracking, wind-swept hair, and a screen-space simulated yo-yo.
- **High-Definition Pixel Portrait:** `1024×1024` pixel-art portrait in [assets/aashish-pixel.webp](assets/aashish-pixel.webp) integrated as a tiltable Polaroid card with an HD `<dialog>` viewer.
- **Bespoke Project & Career Timeline:** Showcases computer vision, TensorFlow.js, Next.js/TypeScript, and IIRS/ISRO Geospatial & LiDAR projects alongside a scroll-tracked paper-plane route.
- **Footer Avatar Mini-Game:** Jump your pixel avatar over brackets (`[]`, `{}`, `<>`, `()`, `/>`, `=>`) with keyboard (`Space` / `↑`) or tap controls and saved local high scores.
- **Performance & Accessibility:** Deferred off-screen procedural cloud rendering, `document.hidden` frame pausing, GPU-composited transforms, and `prefers-reduced-motion` support.

## Run Locally

No installation or build step is required. Open [index.html](index.html) directly or serve the directory with Python:

```bash
python -m http.server 8888 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8888`.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page structure and interactive `<dialog>` portrait viewer |
| `css/style.css` | Sky gradients, layout, ground-smash impact keyframes, and responsive styles |
| `js/content.js` | Bio, projects, timeline milestones, contact links, and character palette |
| `js/main.js` | Character rig, yo-yo physics, procedural clouds, scroll choreography, and mini-game |
| `assets/aashish-pixel.webp` | High-definition pixel-art portrait |

## Licence

Licensed under the [MIT License](LICENSE).
