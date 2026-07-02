/* Hero → Products transition (180px). The hero's ecosystem lingers as a soft
 * emerald glow + faint network traces on the light canvas, then dissolves into
 * breathing room. Static — no band, no animation. */
export default function EcosystemGlow() {
  return (
    <div aria-hidden className="relative w-full overflow-hidden" style={{ height: "180px" }}>
      {/* soft emerald glow echoing the hero */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "min(1000px, 120vw)",
          height: "240px",
          background: "radial-gradient(60% 70% at 50% 18%, rgba(16,185,129,0.16) 0%, rgba(16,185,129,0) 70%)",
          filter: "blur(50px)",
        }}
      />
      {/* faint network traces, fading out downward */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 180"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        style={{
          maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 50%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 50%, transparent 100%)",
        }}
      >
        <g stroke="rgba(45,90,69,0.13)" strokeWidth="1">
          <path d="M180,18 C 380,70 560,40 760,86" />
          <path d="M760,86 C 940,128 1140,78 1320,118" />
          <path d="M300,2 C 420,58 600,88 820,116" />
          <path d="M620,8 C 760,70 900,60 1080,40" />
        </g>
        <g fill="rgba(16,185,129,0.26)">
          <circle cx="180" cy="18" r="2.5" />
          <circle cx="760" cy="86" r="3" />
          <circle cx="1320" cy="118" r="2.5" />
          <circle cx="1080" cy="40" r="2" />
        </g>
      </svg>
    </div>
  );
}