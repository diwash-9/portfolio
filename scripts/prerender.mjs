// Prerenders every route listed in dist/sitemap.xml into a real HTML file so
// crawlers (and JS-less clients) get fully rendered content instead of an empty
// SPA shell.
//
// How it works:
//   1. Vite's preview server serves the freshly built dist/ with SPA fallback.
//   2. A headless browser visits each route, lets React render, and we snapshot
//      the resulting document (including the <head> tags the Seo component sets).
//   3. Each snapshot is written to dist/<route>/index.html.
//
// The inline scripts in index.html still run first, so the app boots and takes
// over normally; the snapshots only improve the first byte that crawlers see.
//
// When no browser can be launched (e.g. Vercel's build image), or when
// PRERENDER_SHELLS_ONLY=1, we write route-specific copies of the built index.html
// instead. React still renders the real page; crawlers get a valid shell.

import { mkdir, readFile, writeFile } from "node:fs/promises"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { preview } from "vite"
import puppeteer from "puppeteer"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outDir = path.join(root, "dist")

const LAUNCH_ARGS = [
  "--no-sandbox",
  "--disable-setuid-sandbox",
  "--disable-dev-shm-usage",
]

function log(...args) {
  console.log("[prerender]", ...args)
}

/** Find a system Chrome to fall back on if Puppeteer's own is unavailable. */
function systemBrowser() {
  const explicit =
    process.env.PUPPETEER_EXECUTABLE_PATH || process.env.CHROME_PATH
  if (explicit && existsSync(explicit)) return explicit

  const candidates = [
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }
  return undefined
}

async function launchBrowser() {
  try {
    return await puppeteer.launch({ args: LAUNCH_ARGS })
  } catch (err) {
    const fallback = systemBrowser()
    if (!fallback) throw err
    log(`bundled browser unavailable, falling back to ${fallback}`)
    return await puppeteer.launch({
      args: LAUNCH_ARGS,
      executablePath: fallback,
    })
  }
}

async function readRoutes() {
  const sitemap = await readFile(path.join(outDir, "sitemap.xml"), "utf8")
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const urlsByRoute = new Map(locs.map((loc) => [new URL(loc).pathname, loc]))
  // Keep order stable and drop duplicates.
  const routes = [...new Set(urlsByRoute.keys())]
  return { routes, urlsByRoute }
}

function outputFileFor(route) {
  if (route === "/") return path.join(outDir, "index.html")
  const clean = route.replace(/^\/+/, "").replace(/\/+$/, "")
  return path.join(outDir, clean, "index.html")
}

/** Per-route metadata for the static shell fallback (no browser required). */
const ROUTE_META = {
  "/": {
    title: "Devraj Khatiwada — Computer Science, Software, Teaching",
    description:
      "Devraj Khatiwada is a B.Sc. CSIT student at Tribhuvan University, builder of Bidhan, Matchday, and CheckAnything, and founder of Digital Nomad Academy.",
    image: "/og.png",
    type: "website",
  },
  "/projects": {
    title: "Projects — Devraj Khatiwada",
    description:
      "Bidhan, Matchday, and CheckAnything: web applications Devraj Khatiwada has carried from idea to something people use.",
    image: "/og/projects.png",
    type: "website",
  },
  "/projects/bidhan": {
    title: "Bidhan — Devraj Khatiwada",
    description:
      "The Constitution of Nepal, rebuilt as lessons you can finish.",
    image: "/og/bidhan.png",
    type: "article",
  },
  "/projects/matchday": {
    title: "Matchday — Devraj Khatiwada",
    description: "Tournament operations, from the draw to the certificates.",
    image: "/og/matchday.png",
    type: "article",
  },
  "/projects/checkanything": {
    title: "CheckAnything — Devraj Khatiwada",
    description: "One converter that gets Nepali land units right.",
    image: "/og/checkanything.png",
    type: "article",
  },
  "/writing": {
    title: "Writing — Devraj Khatiwada",
    description:
      "Notes and experiments on software, data, and computer science education by Devraj Khatiwada.",
    image: "/og/writing.png",
    type: "website",
  },
  "/teaching": {
    title: "Teaching — Devraj Khatiwada",
    description:
      "Video lectures for CSIT, BCA, BIM, and engineering students through Digital Nomad Academy.",
    image: "/og/teaching.png",
    type: "website",
  },
  "/tools": {
    title: "Tools — Devraj Khatiwada",
    description:
      "Small, dependency-light utilities for the Omarchy Linux desktop: bsdate, minimize, and ytmp3.",
    image: "/og/tools.png",
    type: "website",
  },
  "/archive": {
    title: "Archive — Devraj Khatiwada",
    description:
      "Coursework, games, and utilities: everything else Devraj Khatiwada has built, searchable.",
    image: "/og/archive.png",
    type: "website",
  },
  "/credentials": {
    title: "Credentials — Devraj Khatiwada",
    description:
      "Certificates, hackathons, workshops, and recognitions earned by Devraj Khatiwada, with the originals to view.",
    image: "/og/credentials.png",
    type: "website",
  },
  "/about": {
    title: "About — Devraj Khatiwada",
    description:
      "Devraj Khatiwada is a B.Sc. CSIT student at Tribhuvan University, a full-stack developer, and the founder of Digital Nomad Academy.",
    image: "/og/about.png",
    type: "profile",
  },
}

const SITE_ORIGIN = "https://www.devrajkhatiwada.com.np"

function replaceTag(html, attr, key, value) {
  const pattern = new RegExp(
    `(<meta\\s+${attr}="${key}"[^>]*content=")[^"]*(")`
  )
  return html.replace(pattern, `$1${value}$2`)
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

/** Give each static shell the canonical/OG URL and page metadata for its route. */
function shellForRoute(shell, url) {
  const route = new URL(url).pathname
  const meta = ROUTE_META[route]
  const canonical = `<link rel="canonical" href="${url}">`
  let html = shell
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href="[^"]*"[^>]*>/, canonical)
  } else {
    html = html.replace("</head>", `    ${canonical}\n  </head>`)
  }
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*("[^>]*>)/,
    `$1${url}$2`
  )

  if (!meta) return html

  const image = `${SITE_ORIGIN}${meta.image}`
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(meta.title)}</title>`
  )
  html = replaceTag(html, "name", "description", escapeHtml(meta.description))
  html = replaceTag(html, "property", "og:title", escapeHtml(meta.title))
  html = replaceTag(
    html,
    "property",
    "og:description",
    escapeHtml(meta.description)
  )
  html = replaceTag(html, "property", "og:type", meta.type)
  html = replaceTag(html, "property", "og:image", image)
  html = replaceTag(html, "property", "og:image:alt", escapeHtml(meta.title))
  html = replaceTag(html, "name", "twitter:title", escapeHtml(meta.title))
  html = replaceTag(
    html,
    "name",
    "twitter:description",
    escapeHtml(meta.description)
  )
  html = replaceTag(html, "name", "twitter:image", image)
  return html
}

/**
 * Fallback for build environments (like Vercel) where Chromium cannot launch.
 * React still renders the real page in the browser; these files just give
 * crawlers a valid document and route-correct metadata for every URL.
 */
async function writeShells(routes, urlsByRoute) {
  const shell = await readFile(path.join(outDir, "index.html"), "utf8")
  for (const route of routes) {
    const file = outputFileFor(route)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, shellForRoute(shell, urlsByRoute.get(route)), "utf8")
    log(`wrote ${path.relative(root, file)} (static shell)`)
  }
  log(`done: ${routes.length} pages (static shell fallback)`)
}

async function main() {
  const { routes, urlsByRoute } = await readRoutes()
  log(`routes: ${routes.join(", ")}`)

  if (process.env.PRERENDER_SHELLS_ONLY === "1") {
    log("PRERENDER_SHELLS_ONLY=1, skipping browser")
    await writeShells(routes, urlsByRoute)
    return
  }

  const server = await preview({
    root,
    preview: { port: 4321, strictPort: true, host: "127.0.0.1" },
    logLevel: "warn",
  })
  const origin =
    server.resolvedUrls?.local?.[0]?.replace(/\/$/, "") ??
    "http://127.0.0.1:4321"

  let browser
  try {
    browser = await launchBrowser()
  } catch (err) {
    const firstLine = String(err).split("\n")[0]
    log(`browser unavailable (${firstLine}); writing static shells instead`)
    await server.close()
    await writeShells(routes, urlsByRoute)
    return
  }

  const snapshots = new Map()

  try {
    for (const route of routes) {
      const page = await browser.newPage()
      await page.setViewport({ width: 1280, height: 900 })

      const problems = []
      page.on("pageerror", (err) => problems.push(String(err)))
      page.on("console", (msg) => {
        if (msg.type() === "error") problems.push(msg.text())
      })

      const url = `${origin}${route}`
      await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 })
      // Wait until React has mounted something into the root container.
      await page.waitForSelector("#root > *", { timeout: 20_000 })

      const html = await page.evaluate(
        () => `<!doctype html>\n${document.documentElement.outerHTML}`
      )

      if (html.length < 500) {
        throw new Error(`Suspiciously small snapshot for ${route}`)
      }

      snapshots.set(route, html)
      await page.close()

      if (problems.length) {
        log(`  warning on ${route}: ${problems.slice(0, 3).join(" | ")}`)
      }
    }
  } finally {
    await browser.close()
    await server.close()
  }

  for (const [route, html] of snapshots) {
    const file = outputFileFor(route)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, html, "utf8")
    log(
      `wrote ${path.relative(root, file)} (${(html.length / 1024).toFixed(1)} kB)`
    )
  }

  log(`done: ${snapshots.size} pages prerendered`)
}

main().catch((err) => {
  console.error("[prerender] failed:", err)
  process.exitCode = 1
})
