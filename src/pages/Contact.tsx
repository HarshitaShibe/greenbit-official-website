import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Navbar from "../components/layout/Navbar";
import ProductsCTA from "../components/sections/products/ProductsCTA";
import useSEO from "../hooks/useSEO";

const J         = "'Plus Jakarta Sans', sans-serif";
const SAGE      = "#BCD0C0";
const INK       = "#0F2E25";
const INK_SOFT  = "rgba(15,46,37,0.62)";
const ACCENT    = "#4aad80";
const ACCENT2   = "#2F7A5D";
const BTN       = "#112118";
const WHITE     = "#FFFFFF";

/* ── Wire this up to your domain once the PHP handler is live on Hostinger ── */
const CONTACT_ENDPOINT = "/contact-handler.php";

/* ── SEO — shared hook (canonical + og:url resolve to /contact) ───────────── */
const SITE_URL = "https://greenbitsolutions.in";
const CONTACT_SEO = {
  title: "Connect With Us | Greenbit Solutions",
  description:
    "Reach out to Greenbit Solutions to explore AI solutions, research collaborations, sustainable technologies, or custom platforms. We typically respond within 24–48 hours.",
  path: "/contact",
  keywords:
    "contact Greenbit, Greenbit Solutions, AI collaboration, research partnership, enterprise solutions, sustainable technology, get in touch, Gurugram Haryana India technology company",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Connect With Us | Greenbit Solutions",
    url: `${SITE_URL}/contact`,
    about: {
      "@type": "Organization",
      name: "Greenbit Solutions",
      url: SITE_URL,
      email: "info@greenbitsolutions.in",
      telephone: "+91-9467424674",
      address: {
        "@type": "PostalAddress",
        streetAddress: "196G, Second Floor, F-Block Sector 57",
        addressLocality: "Gurugram",
        addressRegion: "Haryana",
        postalCode: "122001",
        addressCountry: "IN",
      },
    },
  },
};

function usePrefersReduced() {
  const [r] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion:reduce)").matches);
  return r;
}

/* ── Reveal ──────────────────────────────────────────────────────────────── */
type RV = "up" | "left" | "right";
const INIT: Record<RV, string> = { up: "translateY(26px)", left: "translateX(-30px)", right: "translateX(30px)" };

function Reveal({ children, delay = 0, variant = "up" as RV, className = "" }: {
  children: ReactNode; delay?: number; variant?: RV; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReduced();
  const [shown, setShown] = useState(reduce);
  useEffect(() => {
    if (reduce) return;
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.07 });
    io.observe(el); return () => io.disconnect();
  }, [reduce]);
  return (
    <div ref={ref} className={className} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? "none" : INIT[variant],
      transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    }}>{children}</div>
  );
}

/* ── Styles ──────────────────────────────────────────────────────────────── */
function PageStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { overflow-x: hidden; max-width: 100%; }

      /* hero: copy on top (full width), big horizontal form below */
      .hero-grid {
        display: flex;
        flex-direction: column;
        gap: clamp(28px, 3.6vw, 44px);
      }
      .hero-copy-wrap {
        max-width: 800px;
        margin: 0 auto;
        text-align: center;
      }

      .hero-eyebrow {
        display: inline-flex; align-items: center; gap: 8px;
        font-family: ${J}; font-weight: 700; font-size: 0.7rem; letter-spacing: 0.1em;
        text-transform: uppercase; color: ${ACCENT2};
        background: rgba(255,255,255,0.55);
        border: 1px solid rgba(15,46,37,0.1);
        border-radius: 18px;
        padding: 7px 16px 7px 12px;
        margin: 0 auto;
      }
      .hero-eyebrow .ping {
        width: 7px; height: 7px; border-radius: 50%; background: ${ACCENT};
        box-shadow: 0 0 0 3px rgba(74,173,128,0.22);
      }

      .gb-field { display: flex; flex-direction: column; gap: 7px; }
      .gb-field label {
        font-family: ${J}; font-size: 0.8rem; font-weight: 600;
        letter-spacing: 0; color: ${INK_SOFT};
      }
      .gb-field label .req { color: ${ACCENT2}; margin-left: 3px; }

      .gb-input-wrap { position: relative; display: flex; align-items: center; }
      .gb-input-wrap .gb-input-icon {
        position: absolute; left: 13px; display: flex; color: rgba(15,46,37,0.34);
        pointer-events: none; transition: color 0.22s;
      }
      .gb-input-wrap:focus-within .gb-input-icon { color: ${INK}; }
      .gb-input-wrap .gb-input { padding-left: 38px; }

      .gb-input, .gb-select, .gb-textarea {
        width: 100%;
        font-family: ${J}; font-size: 0.88rem; font-weight: 500;
        color: ${INK};
        background: ${WHITE};
        border: 1.5px solid rgba(15,46,37,0.10);
        border-radius: 13px;
        padding: 12px 15px;
        outline: none;
        transition: border-color 0.22s, box-shadow 0.22s, background 0.22s;
        appearance: none;
        box-shadow: 0 1px 2px rgba(15,46,37,0.03);
      }
      .gb-textarea { resize: vertical; min-height: 110px; line-height: 1.6; font-family: ${J}; }
      .gb-input::placeholder, .gb-textarea::placeholder { color: rgba(15,46,37,0.32); }
      .gb-input:hover, .gb-select:hover, .gb-textarea:hover { border-color: rgba(15,46,37,0.22); }
      .gb-input:focus, .gb-select:focus, .gb-textarea:focus {
        border-color: rgba(15,46,37,0.55);
        box-shadow: 0 0 0 3px rgba(15,46,37,0.07);
        background: #FCFEFD;
      }
      .gb-select {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%230F2E25' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-size: 10px 6px;
        background-position: right 15px center;
        padding-right: 36px;
        cursor: pointer;
      }

      .gb-section-label {
        display: flex; align-items: center; gap: 10px;
        font-family: ${J}; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.02em;
        color: ${INK};
        padding-bottom: 12px;
        margin-bottom: 4px;
        position: relative;
      }
      .gb-section-label::after {
        content: ""; position: absolute; left: 0; right: 0; bottom: 0;
        height: 1px;
        background: linear-gradient(90deg, rgba(15,46,37,0.16) 0%, rgba(15,46,37,0.04) 55%, transparent 100%);
      }
      .gb-section-label .icon-badge {
        width: 26px; height: 26px; border-radius: 9px; flex-shrink: 0;
        background: rgba(15,46,37,0.06);
        display: flex; align-items: center; justify-content: center;
        color: ${INK};
      }
      .gb-section-label:not(:first-child) { margin-top: 14px; }

      .gb-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .gb-row3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

      .gb-check-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 9px 10px;
      }
      .gb-check {
        display: flex; align-items: center; gap: 9px;
        font-family: ${J}; font-size: 0.81rem; font-weight: 500; color: ${INK};
        cursor: pointer; user-select: none;
        padding: 10px 12px;
        border-radius: 11px;
        border: 1.5px solid rgba(15,46,37,0.09);
        background: ${WHITE};
        transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
      }
      .gb-check:hover { border-color: rgba(15,46,37,0.28); box-shadow: 0 4px 14px rgba(15,46,37,0.06); }
      .gb-check:has(input:checked) {
        border-color: rgba(15,46,37,0.4);
        background: rgba(15,46,37,0.045);
        box-shadow: none;
      }
      .gb-check input { accent-color: ${INK}; width: 15px; height: 15px; flex-shrink: 0; cursor: pointer; }

      .gb-upload {
        border: 1.5px dashed rgba(15,46,37,0.2);
        border-radius: 16px;
        padding: clamp(18px,2vw,24px);
        text-align: center;
        cursor: pointer;
        transition: border-color 0.25s, background 0.25s, transform 0.25s;
        font-family: ${J};
        background: rgba(255,255,255,0.55);
        display: flex; flex-direction: column; align-items: center; gap: 8px;
      }
      .gb-upload:hover { border-color: rgba(15,46,37,0.4); background: ${WHITE}; }
      .gb-upload input { display: none; }
      .gb-upload-icon {
        width: 36px; height: 36px; border-radius: 50%;
        background: rgba(15,46,37,0.06);
        display: flex; align-items: center; justify-content: center;
        color: ${INK}; flex-shrink: 0;
      }

      .gb-consent {
        display: flex; align-items: flex-start; gap: 10px;
        font-family: ${J}; font-size: 0.81rem; color: ${INK_SOFT}; line-height: 1.6;
        cursor: pointer;
      }
      .gb-consent input { accent-color: ${INK}; width: 16px; height: 16px; margin-top: 2px; flex-shrink: 0; cursor: pointer; }

      .gb-submit {
        font-family: ${J}; font-weight: 700; font-size: 0.94rem; letter-spacing: -0.01em;
        color: ${WHITE};
        background: linear-gradient(135deg, ${BTN} 0%, #1B3327 100%);
        border: none; border-radius: 980px;
        padding: 15px 30px;
        cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 0px;
        transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s, opacity 0.3s, background 0.3s;
        box-shadow: 0 10px 28px rgba(15,46,37,0.24);
        width: 100%;
        max-width: 320px;
        margin: 0 auto;
      }
      .gb-submit:hover:not(:disabled) { background: linear-gradient(135deg, #1B3327 0%, ${BTN} 100%); transform: translateY(-2px); box-shadow: 0 18px 38px rgba(15,46,37,0.3); }
      .gb-submit:active:not(:disabled) { transform: translateY(0); }
      .gb-submit:disabled { opacity: 0.65; cursor: default; transform: none; }

      .spinner {
        width: 16px; height: 16px; border-radius: 50%;
        border: 2px solid rgba(255,255,255,0.35); border-top-color: ${WHITE};
        animation: spin 0.7s linear infinite;
      }
      @keyframes spin { to { transform: rotate(360deg); } }

      .form-card {
        position: relative;
        border-radius: 26px;
        padding: clamp(30px,3.2vw,48px);
        background: rgba(255,255,255,0.82);
        backdrop-filter: blur(28px);
        -webkit-backdrop-filter: blur(28px);
        border: 1px solid rgba(15,46,37,0.07);
        box-shadow: 0 1px 3px rgba(15,46,37,0.04), 0 40px 90px rgba(15,46,37,0.14);
        max-width: 980px;
        width: 100%;
        margin: 0 auto;
      }

      .form-card-header { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; }
      .form-card-header-icon {
        width: 46px; height: 46px; border-radius: 14px; flex-shrink: 0;
        background: ${INK};
        display: flex; align-items: center; justify-content: center;
        color: ${WHITE};
        box-shadow: 0 8px 20px rgba(15,46,37,0.22);
      }
      .form-card-title { font-family: ${J}; font-weight: 700; font-size: clamp(1.2rem,1.6vw,1.5rem); letter-spacing: -0.02em; color: ${INK}; margin: 0; }
      .form-card-subtitle { font-family: ${J}; font-weight: 400; font-size: 0.85rem; color: ${INK_SOFT}; margin: 2px 0 0; }

      .success-card {
        border-radius: 26px;
        padding: clamp(36px,5vw,52px);
        text-align: center;
        background: rgba(255,255,255,0.82);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(15,46,37,0.07);
        box-shadow: 0 1px 3px rgba(15,46,37,0.04), 0 30px 70px rgba(15,46,37,0.1);
        max-width: 580px;
        width: 100%;
        margin: 0 auto;
      }

      .error-banner {
        font-family: ${J}; font-size: 0.85rem; font-weight: 500; color: #9C3B2E;
        background: rgba(220,80,60,0.1); border: 1px solid rgba(220,80,60,0.25);
        border-radius: 12px; padding: 12px 16px;
      }

      @media (max-width: 980px) {
        .form-card, .success-card { max-width: 620px; }
        .gb-row3 { grid-template-columns: 1fr 1fr; }
        .gb-check-grid { grid-template-columns: 1fr 1fr; }
      }
      @media (max-width: 600px) {
        .gb-row2, .gb-row3, .gb-check-grid { grid-template-columns: 1fr; }
        .form-card { padding: 20px; border-radius: 22px; }
        /* 16px min font-size prevents iOS Safari auto-zoom on focus */
        .gb-input, .gb-select, .gb-textarea { font-size: 16px; padding: 13px 14px; }
        .gb-input-wrap .gb-input { padding-left: 38px; }
        .gb-check { min-height: 44px; }
        .gb-submit { min-height: 50px; max-width: none; }
        .gb-upload { padding: 18px 14px; }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { transition: none !important; animation: none !important; }
      }
    `}</style>
  );
}

/* ── Data ────────────────────────────────────────────────────────────────── */
const INQUIRY_TYPES = [
  "General Inquiry", "Product Demo Request", "Collaboration Opportunity", "Research Partnership",
  "Enterprise Solutions", "Educational Solutions", "Career Opportunities", "Technical Support",
  "Media & Press", "Other",
];
const I_AM_OPTIONS = [
  "Startup", "Educational Institution", "Enterprise", "Research Organization", "Government Body",
  "Non-Profit Organization", "Student", "Individual", "Other",
];
const INTEREST_AREAS = [
  "Artificial Intelligence Solutions", "Sustainability & IoT", "Accreditation Intelligence",
  "Data Analytics & Visualization", "Research & Innovation", "Custom Software Development", "Consulting & Strategy",
];
const TIMELINES = ["Just Exploring", "Within 1 Month", "1–3 Months", "3–6 Months", "More than 6 Months"];
const WORKING_WITH = ["Startups", "Educational Institutions", "Enterprises", "Research Labs", "Government Organizations"];

const INNER = "0 clamp(20px,5vw,80px)";
const MAX_W = "1280px";

/* ── Icons (shared, tiny inline set) ──────────────────────────────────────── */
const IconUser = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const IconMail = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" />
  </svg>
);
const IconPhone = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
const IconBuilding = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M6 21V7l6-4 6 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
  </svg>
);
const IconGlobe = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);
const IconUserBadge = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const IconBriefcase = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);
const IconDoc = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" />
  </svg>
);

/* ── Top hero copy — centered full-width block above the form ────────────── */
function HeroCopy() {
  return (
    <Reveal variant="up">
      <div className="hero-copy-wrap" style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>

        <h1 style={{ fontFamily: J, fontWeight: 700, color: INK, fontSize: "clamp(1.9rem,3.8vw,2.8rem)", letterSpacing: "-0.04em", lineHeight: 1.08, margin: 0, maxWidth: "20ch"  }}>
          Engineering a more sustainable future, together.
        </h1>

        <p style={{ fontFamily: J, fontWeight: 400, fontSize: "clamp(0.95rem,1vw,1rem)", lineHeight: 1.7, color: "rgba(15,46,37,0.74)", margin: 0, maxWidth: "50ch" }}>
          From AI solutions and research collaborations to sustainable technology, we're excited to partner with organizations solving meaningful problems.
        </p>

        <div style={{ marginTop: 8 }}>
          <p style={{ fontFamily: J, fontWeight: 700, fontSize: "0.74rem", letterSpacing: "0.08em", textTransform: "uppercase", color: ACCENT2, margin: "0 0 14px" }}>
            Working With
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {WORKING_WITH.map(w => (
              <span key={w} style={{
                fontFamily: J, fontWeight: 600, fontSize: "0.76rem", color: INK,
                background: "rgba(255,255,255,0.5)", border: "1px solid rgba(15,46,37,0.08)",
                borderRadius: 999, padding: "6px 14px",
              }}>{w}</span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Form ────────────────────────────────────────────────────────────────── */
type Status = "idle" | "sending" | "success" | "error";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);

  const toggleInterest = (area: string) => {
    setInterests(prev => prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    fd.set("interests", interests.join(", "));

    try {
      const res = await fetch(CONTACT_ENDPOINT, { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <Reveal variant="up">
        <div className="success-card">
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(15,46,37,0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 style={{ fontFamily: J, fontWeight: 700, fontSize: "1.3rem", color: INK, letterSpacing: "-0.03em", margin: "0 0 10px" }}>Message sent</h3>
          <p style={{ fontFamily: J, fontWeight: 400, fontSize: "0.92rem", lineHeight: 1.8, color: INK_SOFT, maxWidth: "38ch", margin: "0 auto" }}>
            Thank you. We've received your message and will get back to you shortly.
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal variant="up">
      <form className="form-card" onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          <div className="form-card-header">
            <div className="form-card-header-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <p className="form-card-title">Send us a message</p>
              <p className="form-card-subtitle">Fill in a few details and our team will get back to you within 24–48 hours.</p>
            </div>
          </div>

          {status === "error" && errorMsg && (
            <div className="error-banner">{errorMsg}</div>
          )}

          {/* Section: Your Information */}
          <p className="gb-section-label"><span className="icon-badge"><IconUserBadge /></span>Your Information</p>

          {/* Row 1 — now three across, since the form has the full width to work with */}
          <div className="gb-row3">
            <div className="gb-field">
              <label htmlFor="firstName">First Name<span className="req">*</span></label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconUser /></span>
                <input className="gb-input" id="firstName" type="text" name="firstName" required autoComplete="given-name" placeholder="Jordan" />
              </div>
            </div>
            <div className="gb-field">
              <label htmlFor="lastName">Last Name<span className="req">*</span></label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconUser /></span>
                <input className="gb-input" id="lastName" type="text" name="lastName" required autoComplete="family-name" placeholder="Avery" />
              </div>
            </div>
            <div className="gb-field">
              <label htmlFor="email">Email Address<span className="req">*</span></label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconMail /></span>
                <input className="gb-input" id="email" type="email" name="email" required autoComplete="email" placeholder="you@organization.com" />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="gb-row3">
            <div className="gb-field">
              <label htmlFor="phone">Phone Number</label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconPhone /></span>
                <input className="gb-input" id="phone" type="tel" name="phone" autoComplete="tel" placeholder="+91 00000 00000" />
              </div>
            </div>
            <div className="gb-field">
              <label>Organization / Institution</label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconBuilding /></span>
                <input className="gb-input" type="text" name="organization" placeholder="Your organization or institution" />
              </div>
            </div>
            <div className="gb-field">
              <label>Website (Optional)</label>
              <div className="gb-input-wrap">
                <span className="gb-input-icon"><IconGlobe /></span>
                <input className="gb-input" type="url" name="website" placeholder="https://" />
              </div>
            </div>
          </div>

          {/* Section: Project Information */}
          <p className="gb-section-label"><span className="icon-badge"><IconBriefcase /></span>Project Information</p>

          {/* Row 3 */}
          <div className="gb-row2">
            <div className="gb-field">
              <label>Inquiry Type<span className="req">*</span></label>
              <select className="gb-select" name="inquiryType" required defaultValue="">
                <option value="" disabled>Select an option</option>
                {INQUIRY_TYPES.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className="gb-field">
              <label>I am a...<span className="req">*</span></label>
              <select className="gb-select" name="iAm" required defaultValue="">
                <option value="" disabled>Select an option</option>
                {I_AM_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Row 4 */}
          <div className="gb-field">
            <label>Areas of Interest</label>
            <div className="gb-check-grid">
              {INTEREST_AREAS.map(area => (
                <label key={area} className="gb-check">
                  <input
                    type="checkbox"
                    checked={interests.includes(area)}
                    onChange={() => toggleInterest(area)}
                  />
                  {area}
                </label>
              ))}
            </div>
          </div>

          {/* Row 5 */}
          <div className="gb-field">
            <label>Project Timeline</label>
            <select className="gb-select" name="timeline" defaultValue="">
              <option value="" disabled>Select a timeline</option>
              {TIMELINES.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {/* Section: Additional Details */}
          <p className="gb-section-label"><span className="icon-badge"><IconDoc /></span>Additional Details</p>

          {/* Row 6 */}
          <div className="gb-field">
            <label htmlFor="subject">Subject<span className="req">*</span></label>
            <input className="gb-input" id="subject" type="text" name="subject" required placeholder="A short summary of your inquiry" />
          </div>

          {/* Row 7 */}
          <div className="gb-field">
            <label htmlFor="message">How can we help?<span className="req">*</span></label>
            <textarea className="gb-textarea" id="message" name="message" required placeholder="Tell us about your goals, challenges, or the project you'd like to discuss." />
          </div>

          {/* Row 8 */}
          <div className="gb-field">
            <label>Attachment (Optional)</label>
            <label className="gb-upload">
              <input
                type="file"
                name="attachment"
                onChange={e => setFileName(e.target.files?.[0]?.name ?? null)}
              />
              <span className="gb-upload-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </span>
              <p style={{ fontFamily: J, fontWeight: 600, fontSize: "0.86rem", color: INK, margin: 0 }}>
                {fileName ?? "Click to attach a file"}
              </p>
              <p style={{ fontFamily: J, fontWeight: 400, fontSize: "0.78rem", color: INK_SOFT, margin: 0 }}>
                Attach a proposal, brief, requirements document, or presentation.
              </p>
            </label>
          </div>

          {/* Row 9 */}
          <label className="gb-consent">
            <input type="checkbox" name="updates" />
            Keep me updated on Greenbit's research, products, and announcements.
          </label>

          <button className="gb-submit" type="submit" disabled={status === "sending"}>
            {status === "sending" ? (<><span className="spinner" />Sending...</>) : (
              <>
                Send Message
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  
                </svg>
              </>
            )}
          </button>

          <p style={{ fontFamily: J, fontWeight: 400, fontSize: "0.76rem", lineHeight: 1.7, color: "rgba(15,46,37,0.45)", margin: 0, textAlign: "center" }}>
            By submitting this form, you agree to be contacted by Greenbit Solutions regarding your inquiry.
          </p>
        </div>
      </form>
    </Reveal>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function ConnectWithUs() {
  useSEO(CONTACT_SEO);
  return (
    <main style={{ background: SAGE, minHeight: "100vh", overflowX: "hidden", maxWidth: "100%" }}>
      <PageStyles />
      <Navbar />

      {/* Hero: copy on top, full-width horizontal form below */}
      <section aria-label="Contact form" style={{ position: "relative", background: `linear-gradient(180deg, #B4C8B8 0%, ${SAGE} 35%, #C7D7C8 100%)`, overflow: "hidden", paddingTop: "clamp(96px,10vw,140px)", paddingBottom: "clamp(56px,7vw,90px)" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 70% 55% at 50% 0%, rgba(255,255,255,0.45) 0%, transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: MAX_W, margin: "0 auto", padding: INNER }}>
          <div className="hero-grid">
            <HeroCopy />
            <ContactForm />
          </div>
        </div>
      </section>

      <ProductsCTA />
    </main>
  );
}