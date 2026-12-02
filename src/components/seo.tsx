import { useEffect } from "react"

const BASE_URL = "https://www.devrajkhatiwada.com.np"
const STRUCTURED_DATA_ID = "structured-data"

type MetaAttr = "name" | "property"

function upsertMeta(attr: MetaAttr, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  )
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", "canonical")
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

/**
 * Updates the document head for each route. Values are written onto the static
 * tags already present in index.html (rather than rendered as new React tags)
 * so crawlers that do not execute JavaScript still get sensible defaults and
 * no duplicate <title>/<meta> elements are created.
 */
export function Seo({
  title,
  description,
  path = "/",
  ogImage = "/og.png",
  ogType = "website",
  noindex = false,
  jsonLd,
}: {
  title: string
  description: string
  path?: string
  /** Path to a social preview image, e.g. "/og/projects.png". */
  ogImage?: string
  ogType?: "website" | "article" | "profile"
  /** Ask crawlers not to index a page, such as the 404 screen. */
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null

  useEffect(() => {
    const url = `${BASE_URL}${path}`
    const image = `${BASE_URL}${ogImage}`
    document.title = title
    upsertMeta("name", "description", description)
    upsertMeta("name", "author", "Devraj Khatiwada")
    upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow")
    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:type", ogType)
    upsertMeta("property", "og:url", url)
    upsertMeta("property", "og:image", image)
    upsertMeta("property", "og:image:alt", title)
    upsertMeta("property", "og:site_name", "Devraj Khatiwada")
    upsertMeta("name", "twitter:card", "summary_large_image")
    upsertMeta("name", "twitter:title", title)
    upsertMeta("name", "twitter:description", description)
    upsertMeta("name", "twitter:image", image)
    upsertCanonical(url)
  }, [title, description, path, ogImage, ogType, noindex])

  useEffect(() => {
    let el = document.getElementById(
      STRUCTURED_DATA_ID
    ) as HTMLScriptElement | null

    if (!serializedJsonLd) {
      el?.remove()
      return
    }

    if (!el) {
      el = document.createElement("script")
      el.type = "application/ld+json"
      el.id = STRUCTURED_DATA_ID
      document.head.appendChild(el)
    }
    el.textContent = serializedJsonLd

    return () => {
      el?.remove()
    }
  }, [serializedJsonLd])

  return null
}
