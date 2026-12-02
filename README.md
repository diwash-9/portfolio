# Devraj Khatiwada — Portfolio

A multi-page portfolio built with React, TypeScript, Tailwind CSS, and Vite. Live at [www.devrajkhatiwada.com.np](https://www.devrajkhatiwada.com.np).

## Local development

```bash
npm ci
npm run dev
```

## Scripts

| Command             | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                                 |
| `npm run build`     | Typecheck, build, then prerender every route in `dist/`    |
| `npm run preview`   | Preview the built site locally                            |
| `npm run typecheck` | Run TypeScript checks                                     |
| `npm run lint`      | Run ESLint                                                |
| `npm run test`      | Run Vitest                                                |

The build prerenders the routes listed in `public/sitemap.xml` with Puppeteer, so crawlers get fully rendered HTML for each page. Vercel's build image has no usable Chromium, so `vercel.json` sets `PRERENDER_SHELLS_ONLY=1`: each route gets a valid static shell with route-correct canonical/OG URLs instead, and React renders the full page in the browser. The SPA fallback handles any unknown route.

## Deploying to Vercel

Import this repository into Vercel. The settings are already in `vercel.json`:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm ci`

After the first deployment, add `devrajkhatiwada.com.np` under **Project → Settings → Domains**. For an apex domain, point an `A` record at `76.76.21.21`, and optionally add a `www` `CNAME` to `cname.vercel-dns.com`.
