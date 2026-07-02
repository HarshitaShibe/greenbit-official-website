import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import Navbar from "../components/layout/Navbar";
import ProductsCTA from "../components/sections/products/ProductsCTA";
import { useSEO } from "../hooks/useSEO";

const J          = "'Plus Jakarta Sans', sans-serif";
const DARK       = "#112118";
const CREAM      = "#F4F6F1";
const ACCENT     = "#4aad80";
const GREEN_MID  = "#2F7A5D";
const CARD_TINTS = ["#D6E2D6", "#DBE6DB", "#D2DFD3", "#DDE7DC", "#D9E4D9", "#CFDDD0"];

/* ── SEO config (uses the shared useSEO hook) ─────────────────────────────── */
const ABOUT_SEO = {
  title: "About Us | Greenbit Solutions",
  description:
    "Greenbit designs and deploys intelligent systems for education, sustainability, infrastructure and institutional transformation. Discover our mission, vision and the team building research-driven technology that matters.",
  path: "/about",
  keywords:
    "Greenbit, about Greenbit, intelligent infrastructure, sustainable innovation, inclusive technology, research-driven technology, AI for good, sustainable technology company, mission vision objective, technology for communities",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Us | Greenbit Solutions",
    url: "https://greenbitsolutions.in/about",
    description:
      "Greenbit designs and deploys intelligent systems for education, sustainability, infrastructure and institutional transformation.",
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
        addressCountry: "IN",
},
    },
  },
};

/* ── reduced-motion hook ─────────────────────────────────────────────────── */
function usePrefersReduced() {
  const [r] = useState(
    () => typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion:reduce)").matches
  );
  return r;
}

/* ── low-wifi / slow-network detection hook ───────────────────────────────
   Returns true when the visitor is on slow/weak wifi (or a low-end device),
   in which case we skip the WebGL orb entirely and show a static fallback
   image instead. Two detection paths:

   1. Network Information API (navigator.connection) — Chrome/Edge/Android
      only. Reads effectiveType (2G/3G) and Data Saver mode directly, and
      stays live: if the person walks from good wifi to a weak signal mid-
      session, this re-evaluates via the "change" event.

   2. Real bandwidth probe — for Safari/Firefox/iOS, which don't expose
      navigator.connection at all. We time an actual download of the small
      320px fallback webp (~2.6KB) and compute effective kbps. Below the
      threshold = slow wifi. Runs once per tab session (cached in
      sessionStorage) so we don't re-probe on every route change.

   Also treats being fully offline as low-fi (nothing to lose by rendering
   a static image instead of trying to boot WebGL), and low-end devices
   (low RAM + low CPU cores) as a safety net regardless of network speed. */
function useLowFiMode() {
  const [lowFi, setLowFi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const nav = navigator as any;
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;

    const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
    const lowCores  = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
    const lowEndDevice = lowMemory && lowCores;

    let noWebGL = false;
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      noWebGL = !gl;
    } catch {
      noWebGL = true;
    }

    const offline = typeof navigator !== "undefined" && navigator.onLine === false;

    // Path 1: Network Information API available (Chrome/Edge/Android)
    if (conn) {
      const computeSlowConn = () => {
        const effType = conn.effectiveType || "";
        return conn.saveData === true || ["slow-2g", "2g", "3g"].includes(effType);
      };
      const evaluate = () => setLowFi(computeSlowConn() || noWebGL || lowEndDevice || offline);
      evaluate();
      if (typeof conn.addEventListener === "function") {
        conn.addEventListener("change", evaluate);
        return () => conn.removeEventListener("change", evaluate);
      }
      return;
    }

    // Immediately flag the safety-net conditions even before the probe runs
    if (noWebGL || lowEndDevice || offline) {
      setLowFi(true);
      if (offline) return; // no point probing bandwidth with no connection
    }

    // Path 2: no Connection API (Safari/Firefox/iOS) — measure real download speed
    const cacheKey = "gb_netspeed_slow";
    const cached = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(cacheKey) : null;
    if (cached !== null) {
      if (cached === "1") setLowFi(true);
      return;
    }

    const probeUrl = `/images/orb-fallback-320.webp?probe=${Date.now()}`;
    const KNOWN_BYTES = 2604; // actual size of orb-fallback-320.webp
    const SLOW_KBPS_THRESHOLD = 400; // below this, treat as weak wifi

    const start = performance.now();
    fetch(probeUrl, { cache: "no-store" })
      .then((res) => res.blob())
      .then(() => {
        if (cancelled) return;
        const seconds = (performance.now() - start) / 1000;
        const kbps = (KNOWN_BYTES * 8) / 1024 / Math.max(seconds, 0.001);
        const slow = kbps < SLOW_KBPS_THRESHOLD;
        try { sessionStorage.setItem(cacheKey, slow ? "1" : "0"); } catch {}
        if (slow) setLowFi(true);
      })
      .catch(() => {
        // probe failed (e.g. asset not deployed yet) — don't force fallback
        // on this signal alone, safety-net checks above already applied
      });

    return () => { cancelled = true; };
  }, []);

  return lowFi;
}

function hexToVec3(hex: string) {
  const v = hex.replace("#", "");
  return new THREE.Vector3(
    parseInt(v.slice(0, 2), 16) / 255,
    parseInt(v.slice(2, 4), 16) / 255,
    parseInt(v.slice(4, 6), 16) / 255
  );
}

// ── PageStyles ────────────────────────────────────────────────────────────────
function PageStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { overflow-x: hidden; max-width: 100%; }

      /* ── Curved panel system ── */
      .curve-panel {
        position: relative;
        border-top-left-radius: clamp(24px, 4vw, 48px);
        border-top-right-radius: clamp(24px, 4vw, 48px);
        margin-top: -44px;
      }
      .curve-panel::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 80px;
        border-top-left-radius: clamp(24px, 4vw, 48px);
        border-top-right-radius: clamp(24px, 4vw, 48px);
        pointer-events: none;
        z-index: 1;
      }
      .curve-panel-light::before {
        background: linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, transparent 100%);
      }
      .curve-panel-dark::before {
        background: linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 100%);
      }
      .z2 { z-index: 2; }
      .z3 { z-index: 3; }
      .z4 { z-index: 4; }
      .z5 { z-index: 5; }

      /* ── Tabs ── */
      .dm-tabs {
        display: flex; gap: 0; justify-content: center;
        border-bottom: 1px solid rgba(188,208,192,0.15);
        margin-bottom: clamp(40px,6vw,88px);
        flex-wrap: wrap;
      }
      .dm-tab {
        font-family: ${J}; font-size: 0.82rem; font-weight: 600;
        letter-spacing: 0.06em; text-transform: uppercase;
        color: rgba(188,208,192,0.45); padding: 12px 22px;
        border: none; background: none; cursor: pointer;
        border-bottom: 2px solid transparent; margin-bottom: -1px;
        transition: color 0.2s, border-color 0.2s;
        white-space: nowrap;
      }
      .dm-tab:hover  { color: rgba(188,208,192,0.75); }
      .dm-tab.active { color: ${CREAM}; border-bottom-color: ${ACCENT}; }

      /* ── Pillar cards ── */
      .pillar-card {
        transition: transform .5s cubic-bezier(.22,1,.36,1),
                    box-shadow .5s cubic-bezier(.22,1,.36,1),
                    border-color .4s;
      }
      .pillar-card:hover {
        transform: translateY(-8px) scale(1.01);
        box-shadow: 0 24px 56px rgba(15,46,37,.14);
        border-color: rgba(47,93,69,.24) !important;
      }

      /* ── Differentiator columns ── */
      .diff-col {
        padding: clamp(20px,3vw,40px) 0;
        border-top: 1px solid rgba(188,208,192,0.12);
        position: relative; cursor: default;
      }
      .diff-col::before {
        content: ''; position: absolute; top: -1px; left: 0;
        height: 2px; width: 0; background: ${ACCENT};
        transition: width 0.5s cubic-bezier(.22,1,.36,1);
      }
      .diff-col:hover::before { width: 100%; }

      /* ── Drives list ── */
      .drives-item {
        display: flex; align-items: center; gap: 16px;
        padding: clamp(10px,1.5vw,17px) 0;
        cursor: default;
        transition: padding-left 0.3s cubic-bezier(.22,1,.36,1);
      }
      .drives-item:hover { padding-left: 10px; }
      .drives-dot {
        width: 9px; height: 9px; border-radius: 50%;
        flex-shrink: 0; transition: transform 0.3s;
      }
      .drives-item:hover .drives-dot { transform: scale(1.5); }

      /* ── People cards ── */
      .people-card {
        transition:
          transform .5s cubic-bezier(.22,1,.36,1),
          box-shadow .5s cubic-bezier(.22,1,.36,1);
      }
      .people-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 24px 56px rgba(15,46,37,.13);
      }

      /* ── Layout grids ── */
      .two-col-editorial {
        display: grid;
        grid-template-columns: 1.22fr 0.78fr;
        gap: clamp(32px,6vw,100px);
        align-items: start;
      }
      .two-col-mission {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: clamp(32px,6vw,100px);
        align-items: start;
      }
      .two-col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: clamp(28px,6vw,96px);
        align-items: start;
      }
      .people-layout {
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: clamp(32px,6vw,100px);
        align-items: center;
      }
      .pillar-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: clamp(12px,2vw,22px);
      }
      .diff-grid {
        display: grid;
        grid-template-columns: repeat(4,1fr);
        gap: 0;
        column-gap: clamp(16px,3vw,40px);
        row-gap: clamp(8px, 2vw, 0px);
      }
      .people-cards {
        display: grid;
        grid-template-columns: repeat(3,1fr);
        gap: clamp(12px,2vw,22px);
      }

      /* ── Hero orb: size is computed dynamically in JS from the text's
             measured bounding box (see AboutHero), so it always exactly
             fits whatever the text actually renders as on that device.
             The low-fi fallback image lives inside the same sized
             container, so it inherits identical responsive behavior. ── */
      .about-hero-copy {
        max-width: min(34ch, 80vw);
      }

      /* ── Responsive ── */
      @media (max-width: 1024px) {
        .diff-grid { grid-template-columns: repeat(2,1fr); }
        .two-col-editorial { grid-template-columns: 1fr 1fr; }
      }
      @media (max-width: 820px) {
        .people-layout { grid-template-columns: 1fr; gap: 40px; }
        .two-col-editorial { grid-template-columns: 1fr; gap: 28px; align-items: start !important; }
        .two-col-mission { grid-template-columns: 1fr; gap: 28px; }
        .two-col-editorial h2 { max-width: none !important; }
      }
      @media (max-width: 768px) {
        .two-col { grid-template-columns: 1fr; gap: 28px; }
        .diff-grid { grid-template-columns: repeat(2,1fr); row-gap: 6px; }
        .people-cards { grid-template-columns: 1fr 1fr; }
        .curve-panel { margin-top: -24px; }
      }
      @media (max-width: 600px) {
        .diff-grid    { grid-template-columns: 1fr; }
        .pillar-grid  { grid-template-columns: 1fr; }
        .people-cards { grid-template-columns: 1fr; }
        .dm-tab { padding: 10px 13px; font-size: 0.73rem; }
        .curve-panel { margin-top: -18px; }
        .about-hero-copy { padding-left: 18px !important; padding-right: 18px !important; }
        .mv-headline { max-width: none !important; }
        .mv-body { max-width: none !important; }
        .people-quote { padding-left: 14px !important; border-left-width: 2px !important; }
        .diff-col { padding-top: clamp(16px,3vw,28px) !important; padding-bottom: clamp(16px,3vw,28px) !important; }
        .diff-col p { max-width: none !important; }
      }
      @media (max-width: 480px) {
        .dm-tabs { gap: 4px; }
        .dm-tab { padding: 8px 10px; font-size: 0.68rem; letter-spacing: 0.04em; }
      }
      @media (max-width: 400px) {
        .about-hero-copy { padding-left: 16px !important; padding-right: 16px !important; }
        .pillar-card, .people-card { padding: 20px !important; }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { transition: none !important; animation: none !important; }
      }
    `}</style>
  );
}

// ── TextType (typewriter) ─────────────────────────────────────────────────────
function TextType({
  text, typingSpeed = 50, initialDelay = 0,
  showCursor = true, cursorCharacter = "|", cursorBlinkDuration = 0.5, style = {},
}: {
  text: string; typingSpeed?: number; initialDelay?: number;
  showCursor?: boolean; cursorCharacter?: string; cursorBlinkDuration?: number;
  style?: React.CSSProperties;
}) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx]             = useState(0);
  const [started, setStarted]     = useState(false);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!showCursor || !cursorRef.current) return;
    gsap.set(cursorRef.current, { opacity: 1 });
    gsap.to(cursorRef.current, { opacity: 0, duration: cursorBlinkDuration, repeat: -1, yoyo: true, ease: "power2.inOut" });
  }, [showCursor, cursorBlinkDuration]);

  useEffect(() => { const t = setTimeout(() => setStarted(true), initialDelay); return () => clearTimeout(t); }, [initialDelay]);
  useEffect(() => {
    if (!started || idx >= text.length) return;
    const t = setTimeout(() => { setDisplayed(text.slice(0, idx + 1)); setIdx(i => i + 1); }, typingSpeed);
    return () => clearTimeout(t);
  }, [started, idx, text, typingSpeed]);

  return (
    <span style={{ display: "inline", ...style }}>
      <span>{displayed}</span>
      {showCursor && (
        <span ref={cursorRef} style={{ marginLeft: "0.05em", display: "inline-block", fontWeight: 300, opacity: 1 }}>
          {cursorCharacter}
        </span>
      )}
    </span>
  );
}

function TypedHeadline({ text, style }: { text: string; style: React.CSSProperties }) {
  const reduce = usePrefersReduced();
  const base: React.CSSProperties = { ...style, display: "block", margin: 0 };
  return (
    <div style={{ position: "relative" }}>
      <span aria-hidden style={{ ...base, visibility: "hidden" }}>{text}</span>
      <span style={{ ...base, position: "absolute", inset: 0 }}>
        {reduce ? text : <TextType text={text} typingSpeed={42} initialDelay={350} cursorCharacter="|" cursorBlinkDuration={0.55} />}
      </span>
    </div>
  );
}

const ORB_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ORB_FRAG = `
  precision highp float;

  uniform float iTime;
  uniform vec3  iResolution;
  uniform float hue;
  uniform float hover;
  uniform float rot;
  uniform float hoverIntensity;
  uniform vec3  backgroundColor;
  varying vec2  vUv;

  vec3 rgb2yiq(vec3 c) {
    float y = dot(c, vec3(0.299, 0.587, 0.114));
    float i = dot(c, vec3(0.596, -0.274, -0.322));
    float q = dot(c, vec3(0.211, -0.523, 0.312));
    return vec3(y, i, q);
  }
  vec3 yiq2rgb(vec3 c) {
    float r = c.x + 0.956 * c.y + 0.621 * c.z;
    float g = c.x - 0.272 * c.y - 0.647 * c.z;
    float b = c.x - 1.106 * c.y + 1.703 * c.z;
    return vec3(r, g, b);
  }
  vec3 adjustHue(vec3 color, float hueDeg) {
    float hueRad = hueDeg * 3.14159265 / 180.0;
    vec3 yiq = rgb2yiq(color);
    float cosA = cos(hueRad);
    float sinA = sin(hueRad);
    float i = yiq.y * cosA - yiq.z * sinA;
    float q = yiq.y * sinA + yiq.z * cosA;
    yiq.y = i;
    yiq.z = q;
    return yiq2rgb(yiq);
  }
  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
    p3 += dot(p3, p3.yxz + 19.19);
    return -1.0 + 2.0 * fract(vec3(
      p3.x + p3.y, p3.x + p3.z, p3.y + p3.z
    ) * p3.zyx);
  }
  float snoise3(vec3 p) {
    const float K1 = 0.333333333;
    const float K2 = 0.166666667;
    vec3 i = floor(p + (p.x + p.y + p.z) * K1);
    vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
    vec3 e = step(vec3(0.0), d0 - d0.yzx);
    vec3 i1 = e * (1.0 - e.zxy);
    vec3 i2 = 1.0 - e.zxy * (1.0 - e);
    vec3 d1 = d0 - (i1 - K2);
    vec3 d2 = d0 - (i2 - K1);
    vec3 d3 = d0 - 0.5;
    vec4 h = max(0.6 - vec4(
      dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)
    ), 0.0);
    vec4 n = h * h * h * h * vec4(
      dot(d0, hash33(i)),
      dot(d1, hash33(i + i1)),
      dot(d2, hash33(i + i2)),
      dot(d3, hash33(i + 1.0))
    );
    return dot(vec4(31.316), n);
  }
  vec4 extractAlpha(vec3 colorIn) {
    float a = max(max(colorIn.r, colorIn.g), colorIn.b);
    return vec4(colorIn.rgb / (a + 1e-5), a);
  }

  const vec3 baseColor1 = vec3(0.290196, 0.678431, 0.501961);
  const vec3 baseColor2 = vec3(0.498039, 0.878431, 0.690196);
  const vec3 baseColor3 = vec3(0.058824, 0.180392, 0.145098);
  const float innerRadius = 0.6;
  const float noiseScale  = 0.65;

  float light1(float intensity, float attenuation, float dist) {
    return intensity / (1.0 + dist * attenuation);
  }
  float light2(float intensity, float attenuation, float dist) {
    return intensity / (1.0 + dist * dist * attenuation);
  }

  vec4 draw(vec2 uv) {
    vec3 color1 = adjustHue(baseColor1, hue);
    vec3 color2 = adjustHue(baseColor2, hue);
    vec3 color3 = adjustHue(baseColor3, hue);

    float ang = atan(uv.y, uv.x);
    float len = length(uv);
    float invLen = len > 0.0 ? 1.0 / len : 0.0;

    float bgLuminance = dot(backgroundColor, vec3(0.299, 0.587, 0.114));

    float n0 = snoise3(vec3(uv * noiseScale, iTime * 0.5)) * 0.5 + 0.5;
    float r0 = mix(mix(innerRadius, 1.0, 0.4), mix(innerRadius, 1.0, 0.6), n0);
    float d0 = distance(uv, (r0 * invLen) * uv);
    float v0 = light1(1.0, 10.0, d0);

    v0 *= smoothstep(r0 * 1.05, r0, len);
    float innerFade = smoothstep(r0 * 0.8, r0 * 0.95, len);
    v0 *= mix(innerFade, 1.0, bgLuminance * 0.7);
    float cl = cos(ang + iTime * 2.0) * 0.5 + 0.5;

    float a = iTime * -1.0;
    vec2 pos = vec2(cos(a), sin(a)) * r0;
    float d = distance(uv, pos);
    float v1 = light2(1.5, 5.0, d);
    v1 *= light1(1.0, 50.0, d0);

    float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
    float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);

    vec3 colBase = mix(color1, color2, cl);
    float fadeAmount = mix(1.0, 0.1, bgLuminance);

    vec3 darkCol = mix(color3, colBase, v0);
    darkCol = (darkCol + v1) * v2 * v3;
    darkCol = clamp(darkCol, 0.0, 1.0);

    vec3 lightCol = (colBase + v1) * mix(1.0, v2 * v3, fadeAmount);
    lightCol = mix(backgroundColor, lightCol, v0);
    lightCol = clamp(lightCol, 0.0, 1.0);

    vec3 finalCol = mix(darkCol, lightCol, bgLuminance);
    return extractAlpha(finalCol);
  }

  vec4 mainImage(vec2 fragCoord) {
    vec2 center = iResolution.xy * 0.5;
    float size = min(iResolution.x, iResolution.y);
    vec2 uv = (fragCoord - center) / size * 2.0;

    float s = sin(rot);
    float c = cos(rot);
    uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    uv.x += hover * hoverIntensity * 0.1 * sin(uv.y * 10.0 + iTime);
    uv.y += hover * hoverIntensity * 0.1 * sin(uv.x * 10.0 + iTime);

    return draw(uv);
  }

  void main() {
    vec2 fragCoord = vUv * iResolution.xy;
    vec4 col = mainImage(fragCoord);
    gl_FragColor = vec4(col.rgb, col.a);
  }
`;

function OrbBackground({
  hue = 0,
  hoverIntensity = 0.35,
  rotateSpeed = 0.18,
  backgroundColor = DARK,
}: {
  hue?: number;
  hoverIntensity?: number;
  rotateSpeed?: number;
  backgroundColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReduced();

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        premultipliedAlpha: false,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block;";
    renderer.domElement.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        console.warn("Orb context lost");
      },
      false
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    camera.position.z = 1;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        iTime: { value: 0 },
        iResolution: { value: new THREE.Vector3(1, 1, 1) },
        hue: { value: hue },
        hover: { value: 0 },
        rot: { value: 0 },
        hoverIntensity: { value: hoverIntensity },
        backgroundColor: { value: hexToVec3(backgroundColor) },
      },
      vertexShader: ORB_VERT,
      fragmentShader: ORB_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const setSize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      material.uniforms.iResolution.value.set(
        renderer.domElement.width,
        renderer.domElement.height,
        1
      );
    };
    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(container);

    let targetHover = 0;
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const size = Math.min(rect.width, rect.height);
      const uvX = ((e.clientX - rect.left - rect.width / 2) / size) * 2;
      const uvY = ((e.clientY - rect.top - rect.height / 2) / size) * 2;
      targetHover = Math.sqrt(uvX * uvX + uvY * uvY) < 0.8 ? 1 : 0;
    };
    const onLeave = () => { targetHover = 0; };
    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);

    const clock = new THREE.Clock();
    let raf = 0;
    let rotAcc = 0;
    let last = performance.now();

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      const dt = (now - last) * 0.001;
      last = now;

      material.uniforms.iTime.value = clock.getElapsedTime();
      material.uniforms.hover.value +=
        (targetHover - material.uniforms.hover.value) * 0.1;

      rotAcc += dt * rotateSpeed * (0.4 + 0.6 * material.uniforms.hover.value);
      material.uniforms.rot.value = rotAcc;

      renderer.render(scene, camera);
    };

    if (reduce) renderer.render(scene, camera);
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container)
        container.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0, overflow: "hidden" }}
    />
  );
}

/* ── Static fallback for low-fi conditions ─────────────────────────────────
   Sits inside the exact same orbSize-controlled, masked container as
   OrbBackground, so it inherits identical responsive sizing/positioning —
   whenever the orb would resize (mobile breakpoints, text length changes,
   window resize), this fallback resizes along with it automatically. */
function OrbFallbackImage() {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet="/images/orb-fallback-320.webp 320w, /images/orb-fallback-500.webp 500w, /images/orb-fallback-800.webp 800w, /images/orb-fallback-1200.webp 1200w"
        sizes="(max-width: 600px) 320px, (max-width: 1024px) 500px, 740px"
      />
      <img
        src="/images/orb-fallback-500.png"
        alt=""
        loading="eager"
        decoding="async"
        // @ts-ignore -- fetchPriority not yet in some React DOM type versions
        fetchPriority="high"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </picture>
  );
}

type RV = "up" | "left" | "right" | "scale";
const INIT: Record<RV,string> = { up:"translateY(32px)", left:"translateX(-40px)", right:"translateX(40px)", scale:"scale(0.95)" };

function Reveal({ children, delay = 0, variant = "up" as RV, className = "" }: {
  children: ReactNode; delay?: number; variant?: RV; className?: string;
}) {
  const ref    = useRef<HTMLDivElement>(null);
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
      opacity:   shown ? 1 : 0,
      transform: shown ? "none" : INIT[variant],
      transition:`opacity 0.95s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.95s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    }}>{children}</div>
  );
}

const TABS = [
  { label:"MISSION",   value:"Mission"   },
  { label:"VISION",    value:"Vision"    },
  { label:"OBJECTIVE", value:"Objective" },
];
const MV_CONTENT: Record<string,{ headline:string; body:string }> = {
  Mission:   { headline:"To transform research into technologies that create lasting value.", body:"We design and deploy intelligent systems that address real-world challenges across education, sustainability, infrastructure and institutional transformation. Every solution we build is guided by responsibility, inclusivity and long-term impact." },
  Vision:    { headline:"A future where technology works for everyone.",                      body:"We envision a world where advanced technologies are accessible, trusted and used to improve lives, strengthen communities and enable sustainable progress. We believe innovation should not only push boundaries—it should create opportunities that are shared by all." },
  Objective: { headline:"Building systems that matter.",                                      body:"Our objective is to bridge the gap between ideas and implementation by engineering practical, research-driven solutions that help organizations make better decisions, operate more efficiently and create meaningful change." },
};
const PILLARS = [
  { title:"Intelligent Infrastructure", body:"Designing digital platforms that improve access, efficiency, and connectivity." },
  { title:"Sustainable Innovation",     body:"Developing technologies that contribute to cleaner, smarter, and more resilient systems." },
  { title:"Inclusive Technology",       body:"Creating solutions that empower institutions and communities through accessible and human-centered design." },
  { title:"Measurable Impact",          body:"Building systems that deliver transparent outcomes and generate long-term value." },
];
const DIFFERENTIATORS = [
  { title:"Research-Led",              body:"We begin with curiosity, evidence, and deep domain understanding." },
  { title:"Systems Thinking",          body:"We design solutions that consider technology, people, and long-term societal impact together." },
  { title:"Purpose-Driven Innovation", body:"Every project is guided by a clear mission and a measurable problem worth solving." },
  { title:"Impact Focused",            body:"Success is defined not by what we build, but by the value it creates for people and communities." },
];
const DRIVES_US = [
  { label:"Expanding access to knowledge and opportunity",       color:"#4aad80" },
  { label:"Building trustworthy and responsible technologies",   color:"#5B9E7A" },
  { label:"Research with practical purpose",                     color:"#6DB891" },
  { label:"Innovation that serves communities",                  color:"#7FCBA7" },
  { label:"Long-term thinking over short-term gains",            color:"#91DDB8" },
];
const PEOPLE_CARDS = [
  { title:"Research-Driven", body:"Curiosity and evidence guide every decision we make." },
  { title:"Purpose-Led",     body:"Every project begins with a problem worth solving." },
  { title:"Collaborative",   body:"We build together — across disciplines and with the communities we serve." },
];

const INNER  = "0 clamp(20px,5vw,80px)";
const MAX_W  = "1360px";
const MAX_W2 = "1280px";

function AboutHero() {
  const copyRef = useRef<HTMLDivElement>(null);
  const [orbSize, setOrbSize] = useState(560);
  const lowFi = useLowFiMode();

  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.scrollWidth;
      const h = el.scrollHeight;
      const diagonal = Math.sqrt(w * w + h * h);
      // extra breathing room so text doesn't touch the orb's fade edge:
      // a proportional multiplier (more padding on bigger text blocks)
      // plus a fixed pixel buffer (so small text blocks still get enough space)
      const size = diagonal * 1.32 + 56;
      setOrbSize(Math.min(Math.max(size, 320), 740));
    };

    measure();
    // re-measure once web fonts actually load (initial measure can happen
    // with a fallback font, which wraps differently than Plus Jakarta Sans)
    if (typeof document !== "undefined" && "fonts" in document) {
      (document as any).fonts.ready.then(measure).catch(() => {});
    }
    // re-measure shortly after mount to catch any late layout settle
    const t1 = setTimeout(measure, 150);
    const t2 = setTimeout(measure, 500);

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div style={{ position:"relative", width:"100%", minHeight:"100svh", background:DARK, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ position:"absolute", inset:0, zIndex:0, background:"linear-gradient(150deg,#0C1812 0%,#112118 45%,#15301F 100%)" }} />

      <div className="hero-orb-wrap" style={{ position:"absolute", inset:0, zIndex:1, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div className="hero-orb-circle" style={{
          position:"relative",
          width: orbSize,
          height: orbSize,
          opacity:0.9,
          WebkitMaskImage:"radial-gradient(ellipse at center, black 52%, transparent 82%)",
          maskImage:"radial-gradient(ellipse at center, black 52%, transparent 82%)",
          transition: "width 0.25s ease-out, height 0.25s ease-out",
        }}>
          {lowFi
            ? <OrbFallbackImage />
            : <OrbBackground backgroundColor={DARK} hoverIntensity={0.25} rotateSpeed={0.10} hue={0} />
          }
        </div>
      </div>

      <div style={{ position:"absolute", inset:0, zIndex:2, background:"radial-gradient(ellipse 90% 80% at 50% 50%,transparent 25%,rgba(17,33,24,0.65) 100%)", pointerEvents:"none" }} />

      <div ref={copyRef} className="about-hero-copy" style={{ position:"relative", zIndex:3, textAlign:"center", margin:"0 auto", padding:"clamp(32px,5vw,64px) clamp(20px,6vw,40px)" }}>
        <Reveal delay={120}>
          <TypedHeadline
            text="Engineering intelligence that improves lives"
            style={{ fontFamily:J, fontWeight:600, color:CREAM, fontSize:"clamp(1.55rem,7vw,2.5rem)", letterSpacing:"-0.04em", lineHeight:1.16, textShadow:"0 2px 24px rgba(0,0,0,0.35)" }}
          />
        </Reveal>
        <Reveal delay={400}>
          <p style={{ fontFamily:J, fontWeight:400, lineHeight:1.8, fontSize:"clamp(0.85rem,1.05vw,1rem)", color:"rgba(188,208,192,0.78)", margin:"1.4rem auto 0", maxWidth:"34ch", textShadow:"0 2px 16px rgba(0,0,0,0.3)" }}>
            We build intelligent systems that empower communities, strengthen institutions and create measurable impact through research, engineering and sustainable innovation.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

function MissionSection() {
  const [activeTab, setActiveTab] = useState("Mission");
  const content = MV_CONTENT[activeTab];
  return (
    <section style={{ background:DARK, position:"relative", zIndex:1, paddingTop:"clamp(28px,4vw,56px)", paddingBottom:"clamp(56px,8vw,108px)" }}>
      <div style={{ position:"absolute", top:"20%", left:"50%", transform:"translateX(-50%)", width:800, height:360, background:"radial-gradient(ellipse at center,rgba(74,173,128,0.06) 0%,transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"relative", zIndex:1, maxWidth:MAX_W, margin:"0 auto", padding:INNER }}>
        <Reveal>
          <nav className="dm-tabs" role="tablist" aria-label="About sections">
            {TABS.map(tab => (
              <button key={tab.value} className={`dm-tab${activeTab===tab.value?" active":""}`}
                role="tab" aria-selected={activeTab===tab.value} onClick={() => setActiveTab(tab.value)}>
                {tab.label}
              </button>
            ))}
          </nav>
        </Reveal>
        <div className="two-col-mission" key={activeTab}>
          <Reveal variant="left">
            <h2 className="mv-headline" style={{ fontFamily:J, fontWeight:600, fontSize:"clamp(1.3rem,2.4vw,2rem)", letterSpacing:"-0.04em", lineHeight:1.14, color:CREAM, margin:0, maxWidth:"15ch" }}>
              {content.headline}
            </h2>
          </Reveal>
          <Reveal delay={150} variant="right">
            <p className="mv-body" style={{ fontFamily:J, fontWeight:400, fontSize:"clamp(1.05rem,1.4vw,1.25rem)", lineHeight:1.85, color:"rgba(188,208,192,0.78)", margin:0, maxWidth:"42ch" }}>
              {content.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ObjectiveSection() {
  return (
    <section className="curve-panel curve-panel-light z2"
      style={{ background:"linear-gradient(180deg,#BCD0C0 0%,#C3D4C5 100%)", overflow:"hidden",
        paddingTop:"clamp(64px,9vw,130px)", paddingBottom:"clamp(72px,11vw,160px)" }}>
      <div style={{ maxWidth:MAX_W, margin:"0 auto", padding:INNER }}>
        <div className="two-col-editorial" style={{ alignItems:"end", marginBottom:"clamp(36px,5vw,72px)" }}>
          <Reveal>
            <h2 style={{ fontFamily:J, fontWeight:800, fontSize:"clamp(1.6rem,3vw,2.65rem)", letterSpacing:"-0.045em", lineHeight:1.1, color:"#0F2E25", margin:0, maxWidth:"16ch" }}>
              From intelligent systems to lasting impact.
            </h2>
          </Reveal>
    
        </div>
        <div className="pillar-grid">
          {PILLARS.map((p,i) => (
            <Reveal key={p.title} delay={i*85}>
              <div className="pillar-card" style={{ background:CARD_TINTS[i], borderRadius:20, padding:"clamp(22px,2.8vw,36px)", minHeight:160, display:"flex", flexDirection:"column", gap:14, border:"1px solid rgba(15,46,37,0.06)" }}>
                <h3 style={{ fontFamily:J, fontWeight:700, fontSize:"clamp(0.97rem,1.4vw,1.1rem)", color:"#0F2E25", letterSpacing:"-0.025em", lineHeight:1.2, margin:0 }}>{p.title}</h3>
                <p style={{ fontFamily:J, fontWeight:400, fontSize:"0.89rem", color:"rgba(15,46,37,0.68)", lineHeight:1.75, margin:0 }}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DiffDrivesSection() {
  return (
    <section className="curve-panel curve-panel-dark z3"
      style={{ background:DARK, overflow:"hidden",
        paddingTop:"clamp(64px,9vw,130px)", paddingBottom:"clamp(64px,9vw,130px)" }}>
      <div style={{ position:"absolute", top:"30%", right:"-10%", width:500, height:500, background:"radial-gradient(ellipse at center,rgba(74,173,128,0.05) 0%,transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"relative", zIndex:1, maxWidth:MAX_W, margin:"0 auto", padding:INNER }}>
        <Reveal>
          <h2 style={{ fontFamily:J, fontWeight:700, fontSize:"clamp(1.6rem,3.2vw,2.9rem)", letterSpacing:"-0.045em", lineHeight:1.1, color:CREAM, margin:"0 0 clamp(32px,5vw,72px)", maxWidth:"36ch" }}>
            Why Greenbit builds differently.
          </h2>
        </Reveal>
        <div className="diff-grid" style={{ marginBottom:"clamp(52px,9vw,120px)" }}>
          {DIFFERENTIATORS.map((d,i) => (
            <Reveal key={d.title} delay={i*75}>
              <div className="diff-col">
                <h3 style={{ fontFamily:J, fontWeight:700, fontSize:"clamp(0.97rem,1.4vw,1.2rem)", color:CREAM, letterSpacing:"-0.025em", lineHeight:1.2, margin:"0 0 14px" }}>{d.title}</h3>
                <p style={{ fontFamily:J, fontSize:"0.89rem", color:"rgba(188,208,192,0.56)", lineHeight:1.78, margin:0, maxWidth:"26ch" }}>{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="two-col">
          <Reveal variant="left">
            <h2 style={{ fontFamily:J, fontWeight:700, fontSize:"clamp(1.6rem,3.2vw,2.9rem)", letterSpacing:"-0.045em", lineHeight:1.1, color:CREAM, margin:"0 0 22px", maxWidth:"16ch" }}>
              A purpose built into every line of code.
            </h2>
            <p style={{ fontFamily:J, fontSize:"clamp(0.9rem,1.1vw,1.05rem)", color:"rgba(188,208,192,0.56)", lineHeight:1.85, maxWidth:"40ch", margin:0 }}>
              Behind every platform we build is a commitment to leave the world measurably better than we found it.
            </p>
          </Reveal>
          <Reveal delay={130} variant="right">
            <div>
              {DRIVES_US.map(d => (
                <div key={d.label} className="drives-item">
                  <div className="drives-dot" style={{ background:d.color }} />
                  <span style={{ fontFamily:J, fontWeight:600, fontSize:"clamp(0.95rem,1.4vw,1.2rem)", color:CREAM, letterSpacing:"-0.02em", lineHeight:1.25 }}>{d.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PeopleSection() {
  return (
    <section className="curve-panel curve-panel-light z4"
      style={{ background:"linear-gradient(180deg,#BCD0C0 0%,#C3D4C5 100%)",
        paddingTop:"clamp(64px,9vw,150px)", paddingBottom:"clamp(52px,8vw,120px)" }}>
      <div style={{ maxWidth:MAX_W2, margin:"0 auto", padding:INNER }}>

        <div className="people-layout" style={{ marginBottom:"clamp(56px,8vw,120px)" }}>

          <Reveal variant="left">
            <h2 style={{ fontFamily:J, fontWeight:800, fontSize:"clamp(1.6rem,3vw,2.75rem)", letterSpacing:"-0.045em", lineHeight:1.1, color:"#0F2E25", margin:"0 0 28px", maxWidth:"18ch" }}>
              A multidisciplinary team united by purpose.
            </h2>

            <p style={{ fontFamily:J, fontWeight:400, fontSize:"clamp(0.97rem,1.2vw,1.1rem)", lineHeight:1.9, color:"rgba(15,46,37,0.72)", margin:"0 0 20px", maxWidth:"44ch" }}>
              We are researchers, engineers, designers, and builders who believe technology should create opportunities and solve meaningful problems.
            </p>

            <p style={{ fontFamily:J, fontWeight:400, fontSize:"0.95rem", lineHeight:1.85, color:"rgba(15,46,37,0.6)", margin:"0 0 28px", maxWidth:"44ch" }}>
              Our diverse experiences across artificial intelligence, electronics, software engineering, analytics, and sustainability enable us to approach challenges from multiple perspectives and build solutions that are both innovative and practical.
            </p>

            <blockquote className="people-quote" style={{
              fontFamily:J, fontWeight:500, fontSize:"clamp(0.97rem,1.15vw,1.06rem)", lineHeight:1.75,
              color:"#0F2E25", margin:0, maxWidth:"44ch",
              borderLeft:`2.5px solid ${GREEN_MID}`, paddingLeft:20,
              fontStyle:"normal",
            }}>
              "Technology should create opportunities, not complexity — and every system we build is designed to prove that."
            </blockquote>
          </Reveal>

          <Reveal delay={150} variant="right">
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100%" }}>
              <div
                style={{
                  borderRadius:36, overflow:"hidden",
                  border:"2px solid rgba(74,173,128,0.22)",
                  boxShadow:"0 0 0 0 rgba(74,173,128,0)",
                  transition:"box-shadow 0.5s cubic-bezier(.22,1,.36,1), border-color 0.5s",
                  cursor:"default", width:"100%", maxWidth:340,
                  aspectRatio:"1/1",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow    = "0 0 40px 10px rgba(74,173,128,0.3),0 0 80px 20px rgba(74,173,128,0.12)";
                  el.style.borderColor  = "rgba(74,173,128,0.7)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow   = "0 0 0 0 rgba(74,173,128,0)";
                  el.style.borderColor = "rgba(74,173,128,0.22)";
                }}
              >
                <img
                  src="/images/unity.png"
                  alt="Greenbit team united by purpose"
                  loading="lazy"
                  style={{ width:"100%", height:"100%", display:"block", objectFit:"cover" }}
                />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <h2 style={{ fontFamily:J, fontWeight:800, fontSize:"clamp(1.5rem,2.6vw,2.3rem)", letterSpacing:"-0.04em", lineHeight:1.12, color:"#0F2E25", margin:"0 0 clamp(32px,5vw,72px)" }}>
            The values shaping every system we create.
          </h2>
        </Reveal>

        <div className="people-cards">
          {PEOPLE_CARDS.map((c,i) => (
            <Reveal key={c.title} delay={i*100}>
              <div className="people-card" style={{
                background:"rgba(255,255,255,0.78)",
                backdropFilter:"blur(14px)", WebkitBackdropFilter:"blur(14px)",
                borderRadius:22, padding:"clamp(24px,3vw,40px)",
                minHeight:190, display:"flex", flexDirection:"column", gap:18,
                border:"1px solid rgba(47,93,69,0.09)",
                boxShadow:"0 2px 28px rgba(15,46,37,0.07)",
              }}>
                <span style={{
                  width:38, height:38, borderRadius:"50%",
                  background:"rgba(74,173,128,0.14)", color:GREEN_MID,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:J, fontWeight:700, fontSize:"0.82rem", letterSpacing:"0.02em",
                }}>
                  {String(i+1).padStart(2,"0")}
                </span>
                <h3 style={{ fontFamily:J, fontWeight:800, fontSize:"clamp(1.05rem,1.5vw,1.28rem)", letterSpacing:"-0.03em", color:"#0F2E25", margin:0, lineHeight:1.14 }}>
                  {c.title}
                </h3>
                <p style={{ fontFamily:J, fontWeight:400, fontSize:"0.92rem", lineHeight:1.78, color:"rgba(15,46,37,0.65)", margin:0 }}>
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutUs() {
  useSEO(ABOUT_SEO);
  return (
    <div style={{ background:DARK, minHeight:"100vh", overflowX:"hidden", maxWidth:"100%" }}>
      <PageStyles />
      <Navbar />
      <AboutHero />
      <MissionSection />
      <ObjectiveSection />
      <DiffDrivesSection />
      <PeopleSection />
      <ProductsCTA />
    </div>
  );
}