export default function AmbientField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes gb-floatA{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(4%,-3%,0)}}
        @keyframes gb-floatB{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-5%,4%,0)}}
        @keyframes gb-floatC{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(3%,5%,0)}}
        .gb-anim-floatA{animation:gb-floatA 22s ease-in-out infinite}
        .gb-anim-floatB{animation:gb-floatB 26s ease-in-out infinite}
        .gb-anim-floatC{animation:gb-floatC 30s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){[class*="gb-anim-"]{animation:none!important}}
      `}</style>

      <div className="gb-anim-floatA absolute -left-[10%] top-[8%] h-[60vh] w-[60vh] rounded-full blur-[120px]" style={{ background: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.08), rgba(16,185,129,0) 70%)" }} />
      <div className="gb-anim-floatB absolute right-[-8%] top-[42%] h-[55vh] w-[55vh] rounded-full blur-[130px]" style={{ background: "radial-gradient(circle at 50% 50%, rgba(168,197,165,0.20), rgba(168,197,165,0) 70%)" }} />
      <div className="gb-anim-floatC absolute left-[15%] bottom-[-6%] h-[55vh] w-[70vh] rounded-full blur-[140px]" style={{ background: "radial-gradient(circle at 50% 50%, rgba(45,90,69,0.07), rgba(45,90,69,0) 70%)" }} />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(45,90,69,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(45,90,69,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 92% 60% at 50% 46%, #000 32%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 92% 60% at 50% 46%, #000 32%, transparent 100%)",
        }}
      />
    </div>
  );
}