"use client";

import { useState } from "react";
import type { ReactNode, CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import ImpactSection from "../components/sections/products/ImpactSection";
import ProductGallery from "../components/sections/products/ProductGallery";
import ProductsCTA from "../components/sections/products/ProductsCTA";
import { useSEO } from "../hooks/useSEO";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const J = "'Plus Jakarta Sans', sans-serif";

const INK       = "#112118";
const INK_MUTED = "rgba(17,33,24,0.72)";
const PRIMARY   = "#2F7A5D";
const ACCENT_LT = "#4AAD80";
const CREAM     = "#F4F6F1";

const SAGE = { lightest: "#E4EEE2", light: "#D3DED4", mid: "#C6D5C7", deep: "#BCD0C0" };
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CONTAINER = "mx-auto max-w-7xl px-6 sm:px-10 lg:px-16";

/* ─── SEO config (uses the shared useSEO hook) ────────────────────────────── */
const INDUSTRIES_SEO = {
  title: "Industries | Greenbit Solutions",
  description:
    "Greenbit builds research-driven intelligent systems for healthcare, education technology, legal, fintech, energy & utilities and agriculture — applying AI, machine learning, analytics, computer vision and IoT to real-world problems.",
  path: "/industries",
  keywords:
    "Greenbit industries, AI for healthcare, education technology, accreditation systems, legal document intelligence, fintech risk analytics, energy utilities AI, smart agriculture IoT, machine learning, computer vision, predictive systems, intelligent infrastructure",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Industries | Greenbit Solutions",
    url: "https://greenbitsolutions.in/industries",
    description:
      "Greenbit builds research-driven intelligent systems across healthcare, education, legal, fintech, energy and agriculture.",
    about: {
      "@type": "Organization",
      name: "Greenbit Solutions",
      url: "https://greenbitsolutions.in",
      logo: "https://greenbitsolutions.in/logo.png",
      email: "info@greenbitsolutions.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: "196G, Second Floor, F-Block, Sector 57",
        addressLocality: "Gurugram",
        addressRegion: "Haryana",
        postalCode: "122001",
        addressCountry: "IN",},
      knowsAbout: [
        "Healthcare", "Education Technology", "Legal", "FinTech",
        "Energy & Utilities", "Agriculture", "Artificial Intelligence",
        "Machine Learning", "Computer Vision", "IoT Systems",
      ],
    },
  },
};

/* ─── Data ───────────────────────────────────────────────────────────────── */
const INDUSTRIES = [
  {
    n: "01", name: "Healthcare",
    body: "Clinical-grade intelligence that supports diagnosis, surfaces patterns in patient data and removes repetitive load from care teams.",
    tags: ["AI Diagnostics", "Analytics", "Automation"],
    art: "pulse",
    img: "/images/1.png",
  },
  {
    n: "02", name: "Education Technology",
    body: "Systems for accreditation, assessment and institutional analytics — turning fragmented academic data into decisions universities can act on.",
    tags: ["Accreditation Systems", "Assessment Intelligence"],
    art: "grid",
    img: "/images/2.png",
  },
  {
    n: "03", name: "Legal",
    body: "Document intelligence and compliance automation that reads, classifies and reconciles dense regulatory material at scale.",
    tags: ["Document Intelligence", "Compliance Automation"],
    art: "doc",
    img: "/images/3.png",
  },
  {
    n: "04", name: "FinTech",
    body: "Risk analytics and intelligent workflows engineered for accuracy, auditability and the operational realities of financial systems.",
    tags: ["Risk Analytics", "Intelligent Workflows"],
    art: "chart",
    img: "/images/4.png",
  },
  {
    n: "05", name: "Energy & Utilities",
    body: "Prediction systems and smart infrastructure that balance demand, anticipate faults and extend the life of critical grids — including field-level monitoring, soil and weather intelligence, and IoT infrastructure for sustainable agriculture.",
    tags: ["Prediction Systems", "Smart Infrastructure", "Smart Monitoring", "IoT"],
    art: "node",
    img: "/images/5.png",
  },
  {
    n: "06", name: "Agriculture",
    body: "Intelligent field monitoring, soil analytics and weather-aware systems that help farmers make precision decisions — from crop health detection to yield forecasting and sustainable resource management.",
    tags: ["Precision Farming", "Soil Intelligence", "Crop Analytics", "IoT"],
    art: "wave",
    img: "/images/6.png",
  },
];

const CAPABILITIES = [
  { name: "Artificial Intelligence",   desc: "Core reasoning and language systems built for domain-specific deployment." },
  { name: "Machine Learning",          desc: "Predictive and adaptive models trained on real operational data." },
  { name: "Data Analytics",            desc: "Pipelines that turn raw institutional data into actionable signal." },
  { name: "Computer Vision",           desc: "Visual intelligence for monitoring, classification and inspection." },
  { name: "Automation Systems",        desc: "Workflow automation that removes repetitive load from teams." },
  { name: "Intelligent Dashboards",    desc: "Decision-support interfaces built for non-technical stakeholders." },
  { name: "Predictive Systems",        desc: "Forecasting engines that surface risk and opportunity before they materialise." },
  { name: "Digital Infrastructure",    desc: "Scalable backends engineered for reliability and auditability." },
  { name: "IoT Systems",               desc: "Edge device integration and real-time telemetry pipelines." },
  { name: "Research & Prototyping",    desc: "Early-stage exploration that connects open questions to deployable ideas." },
];

/* ─── Motion helpers ─────────────────────────────────────────────────────── */
function FadeIn({
  children, delay = 0, y = 24, className = "", style = {},
}: {
  children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className} style={style}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Line art ───────────────────────────────────────────────────────────── */
function LineArt({ kind, size = 58 }: { kind: string; size?: number }) {
  const c = { fill: "none", stroke: ACCENT_LT, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    pulse: <path d="M2 32h14l4-12 6 24 5-16 5 4h18" {...c} />,
    grid:  <g {...c}><path d="M6 8h48M6 24h48M6 40h48" /><path d="M18 6v44M36 6v44" opacity={0.5} /></g>,
    wave:  <g {...c}><path d="M2 36c8-16 16-16 24 0s16 16 24 0" /><path d="M2 24c8-12 16-12 24 0s16 12 24 0" opacity={0.45} /></g>,
    doc:   <g {...c}><path d="M16 6h22l8 8v36H16z" /><path d="M38 6v8h8M22 26h18M22 34h18M22 42h12" opacity={0.7} /></g>,
    chart: <g {...c}><path d="M8 48V20M22 48V10M36 48V28M50 48V16" /><path d="M4 48h52" opacity={0.5} /></g>,
    node:  <g {...c}><circle cx="14" cy="14" r="5" /><circle cx="44" cy="20" r="5" /><circle cx="26" cy="44" r="5" /><path d="M18 17l22 1M40 24 29 40M22 41 17 19" opacity={0.6} /></g>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 58 58" aria-hidden className="overflow-visible">
      {paths[kind]}
    </svg>
  );
}

/* ─── Wave Carousel ──────────────────────────────────────────────────────── */
const CARD_W   = 220;
const CARD_H   = 280;
const CARD_GAP = 28;
const VISIBLE  = 5;
const SIDE_SCALE  = 0.82;
const SIDE_SCALE2 = 0.70;
const CENTER_DIP  = 28;
const SIDE_RISE   = -10;
const OUTER_RISE  = -24;

function waveY(slot: number): number {
  const abs = Math.abs(slot);
  if (abs === 0) return CENTER_DIP;
  if (abs === 1) return SIDE_RISE;
  return OUTER_RISE;
}
function waveScale(slot: number): number {
  const abs = Math.abs(slot);
  if (abs === 0) return 1;
  if (abs === 1) return SIDE_SCALE;
  return SIDE_SCALE2;
}
function waveOpacity(slot: number): number {
  const abs = Math.abs(slot);
  if (abs === 0) return 1;
  if (abs === 1) return 0.82;
  return 0.72;
}

function WaveCarousel() {
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const N = INDUSTRIES.length;

  const prev = () => setCurrent((c) => (c - 1 + N) % N);
  const next = () => setCurrent((c) => (c + 1) % N);

  function slotOf(i: number): number {
    let off = (i - current + N) % N;
    if (off > N / 2) off -= N;
    return off;
  }

  const half   = Math.floor(VISIBLE / 2);
  const stride = CARD_W + CARD_GAP;

  return (
    <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", alignItems: "center", maxWidth: "100%" }}>
      {/* Track */}
      <div style={{
        position: "relative",
        width: VISIBLE * stride - CARD_GAP,
        maxWidth: "100%",
        height: CARD_H + CENTER_DIP + 20,
        overflow: "hidden",
      }}>
        {INDUSTRIES.map((ind, i) => {
          const slot     = slotOf(i);
          const visible  = Math.abs(slot) <= half;
          const x        = slot * stride;
          const y        = waveY(slot);
          const scale    = waveScale(slot);
          const opacity  = waveOpacity(slot);
          const zIndex   = VISIBLE - Math.abs(slot);
          const isCenter = slot === 0;

          return (
            <motion.div
              key={ind.n}
              onClick={() => setCurrent(i)}
              animate={reduce ? {} : { x, y, scale, opacity, zIndex }}
              initial={false}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                marginLeft: -CARD_W / 2,
                width: CARD_W,
                height: CARD_H,
                borderRadius: 16,
                overflow: "hidden",
                cursor: isCenter ? "default" : "pointer",
                pointerEvents: visible ? "auto" : "none",
                background: `linear-gradient(160deg, ${SAGE.lightest} 0%, ${SAGE.deep} 100%)`,
                border: isCenter
                  ? "1px solid rgba(47,122,93,0.22)"
                  : "1px solid rgba(17,33,24,0.07)",
                boxShadow: isCenter
                  ? "0 20px 48px -12px rgba(17,33,24,0.18)"
                  : "0 4px 12px rgba(17,33,24,0.06)",
              }}
            >
              {/* LineArt placeholder */}
              <div aria-hidden style={{
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: 0.4, zIndex: 1,
              }}>
                <LineArt kind={ind.art} size={60} />
              </div>

              {/* Image — carousel mein as-is */}
              <img
                src={ind.img}
                alt={ind.name}
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                style={{
                  position: "absolute", inset: 0,
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "center center",
                  pointerEvents: "none",
                  zIndex: 2,
                }}
              />

              {/* Center card overlay — name */}
              <motion.div
                animate={{ opacity: isCenter ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "1.4rem 1rem",
                  background: "linear-gradient(to top, rgba(14,26,19,0.45) 0%, rgba(14,26,19,0.06) 50%, transparent 100%)",
                  zIndex: 3,
                }}
              >
                <p style={{ fontFamily: J, fontSize: "1rem", fontWeight: 700, color: "#fff", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
                  {ind.name}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Arrow controls */}
      <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
        {[
          { fn: prev, d: "M15 12H3M3 12l5-5M3 12l5 5" },
          { fn: next, d: "M9 12h12M21 12l-5-5M21 12l-5 5" },
        ].map(({ fn, d }, idx) => (
          <button
            key={idx}
            onClick={fn}
            aria-label={idx === 0 ? "Previous" : "Next"}
            style={{
              width: 34, height: 34, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(255,255,255,0.45)",
              border: "1px solid rgba(47,122,93,0.16)",
              borderColor: "rgba(47,122,93,0.18)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 4px 12px rgba(17,33,24,0.04)",
              cursor: "pointer",
              transition: "background 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.85)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(47,122,93,0.35)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.32)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(47,122,93,0.10)";
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="rgba(47,122,93,0.65)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{ background: "#DCE8D9", position: "relative", overflow: "visible" }}>
      <Navbar />

      <div aria-hidden style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 640, maxWidth: "100%", height: 1, background: "linear-gradient(to right, transparent, rgba(47,122,93,0.16), transparent)",
      }} />

      <div className={`${CONTAINER} flex min-h-[82vh] flex-col items-center justify-center pt-24 pb-16 text-center`}>
        <FadeIn delay={0.1}>
          <h1 className="mt-8" style={{
            fontFamily: J, fontWeight: 700, fontSize: "clamp(2.1rem, 4.7vw, 3.5rem)",
            lineHeight: 1.07, letterSpacing: "-0.035em", color: INK, maxWidth: "19ch",
          }}>
            Engineering intelligence across industries
          </h1>
        </FadeIn>

        <FadeIn delay={0.18}>
          <p className="mt-5" style={{
            fontFamily: J, fontWeight: 400, fontSize: "clamp(0.95rem, 1.3vw, 1.08rem)",
            lineHeight: 1.75, color: INK_MUTED, maxWidth: "58ch",
          }}>
            We partner with institutions and organizations to build intelligent
            systems that solve complex problems in education, sustainability,
            infrastructure and the future of AI.
          </p>
        </FadeIn>

        <FadeIn delay={0.34} y={40}>
          <WaveCarousel />
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Industry stories — card layout ────────────────────────────────────── */
function IndustryCard({ item, i }: { item: typeof INDUSTRIES[number]; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
      className="group overflow-hidden"
      style={{
        borderRadius: 16,
        background: "rgba(255,255,255,0.52)",
        border: "1px solid rgba(47,122,93,0.10)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 2px 16px rgba(17,33,24,0.06)",
        transition: "box-shadow 0.3s, transform 0.3s",
      }}
      whileHover={reduce ? undefined : {
        y: -4,
        boxShadow: "0 12px 32px rgba(17,33,24,0.10)",
      }}
    >
      {/* Image area — texture only */}
<div
  className="relative w-full overflow-hidden"
  style={{
    height: 160,
    background: `linear-gradient(160deg, ${SAGE.light} 0%, ${SAGE.deep} 100%)`,
  }}
>
  {/* industry_image.png texture overlay */}
  <div aria-hidden style={{
    position: "absolute", inset: 0,
    backgroundImage: "url('/images/industry_image.png')",
    backgroundRepeat: "repeat",
    backgroundSize: "220px",
    opacity: 0.06,
    mixBlendMode: "multiply",
    maskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
    WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
    pointerEvents: "none",
  }} />
</div>

      {/* Content area */}
      <div style={{ padding: "1.25rem 1.4rem 1.5rem" }}>
        <h3 style={{
          fontFamily: J, fontWeight: 600,
          fontSize: "clamp(1.1rem,1.6vw,1.3rem)",
          letterSpacing: "-0.022em", lineHeight: 1.15,
          color: INK,
        }}>
          {item.name}
        </h3>

        <p className="mt-3" style={{
          fontFamily: J, fontWeight: 400,
          fontSize: "0.9rem",
          lineHeight: 1.72,
          color: INK_MUTED,
        }}>
          {item.body}
        </p>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span key={t} className="rounded-full px-3 py-1" style={{
              fontFamily: J, fontSize: "0.72rem", fontWeight: 500,
              color: PRIMARY,
              background: "rgba(47,122,93,0.08)",
              border: "1px solid rgba(47,122,93,0.14)",
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function IndustryStories() {
  return (
    <section style={{ background: "#DCE8D9" }}>
      <div className={`${CONTAINER} pt-8 pb-8 lg:pt-8 lg:pb-12`}>
        <FadeIn>
          <h2 className="mt-0" style={{
            fontFamily: J, fontWeight: 600,
            fontSize: "clamp(1.7rem,3vw,2.4rem)",
            lineHeight: 1.12, letterSpacing: "-0.03em", color: INK, maxWidth: "none",
          }}>
            Six industries, one engineering practice.
          </h2>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:mt-16">
          {INDUSTRIES.map((item, i) => (
            <IndustryCard key={item.n} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Capabilities ───────────────────────────────────────────────────────── */
function Capabilities() {
  const reduce = useReducedMotion();
  return (
    <section style={{ background: "#DCE8D9" }}>
      <div className={`${CONTAINER} grid grid-cols-1 gap-12 pt-24 pb-8 lg:grid-cols-12 lg:gap-20 lg:pt-32 lg:pb-16`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <FadeIn>
              <h2 className="mt-0 max-w-[16ch]" style={{ fontFamily: J, fontWeight: 600, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.12, letterSpacing: "-0.03em", color: INK }}>
                A horizontal stack we apply vertically.
              </h2>
              <p className="mt-5 max-w-[42ch]" style={{ fontFamily: J, fontWeight: 400, fontSize: "clamp(1rem,1.2vw,1.1rem)", lineHeight: 1.75, color: INK_MUTED }}>
                The same core disciplines power every industry we work in. We compose them around a specific problem rather than selling them as features.
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-x-14 border-t sm:grid-cols-2" style={{ borderColor: "rgba(17,33,24,0.16)" }}>
            {CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap.name}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, ease: EASE, delay: (i % 5) * 0.05 }}
                whileHover={reduce ? undefined : { x: 4 }}
                className="group border-b py-5"
                style={{
                  borderColor: "rgba(17,33,24,0.12)",
                  borderRadius: 6,
                  padding: "1.25rem 0.75rem",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.35)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <div className="flex gap-4">
                  <span style={{
                    fontFamily: J, fontSize: "0.72rem", fontWeight: 600,
                    letterSpacing: "0.06em", color: PRIMARY,
                    minWidth: 30, paddingTop: "0.15rem",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="block transition-transform duration-300 group-hover:translate-x-1" style={{
                      fontFamily: J, fontWeight: 600,
                      fontSize: "1.05rem",
                      letterSpacing: "-0.018em", color: INK,
                    }}>
                      {cap.name}
                    </span>
                    <span className="mt-1 block" style={{
                      fontFamily: J, fontWeight: 400,
                      fontSize: "0.82rem",
                      lineHeight: 1.6,
                      color: INK_MUTED,
                    }}>
                      {cap.desc}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ── */
export default function Industries() {
  useSEO(INDUSTRIES_SEO);
  return (
    <div style={{ background: CREAM, overflowX: "hidden" }}>
      <Hero />
      <IndustryStories />
      <Capabilities />
      <div style={{ background: SAGE.lightest }}>
        <ImpactSection />
      </div>
      <div>
        <ProductGallery />
      </div>
      <div style={{ background: "#DCE8D9" }}>
        <ProductsCTA />
      </div>
    </div>
  );
}