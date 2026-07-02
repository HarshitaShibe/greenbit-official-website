import { useState, useEffect } from "react";
import { usePrefersReducedMotion } from "./Reveal";
import { COLOR, EASE } from "./system";
import { PRODUCTS } from "../../../data/products";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";

const GRADE: Record<string, string> = {
  "conference-toolkit": "saturate(1.02)",
  "nba-naac-framework": "brightness(0.9) contrast(1.12) saturate(1.1) hue-rotate(-3deg)",
  "home-garden-robot": "brightness(1.02) contrast(1.02) saturate(1.32)",
};

const ADVANCE_MS = 6000;

export default function ProductGallery() {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % PRODUCTS.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduce]);

  return (
    <section
      id="product-gallery"
      className="relative scroll-mt-24"
      style={{ background: "#DCE8D9" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`@keyframes gb-prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      <div className="mx-auto max-w-7xl px-8 pt-8 pb-24 sm:px-12 sm:pt-10 sm:pb-32 lg:px-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">

          {/* ── LEFT: Tab list ── */}
          <div className="lg:col-span-5 lg:pl-10">
            <span
              className="block uppercase"
              style={{
                fontFamily: JAKARTA,
                fontSize: "0.64rem",
                fontWeight: 600,
                letterSpacing: "0.17em",
                color: COLOR.primary,
              }}
            >
              Product Gallery
            </span>

            <ul role="tablist" aria-label="GreenBit products" className="mt-5 space-y-5">
              {PRODUCTS.map((p, i) => {
                const on = i === active;
                return (
                  <li key={p.slug}>
                    <button
                      role="tab"
                      aria-selected={on}
                      aria-controls="gallery-stage"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group relative block w-full cursor-pointer py-2 pl-5 text-left focus:outline-none"
                    >
                      {/* Active indicator bar */}
                      <span
                        aria-hidden
                        className="absolute left-0 top-2.5 h-5 w-[2px] rounded-full"
                        style={{
                          background: COLOR.accent,
                          opacity: on ? 1 : 0,
                          transform: `scaleY(${on ? 1 : 0.3})`,
                          transition: `opacity .4s ${EASE}, transform .4s ${EASE}`,
                        }}
                      />

                      <span className="flex items-baseline gap-3">
                        {/* Index number */}
                        <span
                          style={{
                            fontFamily: JAKARTA,
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                            color: on ? COLOR.accent : COLOR.textFaint,
                            transition: `color .4s ${EASE}`,
                          }}
                        >
                          {p.index}
                        </span>

                        {/* Product name */}
                        <span
                          style={{
                            fontFamily: JAKARTA,
                            fontWeight: 700,
                            letterSpacing: "-0.025em",
                            lineHeight: 1.15,
                            fontSize: "clamp(1rem, 1.5vw, 1.35rem)",
                            color: on ? COLOR.text : "rgba(17,33,24,0.42)",
                            transition: `color .4s ${EASE}`,
                          }}
                        >
                          {p.name}
                        </span>
                      </span>

                      {/* Category + progress bar — visible only when active */}
                      <span
                        className="mt-1 block pl-[1.9rem]"
                        style={{
                          opacity: on ? 1 : 0,
                          transition: `opacity .4s ${EASE}`,
                        }}
                      >
                        <span
                          className="block uppercase"
                          style={{
                            fontFamily: JAKARTA,
                            fontSize: "0.58rem",
                            fontWeight: 600,
                            letterSpacing: "0.18em",
                            color: COLOR.textFaint,
                          }}
                        >
                          {p.category}
                        </span>

                        <span
                          aria-hidden
                          className="mt-1 block h-px w-full overflow-hidden"
                          style={{ background: "rgba(45,90,69,0.14)" }}
                        >
                          <span
                            key={active}
                            className="block h-full origin-left"
                            style={{
                              background: COLOR.accent,
                              transform: "scaleX(0)",
                              animation:
                                on && !reduce
                                  ? `gb-prog ${ADVANCE_MS}ms linear forwards`
                                  : "none",
                              animationPlayState: paused ? "paused" : "running",
                            }}
                          />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ── RIGHT: Media stage ── */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end lg:pr-10">
            <div
              id="gallery-stage"
              role="tabpanel"
              aria-label={PRODUCTS[active].name}
              className="relative overflow-hidden rounded-[24px]"
              style={{
                aspectRatio: "4 / 5",
                width: "min(420px, 100%)",
                background: COLOR.surface,
                border: `1px solid ${COLOR.border}`,
                boxShadow: "0 50px 100px -50px rgba(17,33,24,0.45)",
              }}
            >
              {PRODUCTS.map((p, i) => (
                <img
                  key={p.slug}
                  src={p.video}
                  alt={p.name}
                  aria-hidden={i !== active}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    filter: GRADE[p.slug],
                    opacity: i === active ? 1 : 0,
                    transform: i === active || reduce ? "scale(1)" : "scale(1.04)",
                    transition: reduce
                      ? "none"
                      : `opacity .8s ${EASE}, transform 1.3s ${EASE}`,
                  }}
                />
              ))}

              {/* Colour grade overlays */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "#9DBF9C",
                  mixBlendMode: "soft-light",
                  opacity: 0.16,
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(115% 80% at 50% 10%, rgba(255,255,255,0.06), rgba(255,255,255,0) 55%), radial-gradient(100% 100% at 50% 105%, rgba(45,90,69,0.14), rgba(45,90,69,0) 60%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 110px 30px rgba(17,33,24,0.14)" }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[24px]"
                style={{ border: "1px solid rgba(255,255,255,0.18)" }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}