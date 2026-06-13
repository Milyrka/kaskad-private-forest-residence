# KASKAD — Private Forest Residence

A fullscreen scroll-scrub website built with **Next.js 15**, **TypeScript**, and **GSAP ScrollTrigger**, driven by a 121-frame WebP image sequence rendered on HTML `<canvas>`.

---

## Quick start

### 1. Place your frames

Extract the uploaded zip and copy the WebP frames into `public/frames/`:

```bash
bash scripts/extract-frames.sh /path/to/villa_frames_webp_121.zip
```

Or do it manually — the folder must contain:

```
public/
└── frames/
    ├── frame_0001.webp
    ├── frame_0002.webp
    ├── …
    └── frame_0121.webp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
src/
├── app/
│   ├── globals.css          # All global styles
│   ├── layout.tsx           # Root layout + metadata
│   └── page.tsx             # Main page (orchestrates everything)
├── components/
│   ├── CanvasSequence.tsx   # Canvas + GSAP ScrollTrigger logic
│   ├── ContentSections.tsx  # About / Architecture / Location
│   └── LoadingScreen.tsx    # Preload progress overlay
└── hooks/
    └── useFramePreloader.ts # Preloads all 121 frames
public/
└── frames/                  # ← Your WebP frames go here
scripts/
└── extract-frames.sh        # Helper to unzip frames
```

---

## How it works

| Feature | Implementation |
|---------|---------------|
| Image sequence | 121 WebP frames preloaded as `HTMLImageElement[]` before the page shows |
| Canvas rendering | Cover-fit draw on a DPR-aware canvas; redraws only when frame index changes |
| Scroll scrub | `gsap.to({ index })` with `scrub: 0.5` and a ScrollTrigger pinned to the 400 vh section |
| Title fade | A separate ScrollTrigger ends at `30% top` of the section |
| Preload UI | Progress bar counts `onload` callbacks; fades out when all 121 images are ready |

---

## Build for production

```bash
npm run build
npm start
```
