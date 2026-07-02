import { useEffect } from "react";
import { Link } from "react-router-dom";
import AmbientField from "./AmbientField";
import Reveal from "./Reveal";
import { COLOR } from "./system";
import { getProduct } from "../../../data/products";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";
const SITE_URL = "https://greenbitsolutions.in";

/* ─── Optional per-product content types ─────────────────────────────────── */
type ProductMeta = { industry: string; platform: string; deployment: string; category: string };
type PSIItem = { label: string; body: string };
type ExtendedProduct = NonNullable<ReturnType<typeof getProduct>> & {
  meta?: ProductMeta;
  psi?: PSIItem[];
};

/* ─── Snapshot spec icons (by label) ─────────────────────────────────────── */
function SpecIcon({ label }: { label: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (label) {
    case "Industry":
      return (<svg {...common}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" /><path d="M2 22h20" /><path d="M10 6h4M10 10h4M10 14h4" /></svg>);
    case "Platform":
      return (<svg {...common}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>);
    case "Deployment":
      return (<svg {...common}><path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.5A4 4 0 0 0 6 19h11.5Z" /></svg>);
    default: // Category
      return (<svg {...common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>);
  }
}

/* ─── Section wrapper — continuous flow, hairline-separated ───────────────── */
function FlowSection({
  id, children, divided = true,
}: {
  id: string; children: React.ReactNode; divided?: boolean;
}) {
  return (
    <section
      id={id}
      className="py-12 sm:py-16"
      style={{
        scrollMarginTop: 120,
        borderTop: divided ? `1px solid ${COLOR.border}` : undefined,
      }}
    >
      {children}
    </section>
  );
}

/* ─── Restrained section heading ──────────────────────────────────────────── */
function SectionHeading({ kicker, title, body }: { kicker?: string; title: string; body?: string }) {
  return (
    <div>
      {kicker && (
        <span
          className="block uppercase"
          style={{
            fontFamily: JAKARTA, fontSize: "0.64rem", fontWeight: 600,
            letterSpacing: "0.16em", color: "var(--pd-accent)", marginBottom: "0.7rem",
          }}
        >
          {kicker}
        </span>
      )}
      <h2
        style={{
          fontFamily: JAKARTA, fontWeight: 700,
          fontSize: "clamp(1.55rem, 3vw, 2.2rem)",
          letterSpacing: "-0.03em", lineHeight: 1.15, color: COLOR.text,
        }}
      >
        {title}
      </h2>
      {body && (
        <p
          className="mt-3 max-w-[52ch]"
          style={{
            fontFamily: JAKARTA, fontWeight: 400, fontSize: "0.98rem",
            lineHeight: 1.75, color: COLOR.textMuted,
          }}
        >
          {body}
        </p>
      )}
    </div>
  );
}

/* ─── SEO helper ──────────────────────────────────────────────────────────── */
function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function ProductDetail({ slug }: { slug: string }) {
  const product = getProduct(slug) as ExtendedProduct | undefined;
  const accent = COLOR.primary;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  /* SEO / metadata — per-product, single source for all three pages */
  useEffect(() => {
    if (!product) {
      document.title = "Product Not Found | Greenbit Solutions";
      return;
    }
    const prevTitle = document.title;
    const title = `${product.name} | Greenbit Solutions`;
    const description = (product.positioning ?? "").replace(/\s+/g, " ").trim().slice(0, 155);
    const canonicalUrl = `${SITE_URL}/products/${product.slug}`;
    const image = `${SITE_URL}/logo.png`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", [product.name, product.category, "Greenbit Solutions", ...product.tech].join(", "));
    upsertMeta("name", "robots", "index, follow");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", image);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    document.getElementById("product-jsonld")?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "product-jsonld";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: product.name,
      description,
      applicationCategory: product.category,
      operatingSystem: "Web",
      url: canonicalUrl,
      offers: { "@type": "Offer", availability: "https://schema.org/PreOrder" },
      publisher: {
        "@type": "Organization",
        name: "Greenbit Solutions",
        url: SITE_URL,
        logo: image,
      },
    });
    document.head.appendChild(ld);

    return () => {
      document.title = prevTitle;
      document.getElementById("product-jsonld")?.remove();
    };
  }, [product]);

  const BackButton = (
    <Link
      to="/"
      state={{ scrollTo: product ? `${product.slug}` : "products" }}
      aria-label="Back to products"
      title="Back to products"
      className="group fixed top-6 left-6 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full transition hover:brightness-105"
      style={{
        color: COLOR.text,
        background: COLOR.surface,
        border: `1px solid ${COLOR.border}`, boxShadow: "0 6px 20px -14px rgba(17,33,24,0.25)",
      }}
    >
      <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden
      >
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
    </Link>
  );

  /* ── 404 ── */
  if (!product) {
    return (
      <main className="relative isolate min-h-screen overflow-hidden" style={{ background: COLOR.bg, color: COLOR.text }}>
        <AmbientField />
        {BackButton}
        <div className="relative z-10 mx-auto max-w-3xl px-6 pt-40 text-center">
          <h1 style={{ fontFamily: JAKARTA, fontWeight: 700, fontSize: "2rem", color: COLOR.text }}>Product not found</h1>
        </div>
      </main>
    );
  }

  const meta: ProductMeta = product.meta ?? {
    industry: product.category ?? "—", platform: "Web Application", deployment: "Cloud Based", category: product.category ?? "—",
  };
  const psi: PSIItem[] = product.psi ?? [];
  const trust: string[] = product.trust && product.trust.length > 0
    ? product.trust
    : [`Purpose-built for ${meta.industry}`, `${meta.deployment} architecture`, "Designed for real-world deployment"];
  const specs: [string, string][] = [
    ["Industry", meta.industry],
    ["Platform", meta.platform],
    ["Deployment", meta.deployment],
    ["Category", meta.category],
  ];

  return (
    <main
      className="relative isolate min-h-screen overflow-hidden"
      style={{ background: COLOR.bg, color: COLOR.text, ["--pd-accent" as string]: accent }}
    >
      <AmbientField />
      {BackButton}

      <style>{`
        .pd-snap { transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease; }
        .pd-snap:hover { transform: translateY(-3px); box-shadow: 0 18px 44px -30px rgba(17,33,24,.45); }
        .pd-cap { transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease, border-color .3s ease; }
        .pd-cap:hover { transform: translateY(-3px); box-shadow: 0 18px 44px -30px rgba(17,33,24,.4); border-color: var(--pd-accent) !important; }
        .pd-row { transition: transform .25s ease; }
        .pd-row:hover { transform: translateX(4px); }
      `}</style>

      {/* ═══════════════ HERO ═══════════════ */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 pb-4 sm:px-10 sm:pt-28">
        <section id="overview" className="text-center" style={{ scrollMarginTop: 120 }}>
          <Reveal delay={70}>
            <h1
              className="mx-auto mt-4 max-w-[20ch]"
              style={{ fontFamily: JAKARTA, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.06, color: COLOR.text, fontSize: "clamp(2rem, 4.2vw, 3.4rem)" }}
            >
              {product.name}
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p
              className="mx-auto mt-6 max-w-[65ch]"
              style={{ fontFamily: JAKARTA, fontWeight: 400, lineHeight: 1.7, color: COLOR.textMuted, fontSize: "clamp(0.92rem, 1.1vw, 1.02rem)",textAlign: "justify",textAlignLast: "center" }}
            >
              {product.positioning}
            </p>
          </Reveal>

          {/* Hero CTA */}
          <Reveal delay={160}>
            <div className="mt-8 flex items-center justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm transition hover:brightness-105"
                style={{ fontFamily: JAKARTA, fontWeight: 600, background: accent, color: "#FFFFFF" }}
              >
                Book a Demo
              </Link>
            </div>
          </Reveal>
        </section>
      </div>

      {/* ═══════════════ CONTENT — continuous editorial flow ═══════════════ */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-20 sm:px-10 sm:pb-28">

        {/* ── Product Snapshot ── */}
        <FlowSection id="snapshot" divided={false}>
          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="pd-snap rounded-2xl p-5"
                  style={{
                    background: COLOR.surface,
                    border: `1px solid ${COLOR.border}`,
                    boxShadow: "0 12px 30px -24px rgba(17,33,24,0.18)",
                  }}
                >
                  <span
                    className="mb-4 inline-flex items-center justify-center rounded-xl"
                    style={{ width: 38, height: 38, background: `${accent}1A`, color: accent }}
                    aria-hidden
                  >
                    <SpecIcon label={label} />
                  </span>
                  <span className="block uppercase" style={{ fontFamily: JAKARTA, fontSize: "0.58rem", fontWeight: 600, letterSpacing: "0.15em", color: COLOR.textMuted, marginBottom: "0.4rem" }}>
                    {label}
                  </span>
                  <span style={{ fontFamily: JAKARTA, fontWeight: 700, fontSize: "0.98rem", letterSpacing: "-0.015em", color: COLOR.text, lineHeight: 1.3 }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </FlowSection>

        {/* ── Problem → Solution → Outcome (editorial narrative) ── */}
        {psi.length > 0 && (
          <FlowSection id="story">
            <Reveal>
              <SectionHeading title="From challenge to outcome" />
            </Reveal>
            <div className="mt-9">
              {psi.map((item, i) => (
                <Reveal key={item.label} delay={60 + i * 60}>
                  <div className="grid grid-cols-[auto_1fr] gap-5 sm:gap-7">
                    {/* number rail + connector */}
                    <div className="flex flex-col items-center">
                      <span
                        className="flex shrink-0 items-center justify-center rounded-full"
                        style={{
                          width: 40, height: 40, border: `1.5px solid ${accent}`,
                          color: accent, fontFamily: JAKARTA, fontWeight: 700, fontSize: "0.8rem",
                          background: COLOR.surface,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {i < psi.length - 1 && (
                        <span className="my-2 w-px flex-1" style={{ minHeight: 36, background: `linear-gradient(${accent}, transparent)`, opacity: 0.4 }} aria-hidden />
                      )}
                    </div>
                    {/* content */}
                    <div className={i < psi.length - 1 ? "pb-9" : ""}>
                      <h3 style={{ fontFamily: JAKARTA, fontWeight: 700, fontSize: "1.18rem", letterSpacing: "-0.02em", color: COLOR.text, marginBottom: "0.5rem" }}>
                        {item.label}
                      </h3>
                      <p style={{ fontFamily: JAKARTA, fontWeight: 400, fontSize: "0.97rem", lineHeight: 1.8, color: COLOR.textMuted, maxWidth: "60ch", textAlign: "justify" }}>
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </FlowSection>
        )}

        {/* ── Capabilities (premium 2-col grid) ── */}
        <FlowSection id="capabilities">
          <Reveal>
            <SectionHeading
              title="What it enables"
              
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {product.capabilities.map((c, i) => (
              <Reveal key={c} delay={40 + i * 40}>
                <div
                  className="pd-cap flex h-full items-start gap-4 rounded-2xl p-5"
                  style={{
                    background: COLOR.surface,
                    border: `1px solid ${COLOR.border}`,
                    boxShadow: "0 12px 30px -24px rgba(17,33,24,0.16)",
                  }}
                >
                  <span style={{ fontFamily: JAKARTA, fontWeight: 700, fontSize: "0.72rem", color: accent, letterSpacing: "0.04em", marginTop: 2 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontFamily: JAKARTA, fontWeight: 500, fontSize: "0.95rem", lineHeight: 1.55, color: COLOR.text }}>
                    {c}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </FlowSection>

        {/* ── Technology (unified card: stack + foundations) ── */}
        <FlowSection id="technology">
          <Reveal>
            <SectionHeading title="How it's built" />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 mx-auto max-w-[64rem]">
              <div
                className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-9 rounded-[28px] p-7 sm:p-9"
                style={{
                  background:COLOR.surface,
                 
                  border: `1px solid ${COLOR.border}`,
                  boxShadow: "0 12px 30px -24px rgba(17,33,24,0.16)",
                }}
              >
                {/* Tech stack */}
                <div>
                  <span
                    className="block uppercase"
                    style={{
                      fontFamily: JAKARTA, fontSize: "0.58rem", fontWeight: 600,
                      letterSpacing: "0.18em", color: COLOR.textMuted, marginBottom: "1rem",
                    }}
                  >
                    Technology Stack
                  </span>
                  <ul className="space-y-3.5">
                    {product.tech.map((t) => (
                      <li key={t} className="pd-row flex items-start gap-3">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{ background: `${accent}15` }}
                          aria-hidden
                        >
                          <span className="block h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                        </span>
                        <span style={{ fontFamily: JAKARTA, fontWeight: 400, color: COLOR.textMuted, fontSize: "0.92rem", lineHeight: 1.6 }}>
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Foundations / trust */}
                {trust.length > 0 && (
                  <div className="mt-8 sm:mt-0">
                    <span
                      className="block uppercase"
                      style={{
                        fontFamily: JAKARTA, fontSize: "0.58rem", fontWeight: 600,
                        letterSpacing: "0.18em", color: COLOR.textMuted, marginBottom: "1rem",
                      }}
                    >
                      Foundations
                    </span>
                    <ul className="space-y-3.5">
                      {trust.map((t) => (
                        <li key={t} className="pd-row flex items-start gap-3">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ background: `${accent}15` }}
                            aria-hidden
                          >
                            <span className="block h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                          </span>
                          <span style={{ fontFamily: JAKARTA, fontWeight: 400, color: COLOR.textMuted, fontSize: "0.92rem", lineHeight: 1.6 }}>
                            {t}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </FlowSection>
      </div>
    </main>
  );
}