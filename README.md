# Diya Kotru — Portfolio

A code-editor / terminal themed personal portfolio built with React + Vite.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`, which you can deploy anywhere
(Vercel, Netlify, GitHub Pages, Render, etc).

## Project structure

```
diya-portfolio/
├── public/
│   └── Diya_Kotru_Resume.pdf   ← swap this out to update the downloadable resume
├── src/
│   ├── Portfolio.jsx           ← the entire site (all sections + styles)
│   ├── main.jsx                ← React entry point
│   └── index.css               ← minimal global reset
├── index.html
├── package.json
└── vite.config.js
```

## Things to personalize before deploying

Open `src/Portfolio.jsx` and update:

- **Social links** — GitHub, LinkedIn, and LeetCode URLs are placeholders (`#` / `github.com`). Search for `href="#"` and `href="https://github.com"` etc.
- **Project links** — each project card has a `github` and `live` link in the `PROJECTS` array near the top of the file — currently placeholders.
- **Resume file** — replace `public/Diya_Kotru_Resume.pdf` with an updated version any time; the filename must stay the same, or update the `href` inside the `downloadResume` function to match.

## Dependencies

- [React](https://react.dev/) 18
- [Vite](https://vitejs.dev/) 5
- [lucide-react](https://lucide.dev/) for icons

## Fonts

Uses **JetBrains Mono** and **Inter**, loaded via Google Fonts `@import` inside `Portfolio.jsx`. No extra setup needed — just requires an internet connection when the site loads.
