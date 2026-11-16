import { useEffect } from "react"

interface SEOConfig {
  title: string
  description: string
  keywords?: string
  ogImage?: string
  ogType?: string
  canonical?: string
  noIndex?: boolean
}

const DEFAULT_OG_IMAGE = "https://pektus.co.uk/og-image.png"
const SITE_NAME = "Pektus"
const BASE_URL = "https://pektus.co.uk"

function setMeta(
  name: string,
  content: string,
  attr: "name" | "property" = "name",
) {
  let el = document.querySelector(
    `meta[${attr}="${name}"]`,
  ) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function setLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra
    ? `link[rel="${rel}"][as="${extra.as ?? ""}"]`
    : `link[rel="${rel}"]`
  let el = document.querySelector(selector) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", rel)
    if (extra) Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

export function preloadImage(href: string) {
  if (document.querySelector(`link[rel="preload"][href="${href}"]`)) return
  const el = document.createElement("link")
  el.rel = "preload"
  el.as = "image"
  el.href = href
  document.head.insertBefore(el, document.head.firstChild)
}

export function useSEO(config: SEOConfig) {
  useEffect(() => {
    const fullTitle = `${config.title} | ${SITE_NAME}`
    document.title = fullTitle

    // Core
    setMeta("description", config.description)
    if (config.keywords) setMeta("keywords", config.keywords)
    if (config.noIndex) setMeta("robots", "noindex,nofollow")
    else setMeta("robots", "index,follow")

    // Open Graph
    setMeta("og:title", fullTitle, "property")
    setMeta("og:description", config.description, "property")
    setMeta("og:image", config.ogImage || DEFAULT_OG_IMAGE, "property")
    setMeta("og:type", config.ogType || "website", "property")
    setMeta("og:site_name", SITE_NAME, "property")
    setMeta("og:url", config.canonical || BASE_URL, "property")

    // Twitter
    setMeta("twitter:card", "summary_large_image")
    setMeta("twitter:title", fullTitle)
    setMeta("twitter:description", config.description)
    setMeta("twitter:image", config.ogImage || DEFAULT_OG_IMAGE)
    setMeta("twitter:site", "@pektusimpact")

    // Canonical
    setLink("canonical", config.canonical || BASE_URL)
  }, [config.title, config.description, config.canonical])
}
