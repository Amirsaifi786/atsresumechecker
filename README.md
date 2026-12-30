<<<<<<< HEAD
# ResumeSignal · ATS compatibility checker

A browser-only React app for checking common resume parsing and readability signals. It supports PDF and DOCX, optional job description comparison, prioritized suggestions, dark mode, and a downloadable PDF report. Resume contents stay in the browser; no server or paid API is used.

## Setup

```bash
npm create vite@latest atscheck -- --template react
cd atscheck
npm install
npm install react@18 react-dom@18 react-router-dom@6 pdfjs-dist mammoth jspdf lucide-react
npm install -D tailwindcss@3 postcss autoprefixer vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
npx tailwindcss init -p
npm run dev
```

This repository already contains the configured app. From its folder, run `npm install`, then `npm run dev`. The Vite dev server prints the local URL.

## Commands

- `npm run dev` — start local development
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview that build
- `npm test` — run the scoring tests
- `npm run test:watch` — run tests in watch mode

## How scoring works

The score is a weighted rollup of visible checks in `src/lib/scoring/`. The weights live in `src/lib/weights.js`. When a job description is omitted, its 25% is distributed proportionally across the remaining categories and the keyword category is left out. Keyword matching normalizes case and punctuation and recognizes the aliases in `synonyms.json`.

This is an **ATS compatibility score**, not a hiring prediction. Real ATS products use different parsing and ranking rules and have no universal score. A high score does not guarantee an interview. DOCX raw-text extraction does not provide a reliable page count, so the page-count check is shown as unknown for DOCX.

PDF parsing uses `pdfjs-dist`; a PDF with little or no text produces a scanned/image-only warning because text-based ATS parsing cannot read its content. DOCX parsing uses Mammoth. Everything is processed locally in the browser.

## Project layout

```text
src/
  components/        Upload, score gauge, category bars, checks, keyword chips, fixes, extracted text
  lib/
    scoring/         One module per scoring rule
    parsePdf.js
    parseDocx.js
    detectSections.js
    extractKeywords.js
    synonyms.json
    skills.json
    weights.js
    buildSuggestions.js
    scoreResume.js
  test/              Vitest setup
```

## Privacy

The app does not include a backend, analytics, or API upload. Selected files are read with browser APIs and are not sent anywhere. Fonts are loaded from Google Fonts; use local fonts if the app must make no external requests at all.
=======
# atsresumechecker
>>>>>>> 5c76cc510add88ffde3609e535bf06c9fbdc7b50
