import { useEffect, useRef, useState } from "react";
import Reveal, { usePrefersReducedMotion } from "./Reveal";
import { COLOR, EASE } from "./system";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";

const STAGES = [
  { k: "Research",   d: "Exploring challenges across education, sustainability, and intelligent infrastructure." },
  { k: "Innovation", d: "Transforming validated research into deployable technologies." },
  { k: "Deployment", d: "Engineering systems designed for operational environments." },
  { k: "Automation", d: "Reducing complexity through intelligent workflows and decision support." },
  { k: "Impact",     d: "Delivering measurable outcomes institutions can trust." },
];

export default function ImpactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const [drawn, setDrawn] = useState(reduce);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setDrawn(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!drawn || reduce) return;
    let i = 0;
    setActive(0);
    const t = setInterval(() => {
      i = (i + 1) % STAGES.length;
      setActive(i);
    }, 1800);
    return () => clearInterval(t);
  }, [drawn, reduce]);

  return (
    <section id="impact" className="relative scroll-mt-24" style={{ background: "#DCE8D9" }}>
      <div aria-hidden className="flex justify-center">
        <div className="h-2 w-px" style={{ background: `linear-gradient(rgba(45,90,69,0), ${COLOR.border})` }} />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 sm:px-10 sm:pt-10 sm:pb-32 lg:px-16">

        {/* Heading */}
        <Reveal>
          <span className="block text-center uppercase"
            style={{ fontFamily: JAKARTA, fontSize: "0.64rem", fontWeight: 600, letterSpacing: "0.17em", color: COLOR.primary }}>
            The GreenBit Loop
          </span>
          <h2 className="mx-auto mt-5 text-center"
            style={{ fontFamily: JAKARTA, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, color: COLOR.text, fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)" }}>
            From research to impact.<br />
            A continuous engineering cycle.
          </h2>
        </Reveal>

        {/* Timeline */}
        <div ref={ref} className="mt-16">

          {/* ── Desktop ── */}
          <div className="hidden lg:block">

            {/* Nodes + connectors */}
            <div className="flex items-center">
              {STAGES.map((s, i) => (
                <div key={s.k} className="flex flex-1 items-center">
                  {i > 0 && (
                    <span className="h-[1.5px] flex-1"
                      style={{
                        background: "rgba(47,122,93,0.14)",
                        transformOrigin: "left",
                        transform: drawn ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 0.6s ${EASE} ${i * 0.13}s`,
                      }} />
                  )}

                  <button
                    onClick={() => setActive(i)}
                    className="flex shrink-0 items-center justify-center rounded-full focus:outline-none"
                    style={{
                      width: "2.1rem",
                      height: "2.1rem",
                      border: `2px solid ${active === i ? "#2F7A5D" : "rgba(47,122,93,0.4)"}`,
                      background: active === i ? "#2F7A5D" : "rgba(16,185,129,0.05)",
                      fontFamily: JAKARTA,
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: active === i ? "#fff" : COLOR.accent,
                      transition: `background 0.4s ${EASE}, border-color 0.4s ${EASE}, color 0.4s ${EASE}`,
                    }}>
                    {String(i + 1).padStart(2, "0")}
                  </button>

                  {i < STAGES.length - 1 && (
                    <span className="h-[1.5px] flex-1"
                      style={{
                        background: "rgba(47,122,93,0.14)",
                        transformOrigin: "left",
                        transform: drawn ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 0.6s ${EASE} ${i * 0.13 + 0.07}s`,
                      }} />
                  )}
                </div>
              ))}
            </div>

            {/* Labels — under nodes */}
            <div className="mt-5 flex">
              {STAGES.map((s, i) => (
                <div key={s.k} className="flex-1 px-2 text-center">
                  <h3 style={{
                    fontFamily: JAKARTA,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    fontSize: "0.92rem",
                    lineHeight: 1.2,
                    color: active === i ? COLOR.text : "rgba(17,33,24,0.45)",
                    transition: `color 0.4s ${EASE}`,
                  }}>
                    {s.k}
                  </h3>
                  <p className="mt-1.5" style={{
                    fontFamily: JAKARTA,
                    fontWeight: 400,
                    fontSize: "0.78rem",
                    lineHeight: 1.7,
                    color: active === i ? COLOR.textMuted : "rgba(17,33,24,0.38)",
                    transition: `color 0.4s ${EASE}`,
                  }}>
                    {s.d}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Mobile: vertical ── */}
          <div className="flex flex-col items-center lg:hidden">
            {STAGES.map((s, i) => (
              <Reveal key={s.k} delay={i * 90}>
                <div className="flex flex-col items-center">
                  <span className="flex items-center justify-center rounded-full"
                    style={{
                      width: "2.1rem", height: "2.1rem",
                      border: `2px solid ${COLOR.accent}`,
                      background: "rgba(16,185,129,0.07)",
                      fontFamily: JAKARTA, fontSize: "0.65rem", fontWeight: 600, color: COLOR.accent,
                    }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-3 text-center">
                    <h3 style={{ fontFamily: JAKARTA, fontWeight: 700, letterSpacing: "-0.02em", color: COLOR.text, fontSize: "0.95rem" }}>
                      {s.k}
                    </h3>
                    <p className="mt-1 max-w-[28ch]" style={{ fontFamily: JAKARTA, fontWeight: 400, color: COLOR.textMuted, fontSize: "0.82rem", lineHeight: 1.7 }}>
                      {s.d}
                    </p>
                  </div>
                  {i < STAGES.length - 1 && (
                    <span className="my-4 block h-8 w-[1.5px]"
                      style={{
                        background: "rgba(47,122,93,0.14)",
                        transformOrigin: "top",
                        transform: drawn ? "scaleY(1)" : "scaleY(0)",
                        transition: `transform 0.5s ${EASE} ${i * 0.14}s`,
                      }} />
                  )}
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}