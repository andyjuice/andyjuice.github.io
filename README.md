# Andy Juice — portfolio

Personal site for [Andy Juice](https://andyjuice.github.io/), built with **Vite**, **React**, and **TypeScript**.

## Develop

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # optional: serve dist/ locally
```

Production output is written to `dist/`. The build also copies `index.html` to `404.html` so React Router works on GitHub Pages.

## Deploy (GitHub Pages)

1. In the repository **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Merge to `master` — the workflow `.github/workflows/deploy.yml` builds and publishes `dist/`.

Static files (PDFs, images, audio, `CNAME`) live under `public/`.

## Legacy

The pre-React HTML/jQuery site is preserved in `legacy-index.html` for reference only.