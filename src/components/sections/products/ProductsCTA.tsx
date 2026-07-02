import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ── Design tokens ─────────────────────────────────────────────────────────────
const BG = "#9FB39F";
const TEXT    = "#0F2E25";
const MUTED   = "#3D6B52";
const BORDER  = "rgba(15,46,37,0.12)";
const JAKARTA = "'Plus Jakarta Sans', sans-serif";

const SITE_URL = "https://greenbitsolutions.in";

// ── Data ──────────────────────────────────────────────────────────────────────
const COMPANY_LINKS = [
  { label: "About Us",        to: "/about"      },
  { label: "Careers",         to: "/careers"    },
  { label: "Industries",      to: "/industries" },
  { label: "Contact Us", to: "/contact"    },
];

// Shortened so the footer column never wraps into 3 lines.
const PRODUCT_LINKS = [
  { label: "Conference Management Toolkit",        to: "/products/conference-toolkit" },
  { label: "Accreditation Intelligence Platform",        to: "/products/nba-naac-framework" },
  { label: "Smart IoT Home Garden Robot",   to: "/products/home-garden-robot"  },
];

// NOTE: replace remaining "#" hrefs below with real profile URLs once available.
// They are also fed into the Organization JSON-LD "sameAs" array below,
// which search engines use to connect your social profiles to this site.
// Facebook removed per request.
const SOCIAL_ICONS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/greenbitsolutions",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "https://x.com/its_greenbit",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/greenbitsolutions",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

// ── SEO: Organization structured data (JSON-LD) ──────────────────────────────
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Greenbit Solutions",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: "AI-driven solutions for a smarter, sustainable world.",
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
  sameAs: SOCIAL_ICONS
    .map((s) => s.href)
    .filter((href) => href && href !== "#"),
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: JAKARTA,
      fontSize: "0.58rem",
      fontWeight: 700,
      letterSpacing: "0.18em",
      textTransform: "uppercase" as const,
      color: MUTED,
      margin: "0 0 16px 0",
      padding: 0,
    }}>
      {children}
    </p>
  );
}

// NOTE: whiteSpace defaults to "nowrap" for the tidy desktop look, but the
// long product names need to be allowed to wrap on narrow screens — see the
// ".gb-footer-links a { white-space: normal !important; }" mobile override
// in the <style> block below (which beats this inline style at <=600px).
function NavItem({
  children,
  href,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="gb-footer-navlink"
      style={{
        fontFamily: JAKARTA,
        fontSize: "0.75rem",
        fontWeight: 400,
        color: TEXT,
        lineHeight: 1.45,
        textDecoration: "none",
        display: "inline-block",
        whiteSpace: "nowrap",
        transition: "opacity 0.18s ease",
        padding: "2px 0",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.5"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
    >
      {children}
    </a>
  );
}

const staticTextStyle: React.CSSProperties = {
  fontFamily: JAKARTA,
  fontSize: "0.75rem",
  fontWeight: 400,
  color: TEXT,
  lineHeight: 1.45,
  cursor: "default",
  userSelect: "none" as const,
};

const colListStyle: React.CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  alignItems: "flex-start",
};

// ── Footer ────────────────────────────────────────────────────────────────────
export default function Footer() {
  const navigate = useNavigate();

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    navigate(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Floating button should only appear once the footer is actually in view —
  // showing it everywhere else on the page is pointless.
  const footerRef = useRef<HTMLElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowScrollTop(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      role="contentinfo"
      itemScope
      itemType="https://schema.org/Organization"
      style={{ background: BG, borderTop: `1px solid ${BORDER}`, fontFamily: JAKARTA }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
      />
      <meta itemProp="name" content="Greenbit Solutions" />
      <meta itemProp="url" content={SITE_URL} />

      {/* Wider container so the link grid has more room to breathe — fixes
          product names wrapping / column feeling compressed on product pages */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>

        {/* ── Brand + contact (left) + link columns (right) ── */}
        <div
          className="gb-footer-outer"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "clamp(28px, 4vw, 48px)",
            paddingTop: "12px",
            paddingBottom: "16px",
            alignItems: "start",
          }}
        >

          {/* LEFT — Brand + Contact */}
          <div className="gb-footer-brand" style={{ display: "flex", flexDirection: "column" }}>
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{ display: "inline-block", marginBottom: "6px" }}
            >
              <img
                className="gb-footer-logo"
                src="/logo.png"
                alt="Greenbit Solutions logo"
                itemProp="logo"
                width={180}
                height={180}
                loading="lazy"
                style={{ height: "clamp(96px, 14vw, 180px)", width: "auto", objectFit: "contain", display: "block", marginTop: "clamp(-40px, -5vw, -56px)" }}
              />
            </Link>

            <address
              className="gb-footer-address"
              style={{
                fontStyle: "normal",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "flex-start",
                marginTop: "clamp(-20px, -2vw, -32px)",
                marginLeft: "4px",
              }}
            >
              <span
                style={{
                  ...staticTextStyle,
                  color: MUTED,
                  lineHeight: 1.6,
                  maxWidth: "270px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "6px",
                }}
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  style={{ flexShrink: 0, marginTop: "3px" }}
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <span itemProp="streetAddress">196G, Second Floor, F-Block Sector 57</span>,{" "}
                  <span itemProp="addressLocality">Gurugram</span>,{" "}
                  <span itemProp="addressRegion">Haryana</span> –{" "}
                  <span itemProp="postalCode">122001</span>
                  <br />
                  <span itemProp="addressCountry">India</span>
                </span>
              </span>
              <NavItem href="mailto:info@greenbitsolutions.in">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flexShrink: 0 }}>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                  <span itemProp="email">info@greenbitsolutions.in</span>
                </span>
              </NavItem>
              <NavItem href="tel:+919467424674">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flexShrink: 0 }}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                  <span itemProp="telephone">+91 9467424674</span>
                </span>
              </NavItem>
            </address>

            {/* Social icons — sit directly under the phone number */}
            <div
              className="gb-footer-social"
              style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "16px", marginLeft: "4px" }}
            >
              {SOCIAL_ICONS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: `1px solid ${BORDER}`,
                    color: MUTED,
                    background: "transparent",
                    flexShrink: 0,
                    textDecoration: "none",
                    transition: "background 0.18s ease, color 0.18s ease, transform 0.18s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(15,46,37,0.06)";
                    el.style.color = TEXT;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "transparent";
                    el.style.color = MUTED;
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Company · Products · Legal */}
          <nav
            className="gb-footer-links"
            aria-label="Footer"
            style={{
              display: "grid",
              // fr-based so the available width is divided evenly, with
              // Products getting a bit more room for its longer labels.
              gridTemplateColumns: "1fr 1.4fr 1fr",
              columnGap: "clamp(24px, 3vw, 56px)",
              rowGap: "28px",
              alignItems: "start",
              marginTop: "clamp(20px, 3vw, 32px)",
            }}
          >
            {/* Company */}
            <div>
              <ColHeading>Company</ColHeading>
              <ul style={colListStyle} className="gb-footer-collist">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <NavItem href={link.to} onClick={(e) => goTo(e, link.to)}>{link.label}</NavItem>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <ColHeading>Products</ColHeading>
              <ul style={colListStyle} className="gb-footer-collist">
                {PRODUCT_LINKS.map((p) => (
                  <li key={p.label}>
                    <NavItem href={p.to} onClick={(e) => goTo(e, p.to)}>{p.label}</NavItem>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <ColHeading>Legal</ColHeading>
              <ul style={colListStyle} className="gb-footer-collist">
                {["Privacy Policy", "Terms of Use"].map((item) => (
                  <li key={item}>
                    <span style={staticTextStyle}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* ── Bottom bar — enterprise style ── */}
        <div
          className="gb-footer-bottom"
          style={{
            borderTop: `1px solid ${BORDER}`,
            minHeight: "73px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 0",
          }}
        >
          <span
            className="gb-footer-copy"
            style={{
              fontFamily: JAKARTA,
              fontSize: "0.78rem",
              color: MUTED,
              cursor: "default",
              userSelect: "none" as const,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            © {new Date().getFullYear()} Greenbit Solutions. All rights reserved.
          </span>
        </div>

      </div>

      {/* Floating back-to-top button — detached from the footer, fixed to
          the viewport corner, only visible once the page has scrolled */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className="gb-scroll-top-fab"
        style={{
          position: "fixed",
          right: "24px",
          bottom: "24px",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: `1px solid ${TEXT}`,
          background: TEXT,
          color: BG,
          cursor: "pointer",
          padding: 0,
          boxShadow: "0 4px 14px rgba(15,46,37,0.25)",
          opacity: showScrollTop ? 1 : 0,
          transform: showScrollTop ? "translateY(0) scale(1)" : "translateY(8px) scale(0.9)",
          pointerEvents: showScrollTop ? "auto" : "none",
          transition: "opacity 0.25s ease, transform 0.25s ease, background 0.2s ease",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = MUTED;
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = TEXT;
        }}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .gb-footer-outer { grid-template-columns: 1fr !important; gap: 36px !important; }
          .gb-footer-links { grid-template-columns: 1fr 1fr !important; column-gap: 32px !important; row-gap: 28px !important; justify-content: start !important; }
        }

        @media (max-width: 600px) {
          .gb-footer-outer { grid-template-columns: 1fr !important; padding-top: 32px !important; padding-bottom: 28px !important; gap: 28px !important; }

          /* Long product names ("NBA / NAAC Evaluation & Visualization
             Framework") were getting clipped because NavItem's inline
             whiteSpace:nowrap held even inside a squeezed 2-col grid.
             Stack every footer section full-width and let text wrap. */
          .gb-footer-links {
            grid-template-columns: 1fr !important;
            row-gap: 30px !important;
          }
          .gb-footer-navlink,
          .gb-footer-address span,
          .gb-footer-collist span {
            white-space: normal !important;
          }
          .gb-footer-collist { gap: 11px !important; }
          .gb-footer-navlink { line-height: 1.5 !important; }

          .gb-footer-logo { height: clamp(72px, 22vw, 110px) !important; margin-top: 0 !important; }
          .gb-footer-address { margin-top: 14px !important; }
          .gb-footer-brand .gb-footer-social { justify-content: flex-start !important; margin-top: 18px !important; }

          .gb-footer-bottom {
            min-height: auto !important;
            padding: 20px 0 24px !important;
          }
          .gb-footer-copy { white-space: normal !important; text-align: center !important; }

          .gb-scroll-top-fab { right: 16px !important; bottom: 16px !important; width: 40px !important; height: 40px !important; }
        }
      `}</style>
    </footer>
  );
}