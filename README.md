# Vyral Landing

Premium, minimalist static marketing website for Vyral — a technical strategy and execution partner.

## Prerequisites

- Node.js 20+
- npm (or pnpm/yarn)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173/landing/](http://localhost:5173/landing/) (or the URL Vite displays) to view the site locally. The `/landing/` path mirrors the GitHub Pages base path.

## Build

```bash
npm run build
```

Outputs to the `dist/` directory.

## Deploy to GitHub Pages

1. Ensure `homepage` in `package.json` matches your GitHub Pages URL (e.g. `https://<user-or-org>.github.io/landing/`).

2. Run:
   ```bash
   npm run deploy
   ```
   This builds the site and pushes the `dist/` contents to the `gh-pages` branch.

3. In your GitHub repo: **Settings → Pages** → set Source to **Deploy from a branch**, Branch to **gh-pages**, and root folder to `/` (root).

## Project Structure

- `src/components/layout/` — Nav, Footer
- `src/components/sections/` — Home page sections (Hero, Problem, Model, etc.)
- `src/components/ui/` — shadcn-style Button, Card
- `src/pages/` — Home, Projects, Team
- `public/` — Static assets, favicon

## Analytics

To add analytics (e.g. Google Analytics), uncomment and configure the placeholder in `src/main.tsx`:

```ts
// window.gtag?.('config', 'G-XXXXXXXXXX');
```

## Placeholders

- **og-image.png** — Add a 1200×630 image to `public/` for Open Graph social sharing. Update the absolute URL in `index.html` if your domain differs.
- **approach.pdf** — Add a PDF to `public/` for "Download Our Approach", or update the footer link to an external URL.
- **Schedule a Strategy Call** — Update `SCHEDULE_URL` in `Nav.tsx` and `Footer.tsx` to your Calendly (or similar) link.

## Tech Stack

- Vite 6 + React 19 + TypeScript 5
- Tailwind CSS v4
- React Router v7 (HashRouter for GitHub Pages)
- shadcn/ui components (Button, Card)
