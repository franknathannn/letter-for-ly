# About You × Fortnight — Lyric Sync App

A swipeable, animated lyric-sync player built with **Next.js 14**, **React**, **Framer Motion**, **Howler.js**, and **Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Prerequisites
Make sure you have **Node.js 18+** installed.
Check by running: `node -v`
Download from: https://nodejs.org

### 2. Install & Run
```bash
cd lyrics-app
npm install
npm run dev
```
Then open **http://localhost:3000** in your browser.

---

## 🎵 Adding Your Lyrics

Open `data/about-you.json` and `data/fortnight.json` in any text editor (VS Code recommended).

Each line looks like this:
```json
{ "t": 4.2, "text": "your lyric line here" }
```

- **`t`** = timestamp in **seconds** (e.g. `4.2` = 4 seconds and 200ms into the song)
- **`text`** = the lyric line
- **`italic`** = `true` for backing vocal lines like `(Don't let go)`
- **`section`** = add a section label above that line e.g. `"section": "Chorus"`

### How to find timestamps
1. Open the song on Spotify/YouTube
2. Pause at the start of each lyric line
3. Note the time (e.g. `1:23` = **83 seconds**)
4. Type that number into `"t"`

---

## 🖼 Adding Album Art & MP3

### Option A — Static files (recommended for deployment)
Drop files into the `/public` folder:
- `public/ay-art.jpg` — About You album art
- `public/ft-art.jpg` — Fortnight album art  
- `public/about-you.mp3` — About You audio
- `public/fortnight.mp3` — Fortnight audio

The app will load them automatically on startup.

### Option B — Load files in the browser
Click the buttons inside the app:
- **+ load mp3** → select your MP3 file
- **🖼 album art** → select your cover image
- **↺ reload lyrics** → reload an updated `.txt` lyrics file

---

## 🎮 Controls

| Action | How |
|--------|-----|
| Switch songs | Swipe left/right, drag, or use ← → arrow keys |
| Play/Pause | Click ▶ button or press **Space** |
| Seek ±5s | **↑ / ↓** arrow keys |
| Scrub | Click anywhere on the progress bar |
| Manual lyric highlight | Click any lyric line |

---

## 🌐 Deploy to Vercel (free)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import your repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Your site is live at `your-project.vercel.app` ✨

---

## 📁 Project Structure

```
lyrics-app/
├── app/
│   ├── layout.tsx       # root layout + metadata
│   ├── page.tsx         # swipeable stage
│   └── globals.css      # fonts, animations, scrollbars
├── components/
│   ├── Panel.tsx        # full song panel (art, player, lyrics)
│   ├── LyricLine.tsx    # animated lyric line
│   ├── PlayerBar.tsx    # progress bar + controls
│   └── NavDots.tsx      # bottom dot navigation
├── data/
│   ├── about-you.json   # ← EDIT THIS with your timestamps
│   └── fortnight.json   # ← EDIT THIS with your timestamps
├── hooks/
│   ├── useAudio.ts      # Howler.js audio wrapper
│   └── useLyricSync.ts  # lyric highlight logic
├── public/
│   ├── ay-art.jpg       # ← drop album art here
│   ├── ft-art.jpg       # ← drop album art here
│   ├── about-you.mp3    # ← drop MP3 here
│   └── fortnight.mp3    # ← drop MP3 here
└── types/
    └── index.ts         # TypeScript types
```

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Framer Motion** — panel swipe + lyric animations
- **Howler.js** — audio engine (mobile-friendly, precise seeking)
- **Tailwind CSS** — utility styling
- **TypeScript** — fully typed
