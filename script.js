/* ==========================================================================
   i-gallery — Illustration Player
   ==========================================================================
   HOW TO ADD YOUR ART:
   1. Drop your .jpg / .png file into the arts/ folder (square images work best).
   2. Add one entry to the ARTWORKS array below:

        { file: "my-piece.jpg", title: "My Piece" }

      - file:  filename inside arts/
      - title: shown as the "track" title
   3. Save, commit, push. GitHub Pages will pick it up automatically.
   ========================================================================== */

const CONFIG = {
  siteName: "i-gallery",
  authorName: "Your's Truly",
  authorUrl: "https://ninad.meverse.in",
};

const ARTWORKS = [
  { file: "vinyl-dreams.png", title: "Vinyl Dreams" },
  { file: "neon-cassette.png", title: "Neon Cassette" },
  { file: "midnight-frequency.png", title: "Midnight Frequency" },
  { file: "electric-notes.png", title: "Electric Notes" },
  { file: "retro-boombox.png", title: "Retro Boombox" },

  // Add your own below, e.g.:
  // { file: "my-piece.jpg", title: "My Piece" },
];

/* ---------------------------------- State ---------------------------------- */

const state = {
  filtered: ARTWORKS.map((_, i) => i),
  query: "",
  currentIndex: -1,
};

/* ---------------------------------- DOM refs ---------------------------------- */

const el = {
  siteTitle: document.getElementById("siteTitle"),
  brandAuthor: document.getElementById("brandAuthor"),
  grid: document.getElementById("grid"),
  emptyState: document.getElementById("emptyState"),
  searchInput: document.getElementById("searchInput"),
  trackCount: document.getElementById("trackCount"),

  cover: document.getElementById("playerCover"),
  coverPlaceholder: document.getElementById("coverPlaceholder"),
  index: document.getElementById("playerIndex"),
  title: document.getElementById("playerTitle"),

  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
};

/* ---------------------------------- Init ---------------------------------- */

function init() {
  el.siteTitle.textContent = CONFIG.siteName;
  el.brandAuthor.textContent = CONFIG.authorName;
  el.brandAuthor.href = CONFIG.authorUrl;
  document.title = `${CONFIG.siteName} — Illustration Player`;

  renderGrid();
  bindEvents();

  if (ARTWORKS.length > 0) {
    selectTrack(0);
  }
}

/* ---------------------------------- Rendering ---------------------------------- */

function renderGrid() {
  el.grid.innerHTML = "";

  state.filtered.forEach((index) => {
    const art = ARTWORKS[index];
    const card = document.createElement("article");
    card.className = "card" + (index === state.currentIndex ? " active" : "");
    card.dataset.index = index;
    card.style.animationDelay = `${Math.min(index * 0.04, 0.4)}s`;

    card.innerHTML = `
      <div class="frame">
        <span class="spotlight" aria-hidden="true"></span>
        <div class="card-art">
          <img src="arts/${art.file}" alt="${escapeHtml(art.title)}" loading="lazy">
          <div class="card-overlay">
            <div class="play-icon">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
        </div>
      </div>
      <div class="plaque">
        <span class="plaque-index">${String(index + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(art.title)}</h3>
      </div>
    `;

    card.addEventListener("click", () => selectTrack(index));
    el.grid.appendChild(card);
  });

  el.emptyState.hidden = state.filtered.length !== 0;
  el.grid.hidden = state.filtered.length === 0;

  const total = ARTWORKS.length;
  const shown = state.filtered.length;
  el.trackCount.textContent =
    shown === total ? `${total} track${total === 1 ? "" : "s"}` : `${shown} of ${total} tracks`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

/* ---------------------------------- Filtering ---------------------------------- */

function applyFilters() {
  const q = state.query.trim().toLowerCase();

  state.filtered = ARTWORKS.map((_, i) => i).filter((i) => {
    const art = ARTWORKS[i];
    return !q || art.title.toLowerCase().includes(q);
  });

  renderGrid();
}

/* ---------------------------------- Now-playing panel ---------------------------------- */

function selectTrack(index) {
  state.currentIndex = index;
  loadTrack(index);
  markActiveCard();
  document.body.classList.add("is-playing");
}

function loadTrack(index) {
  const art = ARTWORKS[index];
  if (!art) return;

  el.cover.src = `arts/${art.file}`;
  el.cover.alt = art.title;
  el.cover.hidden = false;
  el.coverPlaceholder.hidden = true;

  el.index.textContent = String(index + 1).padStart(2, "0");
  el.title.textContent = art.title;
}

function markActiveCard() {
  el.grid.querySelectorAll(".card").forEach((card) => {
    card.classList.toggle("active", Number(card.dataset.index) === state.currentIndex);
  });
}

function stepTrack(delta) {
  if (state.currentIndex === -1) return;
  const list = state.filtered.length ? state.filtered : ARTWORKS.map((_, i) => i);
  const posInList = list.indexOf(state.currentIndex);
  const nextPos = (posInList + delta + list.length) % list.length;
  selectTrack(list[nextPos]);
}

/* ---------------------------------- Events ---------------------------------- */

function bindEvents() {
  el.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    applyFilters();
  });

  el.prevBtn.addEventListener("click", () => stepTrack(-1));
  el.nextBtn.addEventListener("click", () => stepTrack(1));

  document.addEventListener("keydown", (e) => {
    const isTyping = document.activeElement === el.searchInput;
    if (isTyping) return;

    switch (e.key) {
      case "ArrowRight":
        stepTrack(1);
        break;
      case "ArrowLeft":
        stepTrack(-1);
        break;
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
