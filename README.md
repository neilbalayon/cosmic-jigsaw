# Universe vs Conspiracies

Two interactive 3D web pages about the universe:

- **[The Universe in 3D](index.html)**: 13.8 billion years of cosmic history as an expanding cone you can fly through, from the Big Bang to today, plus the open questions straining the standard model of cosmology (the Hubble tension, evolving dark energy, and surprisingly early galaxies).
- **[Conspiracy Theories of the Universe](conspiracies.html)**: an "orrery of claims" with over 30 theories, from flat Earth and the Moon landing hoax to the Anunnaki, Greys, Reptilians and the 1977 Vrillon broadcast. Each theory orbits "the evidence" at a distance set by how well it holds up, on four rings: open science, untestable, misread science and debunked.

It works like an investigation board:

- **Strings** connect theories that are built on each other, share the same lore, get confused with each other, have the same explanation, or have a real-science counterpart.
- **People** who proposed or spread each idea float above the map (gold), and the **sources that checked it** sit below (blue).
- **Investigation trails** walk you through a chain step by step, such as how Zecharia Sitchin's 1976 book fed the Anunnaki, Reptilian and Nibiru theories.

- **A network-explorer layout**: a sidebar with live counts, search (press `/`), investigation trails, theme and ring filters, graph settings (size nodes by connections, show every label, string brightness) and a legend. Case files open on the right, and **H** hides every panel to show the full 3D board. On phones the sidebar becomes a slide-in drawer.

Click any theory to see the claim, what the evidence shows, real NASA images and video where they help, and a way to check it yourself.

## Run it

No build step. Open `index.html` in a browser, or serve the folder with any static server:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site will be live at `https://<your-username>.github.io/universe-vs-conspiracies/`.

## Built with

- [three.js](https://threejs.org/) r128, loaded from cdnjs
- Google Fonts: Sora and Instrument Sans
- Plain HTML, CSS and JavaScript
- Images and video from the [NASA Image and Video Library](https://images.nasa.gov/), linked directly from NASA's servers. NASA media is generally not copyrighted; co-credits to ESA, CSA and STScI are shown in each caption.

## Notes

Both visualizations are schematics, not to scale. Placement of each theory on the rings is an editorial judgement based on the published evidence summarised in its card. Sources are listed at the bottom of each page.

## Author

Neil Christian P. Balayon, MSc

## License

[MIT](LICENSE)
