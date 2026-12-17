# Om Mahajan’s portfolio

Use Node 20 or newer. Run `npm ci`, then `npm run build` and `npm test`.
Preview from the repository root with `python3 -m http.server 8341 --bind 127.0.0.1`.

Edit CV entries in `content.js`. Both versions and the topic pages share these entries.
The game maps use the order of each section’s stations.

Use Material UI components, standard variants, the shared theme and Material icons for interface changes. The styles in `src/art.css` support the illustrations and WebGL canvas. React mounts the game on demand and keeps its state while switching views.

GitHub Pages serves the root of main. Commit the generated HTML, sitemap and ui directory alongside the source after running the build. Keep the custom domain and both verification tags in place.
