# The Cosmic Jigsaw

Interactive 3D visualizations of the universe and the conspiracy theories about it, built like a jigsaw puzzle to find how every piece connects. Created by Neil Christian P. Balayon using Claude Cowork.

**Live site:** https://neilbalayon.github.io/cosmic-jigsaw/

## What's inside

- **[The Universe in 3D](index.html)**: 13.8 billion years of cosmic history as an expanding cone you can fly through, from the Big Bang to today, plus the open questions straining the standard model of cosmology: the Hubble tension, evolving dark energy and surprisingly early galaxies.
- **[The Cosmic Jigsaw](conspiracies.html)**: a 3D target map of 78 conspiracy theories about the universe, from flat Earth, Area 51 and the Anunnaki to ghosts, the multiverse and the dark forest theory. The centre is the evidence, and each theory sits on one of four rings depending on how well it holds up: open science, untestable, misread science or debunked.

## How the Cosmic Jigsaw works

The map is split into 9 coloured slices, one per theme:

| Theme | Examples |
|---|---|
| Shape of the world | Flat Earth, Hollow Earth, Geocentrism |
| Space travel hoaxes | Moon landing hoax, Space is fake |
| Hidden objects and doom | Nibiru, Planet Nine, Moon far-side bases, 2012 |
| Aliens and cover-ups | Roswell, Area 51, Grusch's claims, the 2026 UFO files |
| Nature of the cosmos | Simulation hypothesis, Electric Universe, the multiverse |
| Alien beings | Anunnaki, Greys, Reptilians, Starseeds, the dark forest theory |
| Spirits and the unseen | Ghosts, demons, consciousness, remote viewing, Mothman |
| Secret projects and tech | HAARP, chemtrails, CERN portals, Project Blue Beam |
| Lost worlds | Atlantis, Agartha, Nazca, Orion correlation, Tartaria |

It works like an investigation board:

- **Strings** connect theories that are built on each other, share the same lore, get confused with each other, have the same explanation, or have a real-science counterpart.
- **People** who proposed or spread each idea float above the map as gold diamonds. The **sources that checked them** sit below as blue boxes.
- **Investigation trails** walk you through a chain step by step, such as how one 1976 book fed the Anunnaki, Reptilian and Nibiru theories, or how one physicist links psychic spying to the 2026 UFO claims.
- **Case files** show the claim, what the evidence shows, a way to check it yourself, real NASA images or an original illustration, and source links.

### Controls

- Drag to orbit, scroll to zoom, and hover a pin to light up its connections.
- Press `/` to search for any theory, person or checker.
- Filter by theme or ring, and adjust graph settings in the sidebar.
- Press **H** to hide every panel and see the full 3D map.
- On phones, the sidebar becomes a slide-in drawer.

## Project files

```
index.html                  The Universe in 3D (markup)
conspiracies.html           The Cosmic Jigsaw (markup)
css/
  science.css               Science page styles
  board/base.css            Colours, type, nav, list and footer
  board/layout.css          Full-screen 3D layout, HUD, sidebar, case file
js/
  science/eras.js           Timeline of the universe (data)
  science/panels.js         Era rail, composition bars, Hubble constant chart
  science/scene3d.js        The 3D expanding-universe model
  board/data/rings-and-themes.js     Themes and verdict rings
  board/data/theories/*.js           The cases, one file per theme
  board/data/connections.js          Strings between theories
  board/data/people-and-checkers.js  Who spread and who checked each idea
  board/data/trails.js               Guided investigation trails
  board/art.js              Original SVG illustrations
  board/ui.js               Panels, case file, search, filters, list view
  board/scene3d.js          The 3D target map, labels and camera
```

### Adding a piece to the jigsaw

1. Add an entry to the matching theme file in `js/board/data/theories/`.
2. Connect it to other theories in `connections.js`.
3. Add the people who spread it and the sources that checked it in `people-and-checkers.js`.
4. Optionally, add it to a trail in `trails.js`.

The counts on the page update automatically. To add a new theme, add it to `rings-and-themes.js`, create its file in `theories/`, and add a `<script>` line for it in `conspiracies.html`.

## Run it locally

No build step. Open `index.html` in a browser, keeping the `css` and `js` folders next to it, or serve the folder with any static server:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Push this folder to the `cosmic-jigsaw` repository on GitHub.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site goes live at https://neilbalayon.github.io/cosmic-jigsaw/.

## Built with

- [three.js](https://threejs.org/) r128, loaded from cdnjs
- Google Fonts: Inter, Inter Tight and JetBrains Mono
- Plain HTML, CSS and JavaScript, with no build tools
- Images and video from the [NASA Image and Video Library](https://images.nasa.gov/), linked directly from NASA's servers. NASA media is generally not copyrighted; co-credits to ESA, CSA and STScI are shown in each caption.
- Created with Claude Cowork by Anthropic

## Notes

Both visualizations are schematics, not to scale. Where each theory sits on the rings is an editorial judgement based on the published evidence summarised in its case file, and every case file lists its sources so you can check them yourself. Some cases involve real people and recent events; they are described as reported by news outlets and fact-checkers.

## Author

Neil Christian P. Balayon, MSc

## License

[MIT](LICENSE)
