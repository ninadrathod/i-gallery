# i-gallery — Gallery.fm 🎧

A minimal, music-player themed web gallery for showcasing digital illustrations. Built with plain HTML/CSS/JS — no build step, no framework — designed to be hosted for free on GitHub Pages.

## Structure

```
i-gallery/
├── index.html      # page markup (split now-playing panel + gallery)
├── style.css       # dark, neon music-player styling
├── script.js       # artwork manifest + gallery/player logic
└── arts/           # your illustration files (.jpg / .png, square)
```

## Adding your art

1. Add a square `.jpg` or `.png` file to `arts/`.
2. Open `script.js` and add an entry to the `ARTWORKS` array:

```js
const ARTWORKS = [
  { file: "midnight-frequency.jpg", title: "Midnight Frequency" },
  { file: "neon-cassette.png",       title: "Neon Cassette" },
];
```

- `file` — filename inside `arts/`
- `title` — displayed as the illustration's "track" title

Commit and push — that's the whole workflow.

## Features

- Split view: a sticky "Now Playing" panel on the left (large artwork, spinning vinyl, progress bar, prev/next/shuffle/repeat controls) and a scrollable framed gallery on the right
- Click any framed piece in the gallery to load it into the player
- Keyboard shortcuts: `←` / `→` to switch illustrations, `space` to play/pause
- Search bar to filter by title
- Zero dependencies, zero build step

## Running locally

Just open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Choose the `main` branch and `/ (root)` folder, then **Save**.
5. Your gallery will be live at `https://<username>.github.io/<repo-name>/`.
