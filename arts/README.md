# arts/

Put your illustration files here (`.jpg` or `.png`, square aspect ratio recommended).

After adding a file, register it in the `ARTWORKS` array near the top of `../script.js`:

```js
const ARTWORKS = [
  { file: "midnight-frequency.jpg", title: "Midnight Frequency" },
  { file: "neon-cassette.png",       title: "Neon Cassette" },
];
```

- `file` — filename inside this folder
- `title` — shown as the "track" title in the gallery/player

That's it — no build step required. Commit and push, and GitHub Pages will serve the update.
