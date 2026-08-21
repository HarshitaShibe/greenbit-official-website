"use client";

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";

const ROTATING_TEXTS = ["SCALABLE INTELLIGENT SYSTEMS"];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function makeFadeUp(delay: number): Variants {
  return { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } } };
}

const rotatingVariants: Variants = {
  enter: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] as [number, number, number, number] } },
};

// Socials shown in the sticky edge tab — kept in sync with the Footer's set
// minus Facebook (no URL yet). Update hrefs in both places if they change.
const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/greenbit-solutions",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "https://x.com/its_greenbit",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/greenbitsolutions",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

/* ── low-wifi / slow-network detection ────────────────────────────────────
   Video is far heavier than a static image, so this defaults CONSERVATIVE:
   assume slow until proven fast, rather than assume fast until proven slow.
   That means the hero always starts on the static poster and only upgrades
   to the video once a good connection is confirmed — never wastes bytes on
   a video download for someone on weak wifi.

   Detection:
   1. Network Information API (Chrome/Edge/Android) — reads effectiveType
      and Data Saver instantly, stays live if connection changes.
   2. Bandwidth probe (Safari/Firefox/iOS, no Connection API) — times a
      real download of the small poster image and computes kbps. Video
      needs sustained throughput, so the "slow" threshold here is higher
      than what's used for tiny image-only fallbacks elsewhere on the site.
   3. Also treated as low-fi: offline, reduced-motion preference, and
      low-end devices (low RAM + low CPU cores) — video autoplay on a weak
      device just burns battery/CPU for no benefit. */
function useGoodConnection(prefersReducedMotion: boolean | null) {
  const [goodConnection, setGoodConnection] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return; // stay on static poster, never probe

    let cancelled = false;
    const nav = navigator as any;
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;

    const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
    const lowCores  = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
    const lowEndDevice = lowMemory && lowCores;
    const offline = typeof navigator !== "undefined" && navigator.onLine === false;

    if (offline || lowEndDevice) return; // stay conservative, no video

    // Path 1: Network Information API available
    if (conn) {
      const computeGood = () => {
        const effType = conn.effectiveType || "";
        if (conn.saveData === true) return false;
        return effType === "4g" || effType === ""; // unknown effectiveType = assume fine
      };
      const evaluate = () => setGoodConnection(computeGood());
      evaluate();
      if (typeof conn.addEventListener === "function") {
        conn.addEventListener("change", evaluate);
        return () => conn.removeEventListener("change", evaluate);
      }
      return;
    }

    // Path 2: no Connection API — measure real download speed once per session
    const cacheKey = "gb_netspeed_good";
    const cached = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(cacheKey) : null;
    if (cached !== null) {
      if (cached === "1") setGoodConnection(true);
      return;
    }

    const probeUrl = `/hero-fallback.png?probe=${Date.now()}`;
    const GOOD_KBPS_THRESHOLD = 800; // video needs more sustained bandwidth than a tiny image fallback

    const start = performance.now();
    fetch(probeUrl, { cache: "no-store" })
      .then((res) => res.blob())
      .then((blob) => {
        if (cancelled) return;
        const seconds = (performance.now() - start) / 1000;
        const kbps = (blob.size * 8) / 1024 / Math.max(seconds, 0.001);
        const good = kbps >= GOOD_KBPS_THRESHOLD;
        try { sessionStorage.setItem(cacheKey, good ? "1" : "0"); } catch {}
        if (good) setGoodConnection(true);
      })
      .catch(() => {
        // probe failed — stay conservative, keep showing the static poster
      });

    return () => { cancelled = true; };
  }, [prefersReducedMotion]);

  return goodConnection;
}

function StickySocialTab({ heroRef }: { heroRef: React.RefObject<HTMLElement | null> }) {
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);
  const pointerEvents = useTransform(scrollYProgress, (v) => (v > 0.95 ? "none" : "auto"));

  if (!visible) return null;

  return (
    <motion.div
      className="flex gb-sticky-tab"
      style={{
        position: "fixed",
        right: 0,
        top: "50%",
        translateY: "-50%",
        zIndex: 40,
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "rgba(6,78,59,0.35)",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRight: "none",
        borderRadius: "12px 0 0 12px",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        overflow: "hidden",
        opacity,
        pointerEvents,
      }}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss"
        title="Dismiss"
        className="gb-sticky-close"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          padding: "6px 0 2px",
          border: "none",
          background: "transparent",
          color: "rgba(255,255,255,0.6)",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.95)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"; }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M18 6 6 18" />
          <path d="M6 6l12 12" />
        </svg>
      </button>

      {/* Connect with us — rotated label, links to /contact */}
      <Link
        to="/contact"
        className="gb-sticky-link"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "14px 7px",
          textDecoration: "none",
          color: "#FFFFFF",
          backgroundColor: "rgba(255,255,255,0.08)",
          transition: "background-color 0.2s ease",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.16)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.08)"; }}
      >
        <span
          className="gb-sticky-label"
          style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            fontSize: "0.62rem",
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            whiteSpace: "nowrap",
          }}
        >
          Contact Us
        </span>
      </Link>

      {/* Social icons */}
      <div
        className="gb-sticky-icons"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2px",
          padding: "9px 8px",
        }}
      >
        {SOCIAL_LINKS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            title={s.label}
            target="_blank"
            rel="noopener noreferrer"
            className="gb-sticky-icon"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              color: "rgba(255,255,255,0.85)",
              backgroundColor: "transparent",
              transition: "background-color 0.18s ease",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.14)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
          >
            {s.icon}
          </a>
        ))}
      </div>
      <style>{`
        @media (max-width: 640px) {
          .gb-sticky-tab { border-radius: 7px 0 0 7px !important; top: 12% !important; transform: none !important; }
          .gb-sticky-close svg { width: 7px !important; height: 7px !important; }
          .gb-sticky-close { padding: 3px 0 1px !important; }
          .gb-sticky-link { padding: 9px 5px !important; }
          .gb-sticky-label { font-size: 0.42rem !important; letter-spacing: 0.04em !important; }
          .gb-sticky-icons { padding: 6px 5px !important; gap: 1px !important; }
          .gb-sticky-icon { width: 15px !important; height: 15px !important; }
          .gb-sticky-icon svg { width: 8px !important; height: 8px !important; }
        }
      `}</style>
    </motion.div>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeText, setActiveText] = useState(0);
  const goodConnection = useGoodConnection(prefersReducedMotion);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (prefersReducedMotion) v.pause();
    else v.play().catch(() => {});
  }, [prefersReducedMotion, goodConnection]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => setActiveText((p) => (p + 1) % ROTATING_TEXTS.length), 4000);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const headline = {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontSize: "clamp(34px, 6vw, 72px)",
    fontWeight: 300,
    lineHeight: 0.98,
  } as const;

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#0B1F1A]"
      style={{ minHeight: "100svh" }}
      aria-label="GreenBit — Engineering Intelligence for Sustainable Impact"
    >
      {goodConnection ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster="/hero-fallback.png"
          aria-hidden="true"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        // Static fallback: slow wifi, offline, reduced-motion, or low-end
        // device. Never triggers the 4-5MB video download in these cases.
        <img
          src="/hero-fallback.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          // @ts-ignore -- fetchPriority not yet in some React DOM type versions
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(228,238,226,.14), rgba(228,238,226,.06))" }}
      />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg,rgba(6,20,16,0.18) 0%,rgba(6,20,16,0.03) 32%,rgba(6,20,16,0.08) 68%,rgba(6,20,16,0.22) 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[54%]"
        style={{
          background:
            "radial-gradient(120% 82% at 50% 120%, rgba(16,185,129,0.20) 0%, rgba(16,185,129,0.06) 44%, rgba(16,185,129,0) 72%)",
        }}
      />

      <StickySocialTab heroRef={heroRef} />

      <div
        className="relative z-10 flex w-full flex-col items-center justify-center px-5 text-center sm:px-6"
        style={{ minHeight: "100svh", paddingTop: "100px", paddingBottom: "48px" }}
      >
        <div className="flex w-full flex-col items-center" style={{ maxWidth: "980px" }}>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={makeFadeUp(0.3)}
            className="gb-hero-h1 font-normal leading-[1.02] tracking-[-0.03em] text-white"
            style={headline}
          >
            Engineering Intelligence
          </motion.h1>
          <motion.h2
            initial="hidden"
            animate="visible"
            variants={makeFadeUp(0.5)}
            className="gb-hero-h2 mt-3 font-normal leading-[1.02] tracking-[-0.03em] sm:mt-4"
            style={{ ...headline, color: "#D7E6D1" }}
          >
            for Sustainable Impact
          </motion.h2>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={makeFadeUp(1.0)}
            className="mt-5 flex h-auto min-h-9 items-center justify-center overflow-hidden px-2 sm:mt-6"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={activeText}
                variants={rotatingVariants}
                initial="enter"
                animate="visible"
                exit="exit"
                className="whitespace-nowrap rounded-full px-3 py-1.5 font-sans font-semibold sm:px-4"
                style={{
                  fontSize: "clamp(10px, 2.6vw, 12px)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#0B3D2E",
                  backgroundColor: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(6,78,59,0.25)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                }}
              >
                {ROTATING_TEXTS[activeText]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={makeFadeUp(1.4)}
            className="mx-auto mt-4 max-w-[600px] font-sans text-[15px] font-normal italic leading-[1.6] sm:mt-5 sm:text-[17px] md:text-[18px]"
            style={{ color: "rgba(255,255,255,0.88)", textShadow: "0 1px 12px rgba(0,0,0,0.18)" }}
          >
            Building intelligent systems that simplify complexity,
            <br className="hidden sm:block" />
            automate operations and create measurable impact.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={makeFadeUp(1.8)}
            className="mt-7 flex w-full flex-wrap items-center justify-center gap-4 sm:mt-9"
          >
            <button
              type="button"
              onClick={() => scrollToSection("products")}
              className="w-full max-w-[280px] rounded-full px-8 py-3.5 font-sans text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-300 ease-out sm:w-auto"
              style={{
                backgroundColor: "rgba(6,78,59,0.35)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(6,78,59,0.55)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.32)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(6,78,59,0.35)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
              }}
            >
              View Products
            </button>
          </motion.div>
        </div>
      </div>

      {/* "Engineering Intelligence" must stay on a single line on phones —
          the shared `headline` clamp is tuned for larger screens, so it
          wraps on narrow viewports. This scoped override kicks in only
          below 640px and beats the inline style via !important. */}
      <style>{`
        @media (max-width: 640px) {
          .gb-hero-h1 {
            white-space: nowrap !important;
            font-size: 7vw !important;
            letter-spacing: -0.035em !important;
          }
          .gb-hero-h2 {
            white-space: nowrap !important;
            font-size: 7vw !important;
            letter-spacing: -0.035em !important;
          }
        }
      `}</style>
    </section>
  );
}