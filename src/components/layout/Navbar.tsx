import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

type NavLink = {
  label: string;
  to: string;
  kind: "route" | "section";
};

const NAV_LINKS: NavLink[] = [
  { label: "About Us",        to: "/about",      kind: "route"   },
  { label: "Products",        to: "products",    kind: "section" },
  { label: "Industries",      to: "/industries", kind: "route"   },
  { label: "Careers",         to: "/careers",    kind: "route"   },
  { label: "Contact Us", to: "/contact",    kind: "route"   },  // → opens /contact page
];

const DARK_HERO_ROUTES = ["/", "/about"];

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [scrolled,       setScrolled]       = useState(false);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [capsuleEntered, setCapsuleEntered] = useState(false);
  const [activeSection,  setActiveSection]  = useState<string | null>(null);

  const darkHero = DARK_HERO_ROUTES.includes(pathname);
  const onLight  = !darkHero;
  const darkText = onLight || scrolled;

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.85;
      const isPast    = window.scrollY > threshold;
      setScrolled(isPast);
      if (isPast && !capsuleEntered) setTimeout(() => setCapsuleEntered(true), 80);

      // Scroll-spy for the "Products" section — recalculated on every
      // scroll tick (not just once on mount), so it keeps working even if
      // the #products element mounts a moment after the navbar does.
      if (pathname === "/") {
        const el = document.getElementById("products");
        if (el) {
          const rect   = el.getBoundingClientRect();
          const inView = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.15;
          setActiveSection(inView ? "products" : null);
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [capsuleEntered, pathname]);

  useEffect(() => {
    if (pathname !== "/") setActiveSection(null);
  }, [pathname]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => {
    e.preventDefault();
    setMenuOpen(false);

    if (link.kind === "route") {
      // Always navigate to the page top — no scroll-to-section
      setActiveSection(null);
      navigate(link.to);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // "Products" section scroll — only on home. The scroll-spy in the
    // scroll handler above takes over from here and flips activeSection
    // on/off as the section actually enters/leaves the viewport.
    if (pathname === "/") {
      document.getElementById(link.to)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: link.to } });
    }
  };

  const hrefFor = (link: NavLink) =>
    link.kind === "route" ? link.to : `/#${link.to}`;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Active-link detection.
  // Route links: active on exact match or nested path.
  // Section link ("Products"): NOT active by default just for being on the
  // home route — only becomes active once the user actually clicks it
  // (tracked via activeSection). Swap for a real scroll-spy
  // (IntersectionObserver on #products) if you want it to track scroll
  // position instead of clicks.
  const isActive = (link: NavLink) => {
    if (link.kind === "route") {
      return pathname === link.to || pathname.startsWith(`${link.to}/`);
    }
    return pathname === "/" && activeSection === link.to;
  };

  // ---- Premium sage/emerald palette (muted, not bright startup-green) ----
  const TEXT_DARK  = "#21352B"; // softened from #1e3a2e
  const TEXT_LIGHT = "rgba(255,255,255,0.92)"; // brighter for readability over dark hero

  // Mobile hamburger theming: on /about the hero behind the capsule is
  // light, so the button flips to a white circle with dark lines; every
  // other page keeps the brand-green circle with white lines.
  const isAboutPage     = pathname === "/about";
  const hamburgerBg     = isAboutPage ? "#FFFFFF" : TEXT_DARK;
  const hamburgerIcon   = isAboutPage ? TEXT_DARK : "#FFFFFF";
  const hamburgerBorder = isAboutPage ? "1px solid rgba(33,53,43,0.12)" : "1px solid rgba(255,255,255,0.14)";

  const SOLID_GLASS: React.CSSProperties = {
    background:       "rgba(244,246,241,0.45)", // properly translucent — see the page through it
    border:           "1px solid rgba(255,255,255,0.35)",
    boxShadow:        "0 12px 32px rgba(17,33,24,0.12), 0 2px 8px rgba(17,33,24,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
    backdropFilter:   "blur(20px) saturate(160%)",
    WebkitBackdropFilter: "blur(20px) saturate(160%)",
  };

  const getCapsuleStyle = (): React.CSSProperties => {
    if (onLight) {
      return {
        transform:  "translateX(-50%) translateY(0px)",
        opacity:    1,
        ...SOLID_GLASS,
        transition: "background 0.4s, box-shadow 0.4s, transform 0.4s",
      };
    }
    if (!scrolled) {
      return {
        transform:        "translateX(-50%) translateY(0px)",
        opacity:          1,
        background:       "rgba(255,255,255,0.08)",
        border:           "1px solid rgba(255,255,255,0.16)",
        boxShadow:        "0 2px 24px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.06)",
        backdropFilter:   "blur(16px) saturate(140%)",
        WebkitBackdropFilter: "blur(16px) saturate(140%)",
        transition:       "all 0.5s cubic-bezier(0.4,0,0.2,1)",
      };
    }
    if (!capsuleEntered) {
      return {
        transform:  "translateX(-50%) translateY(-8px) scale(0.96)",
        opacity:    0,
        ...SOLID_GLASS,
        transition: "none",
      };
    }
    return {
      transform:  "translateX(-50%) translateY(16px) scale(1)",
      opacity:    1,
      ...SOLID_GLASS,
      transition: "transform 0.65s cubic-bezier(0.34,1.2,0.64,1), opacity 0.45s cubic-bezier(0.4,0,0.2,1), background 0.5s, box-shadow 0.5s",
    };
  };

  // Gradient ring used for the active-link pill. Lightened + semi-transparent
  // so it reads as a premium tint rather than a heavy dark block — especially
  // important over the dark hero, where a fully opaque dark-green pill was
  // eating the text's contrast.
  const ACTIVE_GRADIENT = "linear-gradient(120deg, rgba(137,167,150,0.75) 0%, rgba(102,133,113,0.75) 50%, rgba(71,110,88,0.75) 100%)";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" style={{ height: "80px", pointerEvents: "none" }}>
        <nav
          className="mx-auto flex h-20 max-w-7xl items-center px-4 sm:px-6 lg:px-14"
          style={{ position: "relative", pointerEvents: "none" }}
        >
          {/* Logo */}
          <a
            href="/"
            aria-label="Greenbit Solutions home"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 shrink-0"
            style={{
              opacity:    scrolled ? 0 : 1,
              transform:  scrolled ? "translateY(-8px)" : "translateY(0)",
              transition: "opacity 0.45s cubic-bezier(0.4,0,0.2,1), transform 0.45s cubic-bezier(0.4,0,0.2,1)",
              pointerEvents: scrolled ? "none" : "auto",
            }}
          >
            <img
              src={pathname === "/about" ? "/logo_lighter.png" : "/logo.png"}
              alt="Greenbit Solutions"
              style={{ height: "150px", width: "auto", objectFit: "contain" }}
            />
          </a>

          {/* Desktop capsule */}
          <div
            className="hidden lg:flex items-center gap-0.5"
            style={{
              position:     "absolute",
              left:         "50%",
              pointerEvents:"auto",
              padding:      "5px 6px",
              borderRadius: "100px",
              ...getCapsuleStyle(),
            }}
          >
            {NAV_LINKS.map((link, i) => {
              const active = isActive(link);

              return (
                <div key={link.label} className="flex items-center">
                  {/* Divider before every link except the first, so each
                      word in the nav gets its own separator — not just a
                      couple of hand-picked spots. */}
                  {i > 0 && (
                    <div
                      aria-hidden="true"
                      style={{
                        width:        "1px",
                        height:       "14px",
                        margin:       "0 4px",
                        background:   darkText ? "rgba(33,53,43,0.14)" : "rgba(255,255,255,0.16)",
                        borderRadius: "1px",
                        flexShrink:   0,
                      }}
                    />
                  )}

                  {/* Active pill: solid gradient fill + white text, so it's
                      unmistakably different from inactive links — not just
                      a weight/tint change but an actual colour break. */}
                  <div
                    style={{
                      padding:      "0px",
                      borderRadius: "100px",
                      boxShadow:    active ? "0 4px 12px rgba(47,93,69,0.20)" : "none",
                      transition:   "box-shadow 0.3s ease",
                    }}
                  >
                    <a
                      href={hrefFor(link)}
                      onClick={(e) => go(e, link)}
                      aria-current={active ? "page" : undefined}
                      style={{
                        padding:        "6px 14px",
                        borderRadius:   "100px",
                        fontSize:       "13px",
                        fontWeight:     500,
                        letterSpacing:  "-0.01em",
                        textDecoration: "none",
                        whiteSpace:     "nowrap",
                        display:        "flex",
                        alignItems:     "center",
                        transition:     "background 0.25s ease, color 0.18s",
                        color: active
                          ? "#ffffff"
                          : (darkText ? TEXT_DARK : TEXT_LIGHT),
                        background:     active ? ACTIVE_GRADIENT : "transparent",
                        backdropFilter: active ? "blur(8px)" : "none",
                        WebkitBackdropFilter: active ? "blur(8px)" : "none",
                        textShadow:     active && !darkText ? "0 1px 3px rgba(0,0,0,0.25)" : "none",
                      }}
                      onMouseEnter={(e) => {
                        if (active) return;
                        e.currentTarget.style.background = darkText ? "rgba(47,93,69,0.08)" : "rgba(255,255,255,0.11)";
                        e.currentTarget.style.color      = darkText ? TEXT_DARK : "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        if (active) return;
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color      = darkText ? TEXT_DARK : TEXT_LIGHT;
                      }}
                    >
                      {link.label}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / tablet hamburger — a filled circle so it reads as a
              real tappable control, themed per-page: white circle + dark
              lines on /about, brand-green circle + white lines elsewhere. */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 lg:hidden"
            style={{
              color:         hamburgerIcon,
              background:    hamburgerBg,
              border:        hamburgerBorder,
              boxShadow:     isAboutPage
                ? "0 2px 10px rgba(15,46,37,0.12)"
                : "0 4px 14px rgba(15,46,37,0.28)",
              marginLeft:    "auto",
              pointerEvents: "auto",
            }}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      {/* Floating "back to top / home" button — appears the moment the logo
          fades out (same `scrolled` flag drives both), so it fills the gap
          left by the logo instead of only showing up near the footer. */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className="gb-nav-scroll-top-fab"
        style={{
          position:      "fixed",
          right:         "24px",
          bottom:        "24px",
          zIndex:        50,
          display:       "flex",
          alignItems:    "center",
          justifyContent:"center",
          width:         "44px",
          height:        "44px",
          borderRadius:  "50%",
          border:        `1px solid ${TEXT_DARK}`,
          background:    TEXT_DARK,
          color:         "#F4F6F1",
          cursor:        "pointer",
          padding:       0,
          boxShadow:     "0 4px 14px rgba(15,46,37,0.25)",
          opacity:       scrolled ? 1 : 0,
          transform:     scrolled ? "translateY(0) scale(1)" : "translateY(8px) scale(0.9)",
          pointerEvents: scrolled ? "auto" : "none",
          transition:    "opacity 0.25s ease, transform 0.25s ease, background 0.2s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.background = "#3D6B52";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.background = TEXT_DARK;
        }}
      >
        <svg className="gb-nav-scroll-top-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* Mobile / tablet drawer */}
      {menuOpen && (
        <div
          className="fixed inset-x-0 top-20 z-40 lg:hidden"
          style={{
            backgroundColor:    "rgba(244,246,241,0.95)",
            backdropFilter:     "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderBottom:       "1px solid rgba(33,53,43,0.08)",
          }}
        >
          <ul className="flex flex-col px-6 py-4 gap-0">
            {NAV_LINKS.map((link) => {
              const active = isActive(link);
              return (
                <li key={link.label}>
                  <a
                    href={hrefFor(link)}
                    onClick={(e) => go(e, link)}
                    aria-current={active ? "page" : undefined}
                    className="block py-3.5 font-sans text-[15px]"
                    style={{
                      color:        TEXT_DARK,
                      fontWeight:   500,
                      borderBottom: "1px solid rgba(33,53,43,0.06)",
                      letterSpacing:"-0.01em",
                      paddingLeft:  active ? "12px" : "0px",
                      borderLeft:   active ? "3px solid #55725F" : "3px solid transparent",
                      transition:   "padding-left 0.2s, border-left 0.2s",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 600px) {
          .gb-nav-scroll-top-fab  { right: 14px !important; bottom: 14px !important; width: 34px !important; height: 34px !important; }
          .gb-nav-scroll-top-icon { width: 13px !important; height: 13px !important; }
        }
      `}</style>
    </>
  );
}