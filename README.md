# Happy Birthday, Saba 💗

A personalized birthday website built for **Saba Mallick**, by **Soyeb Mallick**.

Pure HTML, CSS, and vanilla JavaScript — no frameworks, no build step, no npm.

---

## 🚀 Deploy in 2 minutes (GitHub Pages)

1. Create a new GitHub repository.
2. Upload **every file and folder** from this ZIP to the repository root, keeping the folder structure intact.
3. Go to **Settings → Pages** in your repo.
4. Under **Source**, select the `main` branch and `/ (root)` folder, then **Save**.
5. GitHub will give you a live URL (usually within a minute) — open it and you're done.

No terminal, no installation, no editing required to see it working.

---

## 📁 Project structure

```
Saba-Birthday-Website/
│
├── index.html              → the page itself, all sections
├── style.css                → every visual style, fully commented
├── config.js                 → names, image links, timeline, reasons, quiz data
├── poem.js                    → the love letter + a bonus birthday poem
├── animations.js               → floating hearts, scroll reveal, fireworks engine
├── quiz.js                       → the "how well do you know us" quiz logic
├── main.js                        → wires everything together, all interactions
├── song.mp3                        → SILENT placeholder (see note below)
├── README.md                        → this file
│
├── favicon/                          → browser tab icon (heart mark), all sizes
│
└── assets/
    ├── gallery/        → empty by default; gallery photos are pulled live from
    │                     Unsplash's free CDN (see config.js). Drop your own
    │                     photos here if you'd rather use local files.
    ├── backgrounds/    → pattern-hearts.svg, used as a subtle section texture
    ├── icons/          → play, pause, heart, envelope, cake, music-note SVGs
    ├── flowers/        → corner ornament + simple flower/petal SVGs
    ├── hearts/         → solid/outline/duo heart SVGs
    └── illustrations/  → bouquet + cake line-art illustrations
```

Every file above is already wired into `index.html` — nothing is missing, and nothing needs to be connected manually.

---

## 🎵 About song.mp3

Anthropic's usage policies don't allow shipping copyrighted music, so `song.mp3`
in this project is a **3-second silent audio file** — a real, valid MP3 that
plays without errors so the music player works immediately, just silently.

To add your real song:
1. Get an MP3 you have the rights to use.
2. Rename it to `song.mp3`.
3. Replace the file at the project root.

No code changes needed — `config.js` already points to `song.mp3`.

---

## ✏️ Customizing content

Almost everything you'd want to change lives in **`config.js`** and **`poem.js`**:

- **Names, song title** → `SITE` object in `config.js`
- **Photos** → `IMAGES` object in `config.js` (swap any Unsplash URL for a local path like `assets/gallery/photo-1.jpg`)
- **The love letter** → `LOVE_LETTER` in `poem.js`
- **Relationship timeline** → `TIMELINE` array in `config.js`
- **20 reasons** → `REASONS` array in `config.js`
- **Quiz questions** → `QUIZ` array in `config.js`
- **Final message** → `FINAL_MESSAGE` object in `config.js`

You will not need to touch `main.js`, `animations.js`, or `quiz.js` unless you want to change *how* something behaves rather than *what it says*.

---

## 🖼️ About the photos

By default, the hero, timeline, and gallery images are loaded live from
Unsplash's CDN — free to use, no attribution or download required, and no
broken links. If any single image URL ever becomes unreachable, the site
falls back to an elegant pink gradient panel automatically, so nothing ever
looks broken.

---

## 📱 Responsiveness

Built mobile-first and tested down to small phone widths: no horizontal
overflow, no layout shift, touch-friendly tap targets throughout.

---

Made with ♥ — Forever Yours, Soyeb Mallick.
