# Git Recap

Your year on GitHub, turned into an interactive mobile story and shareable summary cards — no sign-in, no paywall, no watermark.

## Features

- **Two Story Templates (`Chroma` & `Zen`)**
  - **Chroma** (default): Bold, full-bleed color chapters with variable-width `Archivo` typography and GSAP animations.
  - **Zen**: Warm paper palette (`Plus Jakarta Sans` + `Newsreader`) with custom flat-editorial illustrations.
- **Full Year Breakdown**
  - Total commits, daily average, contribution heatmap, longest streak with dates, busiest month, top day of the week, all-time stars, and top languages.
- **Year-over-Year Comparison**
  - Compare your current year directly against the previous year (`vs 2025`) from the summary screen.
- **5 Customizable Share Cards**
  - Switch between **Chroma**, **Vinyl**, **Receipt**, **Poster**, and **Cover** card styles, each with 5 color themes.
- **Client-Side PNG Export**
  - Export clean high-res PNGs in `9:16` (Stories), `1:1` (Square), or `4:3` (Wide) directly in the browser.
- **No Login Required**
  - Enter any public GitHub username to generate their recap instantly.

## Architecture

- **Frontend (`recap`)**: React 19, TypeScript, Vite, GSAP (`gsap` + `@gsap/react`), `lucide-react`, and `html-to-image`.
- **Backend API**: Powered by [`github-contribution-chart`](https://github.com/arewageek/github-contribution-chart) (Cloudflare Worker) exposing:
  - `GET /api/recap?username=<login>&year=2026` — returns both current and previous year contribution calendars, stars, and language totals (uses GitHub GraphQL when `GITHUB_TOKEN` is set on the Worker, and automatically falls back to public GitHub endpoints when unset).
  - `GET /api/avatar?username=<login>` — CORS-enabled avatar proxy so client-side PNG card exports work cleanly across origins.

## Local Development

### 1. Start the backend Worker

Run [`github-contribution-chart`](https://github.com/arewageek/github-contribution-chart) locally on port `8787`:

```bash
cd ../chart
npm install
npm run dev
```

*(Optional: add a read-only `GITHUB_TOKEN` in `../chart/.dev.vars` to use GitHub GraphQL at 5,000 req/hr instead of the tokenless fallback.)*

### 2. Start the frontend

```bash
bun install
bun run dev
```

Vite proxies `/api/*` to `http://127.0.0.1:8787` automatically during `bun run dev`.

## Environment Variables

| Variable | Required in Prod | Description |
| --- | --- | --- |
| `VITE_API_BASE` | **Yes** | Base URL of your deployed `github-contribution-chart` Worker (e.g. `https://gitchart.arewa.live`). Leave empty in local dev to use the Vite proxy. |
| `VITE_GITHUB_REPO_URL` | No | Overrides the GitHub repository URL used by the "Star on GitHub" buttons. Defaults to `https://github.com/arewageek/git-recap`. |

## Production Build & Deploy

1. **Deploy the backend Worker**:
   ```bash
   cd ../chart
   npx wrangler secret put GITHUB_TOKEN   # optional, recommended for 5,000 req/hr
   npm run deploy
   ```
2. **Build and deploy the frontend**:
   ```bash
   VITE_API_BASE=https://gitchart.arewa.live bun run build
   ```
   Deploy the generated `dist/` folder to Cloudflare Pages, Vercel, Netlify, or any static host (remember to set `VITE_API_BASE` in your host's build environment variables).

## Scripts

```bash
bun run dev       # Start Vite dev server
bun run build     # Type-check and build production bundle
bun run lint      # Run oxlint
bun run preview   # Preview production build locally
```

## Support

If you enjoyed your recap, consider leaving a star on [GitHub](https://github.com/arewageek/git-recap) — it helps more developers find the project.
