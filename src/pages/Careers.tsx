import { useRef, useEffect, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import ProductsCTA from "../components/sections/products/ProductsCTA";
import { Typewriter } from "../components/ui/Typewriter";

// motion-enabled router Link (keeps hover/tap animations)
const MotionLink = motion(Link);

// ─── Design tokens ────────────────────────────────────────────────────────────
const J       = "'Plus Jakarta Sans', sans-serif";
const DARK    = "#43574C";
const LIGHT   = "#BCD0C0";
const CREAM   = "#F4F6F1";
const GREEN   = "#2F5D45";
const ACCENT  = "#3E8A66";
const R       = "clamp(20px,3vw,36px)";
const OV      = 48;

const CARD_OFFWHITE = "#E9F0EA";
const WHY_TINTS     = ["#BAD3C5"];
const CARD_TINTS    = ["#D6E2D6", "#DBE6DB", "#D2DFD3"];

// ─── SEO ────────────────────────────────────────────────────────────────────
const SITE_URL = "https://greenbitsolutions.in";
const SEO = {
  title: "Careers | Greenbit Solutions",
  description:
    "Join Greenbit Solutions and build research-driven, real-world technology across AI, sustainability and intelligent systems. Explore roles for graduates, experienced professionals and students.",
  keywords:
    "Greenbit careers, jobs at Greenbit, technology jobs Patiala, AI careers India, research engineer jobs, internships, sustainable technology jobs, work at Greenbit Solutions",
  canonical: `${SITE_URL}/careers`,
  image: `${SITE_URL}/logo.png`,
};

function useSEO() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = SEO.title;

    const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      const createdNow = !el;
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
      const prevContent = el.getAttribute("content");
      el.setAttribute("content", content);
      return { el, createdNow, prevContent };
    };

    const entries = [
      upsertMeta("name", "description", SEO.description),
      upsertMeta("name", "keywords", SEO.keywords),
      upsertMeta("name", "robots", "index, follow"),
      upsertMeta("property", "og:title", SEO.title),
      upsertMeta("property", "og:description", SEO.description),
      upsertMeta("property", "og:type", "website"),
      upsertMeta("property", "og:url", SEO.canonical),
      upsertMeta("property", "og:image", SEO.image),
      upsertMeta("name", "twitter:card", "summary_large_image"),
      upsertMeta("name", "twitter:title", SEO.title),
      upsertMeta("name", "twitter:description", SEO.description),
      upsertMeta("name", "twitter:image", SEO.image),
      upsertMeta("name", "viewport", "width=device-width, initial-scale=1, viewport-fit=cover"),
    ];

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const canonicalCreatedNow = !canonicalEl;
    const prevHref = canonicalEl?.getAttribute("href") ?? null;
    if (!canonicalEl) { canonicalEl = document.createElement("link"); canonicalEl.setAttribute("rel", "canonical"); document.head.appendChild(canonicalEl); }
    canonicalEl.setAttribute("href", SEO.canonical);

    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "careers-page-jsonld";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: SEO.title,
      url: SEO.canonical,
      description: SEO.description,
      about: {
        "@type": "Organization",
        name: "Greenbit Solutions",
        url: SITE_URL,
        logo: SEO.image,
        email: "info@greenbitsolutions.in",
        address: {
          "@type": "PostalAddress",
          streetAddress: "196G, Second Floor, F-Block, Sector 57",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          postalCode: "122001",
          addressCountry: "IN",},
      },
    });
    document.head.appendChild(ld);

    return () => {
      document.title = prevTitle;
      entries.forEach(({ el, createdNow, prevContent }) => {
        if (createdNow) el.remove();
        else if (prevContent !== null) el.setAttribute("content", prevContent);
      });
      if (canonicalCreatedNow) canonicalEl?.remove();
      else if (prevHref !== null) canonicalEl?.setAttribute("href", prevHref);
      document.getElementById("careers-page-jsonld")?.remove();
    };
  }, []);
}

// ─── Page-level styles ────────────────────────────────────────────────────────
function PageStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      *, *::before, *::after { box-sizing: border-box; }
      html, body { overflow-x: hidden; max-width: 100%; }

      .why-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 14px;
      }
      @media (max-width: 1024px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 600px)  { .why-grid { grid-template-columns: 1fr; } }

      .culture-header-grid {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: clamp(32px, 5vw, 80px);
        align-items: end;
        margin-bottom: 65px;
      }
      @media (max-width: 768px) {
        .culture-header-grid { grid-template-columns: 1fr; gap: 20px; margin-bottom: 60px; }
      }

      .culture-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: clamp(18px, 2vw, 28px);
      }
      @media (max-width: 900px) { .culture-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 500px) { .culture-grid { grid-template-columns: 1fr; } }

      .benefits-two-col {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: clamp(40px, 6vw, 100px);
        align-items: center;
      }
      @media (max-width: 768px) { .benefits-two-col { grid-template-columns: 1fr; gap: 40px; } }

      .benefits-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        column-gap: clamp(48px, 6vw, 100px);
        row-gap: clamp(38px, 4vw, 56px);
      }
      @media (max-width: 900px) { .benefits-row { grid-template-columns: 1fr; } }

      .tracks-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: clamp(12px, 1.5vw, 16px);
        align-items: stretch;
      }
      @media (max-width: 640px) { .tracks-grid { grid-template-columns: 1fr; } }

      .track-card-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 0.82rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #2F5D45;
        text-decoration: none;
        padding: 9px 18px;
        border-radius: 999px;
        border: 1.5px solid rgba(47,93,69,0.22);
        transition: background 0.2s, border-color 0.2s, color 0.2s;
        width: fit-content;
      }
      .track-card-link:hover {
        background: rgba(47,93,69,0.08);
        border-color: rgba(47,93,69,0.40);
        color: #1e3d2e;
      }

      /* ── Hero ── */
      .careers-hero { min-height: 110vh; }
      .careers-hero-inner { max-width: 980px; width: 100%; text-align: center; padding: 110px 32px; margin: 80px 0 auto; }
      .careers-hero-cta { display: flex; justify-content: center; gap: 14px; margin-top: 44px; flex-wrap: wrap; }
      .careers-hero-cta a { padding: 15px 40px; }

      /* ── Tablet & down: hero fills one full introductory screen, content centered ── */
      @media (max-width: 1024px) {
        .careers-hero { min-height: calc(100svh + ${OV}px); }
        .careers-hero-inner { padding: 120px 32px 80px; margin: 0; }
      }
      @media (max-width: 768px) {
        .careers-hero-inner { padding: 96px 20px 72px; }
        .careers-hero-cta { gap: 12px; margin-top: 36px; }
        .careers-hero-cta a { width: 100%; max-width: 320px; justify-content: center; }
      }
      @media (max-width: 480px) {
        .careers-hero-inner { padding: 88px 18px 64px; }
      }
    `}</style>
  );
}

// ─── Reveal on scroll ─────────────────────────────────────────────────────────
function Reveal({
  children, delay = 0, y = 22, className = "",
}: {
  children: ReactNode; delay?: number; y?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Why card ─────────────────────────────────────────────────────────────────
function WhyCard({ title, body, delay = 0, bg }: {
  title: string; body: string; delay?: number; bg: string;
}) {
  return (
    <Reveal delay={delay}>
      <motion.div
        whileHover={{
          y: -8,
          borderColor: "rgba(47,122,93,0.30)",
          boxShadow: "0 24px 56px rgba(32,46,39,0.25)",
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:    bg,
          border:        "1px solid rgba(244,246,241,0.08)",
          borderRadius:  28,
          padding: "34px 30px 36px",
          minHeight:     220,
          height:        "100%",
          display:       "flex",
          flexDirection: "column",
          gap:           12,
          cursor:        "default",
        }}
      >
        <p style={{
          fontFamily: J, fontWeight: 700, fontSize: "1.08rem",
          color: "#0F2E25", letterSpacing: "-0.022em", lineHeight: 1.2, margin: 0,
        }}>{title}</p>
        <p style={{
          fontFamily: J, fontSize: "0.9rem",
          color: "rgba(15,46,37,0.68)", lineHeight: 1.8, margin: 0,
        }}>{body}</p>
      </motion.div>
    </Reveal>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const WHY: { title: string; body: string }[] = [
  { title: "Research First",      body: "Every breakthrough starts with curiosity, experimentation and rigorous engineering." },
  { title: "Purpose-Driven",      body: "Technology should create measurable value, not just impressive demos." },
  { title: "Continuous Learning", body: "We constantly explore new ideas, technologies and better ways to build intelligent systems." },
  { title: "Build Together",      body: "Collaboration, ownership and shared responsibility drive every project we create." },
];

const VALUES: { title: string; body: string }[] = [
  { title: "Innovation", body: "Bold ideas, rigorous thinking and rapid iteration." },
  { title: "Excellence", body: "Quality from research and design to production systems." },
  { title: "Growth",     body: "Every project is an opportunity to learn and expand expertise." },
  { title: "Community",  body: "Building trusted relationships and communities." },
];

const BENEFITS: { label: string; body: string }[] = [
  { label: "Growth Opportunities", body: "Dedicated support for continuous learning and long-term career development." },
  { label: "Flexible Work",        body: "Work when and where you do your best, most focused thinking." },
  { label: "Competitive Benefits", body: "Compensation and benefits designed to support you and your work." },
];

const TRACKS = [
  {
    title: "Graduates",
    body:  "Launch your career building technology that creates real-world impact from day one.",
  },
  {
    title: "Experienced Professionals",
    body:  "Bring your expertise to problems that actually matter, with the autonomy to lead.",
  },
  {
    title: "Students / Internships",
    body:  "Gain real experience on meaningful projects — not busy work. Mentorship included.",
  },
];

// ─── 01 Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="careers-hero" style={{
      position: "relative", background: LIGHT,
      display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(17,33,24,.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(17,33,24,.07) 1px, transparent 1px)
        `,
        backgroundSize: "42px 42px",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle at center, rgba(242,243,239,0) 10%, rgba(188,208,192,.55) 70%, rgba(188,208,192,.95) 100%)",
      }} />
      <div className="careers-hero-inner" style={{ position: "relative", zIndex: 2 }}>
        <Reveal>
          <h1 style={{
            fontFamily: J, fontWeight: 600,
            fontSize: "clamp(2.6rem,6vw,5rem)",
            lineHeight: 0.98, letterSpacing: "-0.06em", color: "#0F2E25", margin: 0,
          }}>
            Build technology
            <br />
            <span style={{ color: ACCENT, display: "inline-block", minWidth: "7.5ch" }}>
              <Typewriter
                words={["for everyone.", "for impact.", "that matters.", "that scales."]}
                speed={90} delayBetweenWords={1800}
              />
            </span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p style={{
            margin: "42px auto 0", maxWidth: 480,
            fontFamily: J, fontSize: "clamp(0.98rem,1.1vw,1.08rem)",
            color: "rgba(15,46,37,.68)", lineHeight: 1.8, fontWeight: 400,
          }}>
            Join Greenbit to solve meaningful problems through research,
            innovation and real-world deployment.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="careers-hero-cta">
            <MotionLink to="/contact"
              whileHover={{ y: -3, boxShadow: "0 14px 34px rgba(47,93,69,.26)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                borderRadius: 999,
                background: GREEN, color: CREAM,
                fontFamily: J, fontWeight: 700, fontSize: "1rem", textDecoration: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>Apply Now</MotionLink>
            <motion.a href="#culture" whileHover={{ y: -3 }}
              style={{
                borderRadius: 999,
                border: "1.5px solid rgba(15,46,37,.14)", color: "#0F2E25",
                fontFamily: J, fontWeight: 700, fontSize: "1rem",
                textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
              }}>
              Life at Greenbit
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 02 Why Greenbit ──────────────────────────────────────────────────────────
function WhySection() {
  return (
    <section style={{
      background: DARK, position: "relative", zIndex: 11,
      marginTop: `-${OV}px`, borderTopLeftRadius: R, borderTopRightRadius: R,
      overflow: "hidden", paddingTop: 96, paddingBottom: 120,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(24px,5vw,80px)" }}>
        <Reveal>
          <h2 style={{
            fontFamily: J, fontWeight: 800,
            fontSize: "clamp(2.4rem,4vw,3.4rem)",
            letterSpacing: "-0.04em", lineHeight: 1.05,
            color: CREAM, margin: "0 0 22px", maxWidth: "20ch",
          }}>
            Purpose over,<br />possibilities.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <div style={{ paddingTop: "10px" }}>
            <p style={{
              fontFamily: J, fontSize: "clamp(0.9rem,1.1vw,1rem)",
              color: "rgba(244,246,241,0.80)", lineHeight: 1.8,
              maxWidth: "58ch", marginBottom: 30,
            }}>
              We don't build technology for the sake of innovation. We build research-driven
              systems that solve meaningful problems and create lasting value for people and
              organizations.
            </p>
          </div>
        </Reveal>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <WhyCard key={w.title} title={w.title} body={w.body}
              bg={WHY_TINTS[i % WHY_TINTS.length]} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 03 Culture ───────────────────────────────────────────────────────────────
function CultureSection() {
  return (
    <section id="culture" style={{
      background: LIGHT, position: "relative", zIndex: 12,
      marginTop: `-${OV}px`, borderTopLeftRadius: R, borderTopRightRadius: R,
      overflow: "hidden", paddingTop: 80, paddingBottom: 100,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(24px,5vw,80px)" }}>

        <div className="culture-header-grid">
          <Reveal>
            <h2 style={{
              fontFamily: J, fontWeight: 800,
              fontSize: "clamp(2.4rem,4vw,3.4rem)",
              letterSpacing: "-0.045em", lineHeight: 0.92,
              color: "#0F2E25", margin: 0,
            }}>
              Great technology<br />
              starts with<br />
              <span style={{ color: "#4FA77A", opacity: 0.9 }}>curious people.</span>
            </h2>
          </Reveal>
        </div>

        {/* 4-column compact cards */}
        <div className="culture-grid">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={60 + i * 50}>
              <motion.div
                whileHover={{
                  y: -5,
                  borderColor: "rgba(47,122,93,0.22)",
                  boxShadow: "0 16px 40px rgba(15,46,37,0.10)",
                }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: CARD_OFFWHITE,
                  border: "1px solid rgba(15,46,37,0.07)",
                  borderRadius: 20,
                  boxShadow: "0 8px 24px rgba(15,46,37,0.04)",
                  padding: "22px 20px 24px", justifyContent: "flex-start", height: 180, minHeight: 180,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  cursor: "default",
                }}
              >
                <div style={{
                  width: 56,
                  height: 3,
                  background: "#4FA77A",
                  borderRadius: 999,
                  opacity: 0.8,
                  marginBottom: 8,
                }} />
                <p style={{
                  fontFamily: J, fontWeight: 700,
                  fontSize: "1rem",
                  letterSpacing: "-0.02em", lineHeight: 1.2,
                  color: "#0F2E25", margin: 0,
                }}>{v.title}</p>
                <p style={{
                  fontFamily: J, fontSize: "0.9rem",
                  color: "rgba(15,46,37,0.68)", lineHeight: 1.7, margin: 0,
                }}>{v.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 04 Benefits + Find Your Path ────────────────────────────────────────────
function BenefitsSection() {
  return (
    <section id="benefits" style={{
      background: DARK, position: "relative", zIndex: 13,
      marginTop: `-${OV}px`, borderTopLeftRadius: R, borderTopRightRadius: R,
      overflow: "hidden", paddingTop: 96, paddingBottom: 0,
    }}>
      {/* dot texture */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(rgba(79,167,122,0.08) 1px, transparent 1px)`,
        backgroundSize: "28px 28px", pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 clamp(24px,5vw,80px)",
        position: "relative", zIndex: 1,
      }}>

        {/* heading + blurb */}
        <div className="benefits-two-col" style={{ marginBottom: 64 }}>
          <Reveal>
            <h2 style={{
              fontFamily: J, fontWeight: 800,
              fontSize: "clamp(2.4rem,4vw,3.4rem)",
              letterSpacing: "-0.045em", lineHeight: 1.02, paddingTop: "8px", maxWidth: "11ch",
              color: CREAM, margin: 0,
            }}>
              Build your career <br /> with purpose.
            </h2>
          </Reveal>
        </div>

        {/* benefits */}
        <div className="benefits-row" style={{ marginBottom: 80, marginTop: -20 }}>
          {BENEFITS.map(({ label, body }, i) => (
            <Reveal key={label} delay={80 + i * 40}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  cursor: "default",
                }}
              >
                <div style={{
                  width: "78%",
                  height: 1,
                  background: "rgba(244,246,241,0.16)",
                  marginBottom: 14,
                }} />
                <span style={{
                  fontFamily: J, fontWeight: 600, fontSize: "0.95rem",
                  letterSpacing: "0.12em", color: "rgba(79,167,122,0.85)",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{
                  fontFamily: J, fontWeight: 700, fontSize: "1.2rem",
                  color: CREAM, letterSpacing: "-0.02em", lineHeight: 1.25,
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: J, fontSize: "0.9rem",
                  color: "rgba(244,246,241,0.70)", lineHeight: 1.7, maxWidth: "28ch",
                }}>
                  {body}
                </span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Find Your Path — light panel ── */}
      <div style={{
        background: LIGHT,
        borderTopLeftRadius: R, borderTopRightRadius: R,
        padding: "clamp(40px,5vw,64px) clamp(24px,5vw,80px) clamp(44px,6vw,64px)",
        position: "relative", zIndex: 2,
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>

          {/* header row */}
          <Reveal>
            <div style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 32,
              flexWrap: "wrap",
              marginBottom: 56,
            }}>
              <div>
                <h2 style={{
                  fontFamily: J, fontWeight: 800,
                  fontSize: "clamp(2.4rem,4vw,3.4rem)",
                  letterSpacing: "-0.04em", lineHeight: 1.08,
                  color: "#0F2E25", margin: 0,
                }}>
                  There's a place for every stage.
                </h2>
              </div>
            </div>
            <div style={{ marginBottom: 28 }} />
          </Reveal>

          {/* 3 track cards — redesigned */}
          <div className="tracks-grid">
            {TRACKS.map((t, i) => (
              <Reveal key={t.title} delay={i * 70}>
                <motion.div
                  whileHover={{
                    y: -6,
                    boxShadow: "0 20px 48px rgba(15,46,37,0.12)",
                    borderColor: "rgba(47,93,69,0.20)",
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: CARD_TINTS[i],
                    border: "1px solid rgba(15,46,37,0.07)",
                    minHeight: 210,
                    borderRadius: 20,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "28px 32px 30px",
                    gap: 0,
                    cursor: "default",
                  }}
                >
                  {/* title */}
                  <p style={{
                    fontFamily: J, fontWeight: 800,
                    fontSize: "clamp(1.05rem,1.5vw,1.2rem)",
                    color: "#0F2E25", letterSpacing: "-0.03em",
                    lineHeight: 1.22, margin: "0 0 12px",
                  }}>
                    {t.title}
                  </p>

                  {/* body */}
                  <p style={{
                    fontFamily: J, fontSize: "0.9rem",
                    color: "rgba(15,46,37,0.60)", lineHeight: 1.72,
                    margin: "0 0 24px", flex: 1, maxWidth: "30ch",
                  }}>
                    {t.body}
                  </p>

                  {/* CTA button → contact */}
                  <Link to="/contact" className="track-card-link">
                    Explore roles
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6h7M6.5 3L9.5 6l-3 3" stroke="currentColor"
                        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 05 Closing CTA ───────────────────────────────────────────────────────────
function ClosingSection() {
  return <ProductsCTA />;
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Careers() {
  useSEO();
  return (
    <div style={{ background: LIGHT, minHeight: "100vh", overflowX: "hidden", maxWidth: "100%" }}>
      <PageStyles />
      <Navbar />
      <Hero />
      <WhySection />
      <CultureSection />
      <BenefitsSection />
      <ClosingSection />
    </div>
  );
}