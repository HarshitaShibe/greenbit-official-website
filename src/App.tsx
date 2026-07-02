import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useSEO } from "./hooks/useSEO";

import Navbar  from "./components/layout/Navbar";


import Hero                from "./components/sections/Hero";
import EditorialTransition from "./components/sections/products/EditorialTransition";
import Products            from "./components/sections/products/Products";

import AboutUs    from "./pages/AboutUs";
import Careers    from "./pages/Careers";
import Industries from "./pages/Industries";
import Contact    from "./pages/Contact";

import ConferenceToolkit from "./pages/products/ConferenceToolkit";
import NbaNaacFramework  from "./pages/products/NbaNaacFramework";
import HomeGardenRobot   from "./pages/products/HomeGardenRobot";

// ── Scroll to top on every route change ─────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

// ── Home ─────────────────────────────────────────────────────────────────────
function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useSEO({
    title: "Greenbit Solutions — Engineering Intelligence for Sustainable Impact",
    description:
      "Greenbit builds intelligent systems that simplify complexity, automate operations and create measurable impact — across education, sustainability, infrastructure and AI.",
    path: "/",
    keywords:
      "Greenbit Solutions, intelligent systems, AI automation, sustainable technology, research-driven, conference management, NBA NAAC accreditation, IoT garden robot, Gurugram Haryana",
    jsonLd: {
      "@context": "https://schema.org",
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
          addressCountry: "IN",
        },
    },
  });

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!scrollTo) return;
    navigate(".", { replace: true, state: null });
    requestAnimationFrame(() => {
      document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [location, navigate]);

  return (
    <>
      <Hero />
      <EditorialTransition />
      <Products />
    </>
  );
}

// ── Navbar visibility ─────────────────────────────────────────────────────────
// Pages that render their own <Navbar /> internally — global Navbar is suppressed
const SELF_NAV_ROUTES = ["/about", "/careers", "/industries", "/contact"];

function rendersOwnNavbar(pathname: string) {
  return SELF_NAV_ROUTES.includes(pathname) || pathname.startsWith("/products/");
}

function ConditionalNavbar() {
  const { pathname } = useLocation();
  if (rendersOwnNavbar(pathname)) return null;
  return <Navbar />;
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ConditionalNavbar />

      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/about"      element={<AboutUs />} />
        <Route path="/careers"    element={<Careers />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact"    element={<Contact />} />

        <Route path="/products/conference-toolkit" element={<ConferenceToolkit />} />
        <Route path="/products/nba-naac-framework"  element={<NbaNaacFramework />} />
        <Route path="/products/home-garden-robot"   element={<HomeGardenRobot />} />
      </Routes>

    </BrowserRouter>
  );
}