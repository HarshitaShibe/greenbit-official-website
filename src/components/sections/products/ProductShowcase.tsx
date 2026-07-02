import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { COLOR } from "./system";
import type { Product, ProductVisualKind } from "../../../data/products";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";

function ProductVisual({ kind }: { kind: ProductVisualKind }) {
  const gifMap: Record<ProductVisualKind, string> = {
    workflow: "/products/cmt_mainSection.gif",
    analytics: "/products/aip_mainSection.gif",
    iot: "/products/ahgs_mainSection.gif",
  };

  return (
    <div
      className="group relative overflow-hidden rounded-[20px] transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: COLOR.surface,
        border: `1px solid ${COLOR.border}`,
        maxWidth: "400px",
        width: "100%",
        boxShadow: "0 30px 70px -45px rgba(17,33,24,0.25)",
      }}
    >
      <div className="relative w-full p-4">
        <img
          src={gifMap[kind]}
          alt=""
          aria-hidden
          className="w-full rounded-xl object-contain"
          style={{ aspectRatio: "3 / 4" }}
        />
      </div>
    </div>
  );
}

export default function ProductShowcase({ product, position }: { product: Product; position: number }) {
  const flip = position % 2 === 1;

  return (
    <section id={product.slug}  className={`relative scroll-mt-24 mb-20 ${position > 0 ? "-mt-4" : ""}`}>
      <div aria-hidden className="flex justify-center">
        <div className="h-8 w-px" style={{ background: `linear-gradient(rgba(45,90,69,0), ${COLOR.border})` }} />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">

          {/* LEFT — text */}
          <div className={`md:col-span-7 lg:col-span-6 ${flip ? "md:order-2 md:pl-2" : "md:pl-12"}`}>
            <Reveal>
              <div className="flex items-center gap-3">
                <span style={{ fontFamily: JAKARTA, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.04em", color: COLOR.primary }}>
                  {product.index}
                </span>
                <span className="h-px w-6" style={{ background: COLOR.borderStrong }} />
                <span className="uppercase" style={{ fontFamily: JAKARTA, fontSize: "0.63rem", fontWeight: 600, letterSpacing: "0.16em", color: COLOR.primary }}>
                  {product.category}
                </span>
              </div>

              <h2 className="mt-5" style={{ fontFamily: JAKARTA, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.02, color: COLOR.text, fontSize: "clamp(1.75rem,2.8vw,2.5rem)" }}>
                {product.name}
              </h2>

              <p className= {`mt-5 ${ product.slug === "nba-naac-framework" ? "max-w-[52ch]": "max-w-[68ch]"}`} style={{ fontFamily: JAKARTA, fontWeight: 400,textAlign: "justify", textJustify: "inter-word", lineHeight: 1.82, color: COLOR.textMuted, fontSize: "clamp(0.95rem,1.2vw,1.05rem)" }}>
                {product.positioning}
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 flex items-center gap-3">
                <Link
                  to={`/products/${product.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A45]/40"
                  style={{ fontFamily: JAKARTA, fontWeight: 600, background: COLOR.primary, color: COLOR.onPrimary }}
                >
                  Read More
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                    <path d="M2 7h9M7.5 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition hover:brightness-105"
                  style={{ fontFamily: JAKARTA, fontWeight: 600, color: COLOR.text, border: `1px solid ${COLOR.border}`, background: "rgba(255,255,255,0.18)" }}
                >
                  Book a Demo
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="M2 7h9M7.5 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — GIF visual */}
          <div className={`md:col-span-5 lg:col-span-6 ${flip ? "md:order-1 flex justify-center md:justify-start md:pl-8" : "flex justify-center md:justify-center"}`}>
            <Reveal delay={100} y={24}>
              <ProductVisual kind={product.visual} />
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}