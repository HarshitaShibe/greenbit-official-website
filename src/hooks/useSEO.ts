import { useEffect } from "react";

/**
 * Shared SEO hook for GreenBit pages.
 * Use ONCE per route-level page (Home, Products, About, Industries, Careers, Connect…) —
 * never inside section/child components, or the <title>/meta tags will fight each other.
 *
 * Example:
 *   useSEO({
 *     title: "About Us | Greenbit",
 *     description: "…",
 *     path: "/about",
 *     keywords: "greenbit, …",
 *     jsonLd: { "@context": "https://schema.org", "@type": "AboutPage", … },
 *   });
 */

const SITE_URL = "https://greenbitsolutions.in";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

export interface SEOConfig {
  title: string;
  description: string;
  /** Route path, e.g. "/about" — used for canonical + og:url. Falls back to current URL. */
  path?: string;
  keywords?: string;
  /** Absolute or site-relative ("/share.png"). Defaults to the logo. */
  image?: string;
  /** og:type — "website" (default), "article", etc. */
  type?: string;
  /** Optional JSON-LD structured data object. */
  jsonLd?: Record<string, unknown>;
}

function toAbsolute(url: string): string {
  if (/^https?:\/\//.test(url)) return url;
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function useSEO(config: SEOConfig) {
  const {
    title,
    description,
    path,
    keywords,
    image = DEFAULT_IMAGE,
    type = "website",
    jsonLd,
  } = config;

  // Stringify JSON-LD so the effect deps stay stable across renders.
  const ldString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    const canonicalUrl = path
      ? `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`
      : (typeof window !== "undefined" ? window.location.href : SITE_URL);
    const img = toAbsolute(image);

    const upsert = (attr: "name" | "property", key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      const createdNow = !el;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      const prev = el.getAttribute("content");
      el.setAttribute("content", content);
      return { el, createdNow, prev };
    };

    const entries = [
      upsert("name", "description", description),
      upsert("name", "robots", "index, follow"),
      upsert("property", "og:title", title),
      upsert("property", "og:description", description),
      upsert("property", "og:type", type),
      upsert("property", "og:url", canonicalUrl),
      upsert("property", "og:image", img),
      upsert("name", "twitter:card", "summary_large_image"),
      upsert("name", "twitter:title", title),
      upsert("name", "twitter:description", description),
      upsert("name", "twitter:image", img),
      upsert("name", "viewport", "width=device-width, initial-scale=1, viewport-fit=cover"),
    ];
    if (keywords) entries.push(upsert("name", "keywords", keywords));

    // canonical link
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalCreated = !canonical;
    const prevHref = canonical?.getAttribute("href") ?? null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // JSON-LD structured data
    let ldEl: HTMLScriptElement | null = null;
    if (ldString) {
      ldEl = document.createElement("script");
      ldEl.type = "application/ld+json";
      ldEl.text = ldString;
      document.head.appendChild(ldEl);
    }

    return () => {
      document.title = prevTitle;
      entries.forEach(({ el, createdNow, prev }) => {
        if (createdNow) el.remove();
        else if (prev !== null) el.setAttribute("content", prev);
      });
      if (canonicalCreated) canonical?.remove();
      else if (prevHref !== null) canonical?.setAttribute("href", prevHref);
      ldEl?.remove();
    };
  }, [title, description, path, keywords, image, type, ldString]);
}

export default useSEO;