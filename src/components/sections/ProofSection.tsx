/* ---------------------------------------------------------------------------
 * GreenBit — Proof / Credibility band (static; "premium before motion").
 * Sophisticated neutral surface + monospace indices = enterprise precision.
 * No metrics — qualitative credibility signals only.
 * Joins the overlap stack: tucks under the hero like Purpose does.
 * ------------------------------------------------------------------------- */

const SANS = '"Geist", Inter, ui-sans-serif, system-ui, -apple-system, sans-serif';
const DISPLAY = '"Canela", ui-serif, Georgia, "Times New Roman", serif';
const MONO = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

const RADIUS = "clamp(20px,3vw,36px)";
const HERO_OVERLAP = 56; // match PurposeSection so it overlaps the hero identically

const PROOF = [
  { k: "01", title: "Research-led development", body: "Every platform begins in research — grounded in evidence, not assumptions." },
  { k: "02", title: "AI-powered platforms", body: "Intelligent systems engineered to scale across complex, real-world environments." },
  { k: "03", title: "Sustainable innovation", body: "Technology built to reduce impact and advance long-term sustainability." },
  { k: "04", title: "Multi-domain solutions", body: "Spanning infrastructure, energy, healthcare, education, and urban development." },
];

export interface ProofSectionProps {
  className?: string;
}

export default function ProofSection({ className = "" }: ProofSectionProps) {
  return (
    <section
      className={`relative z-40 ${className}`}
      style={{
        background: "#F4F4F1",
        marginTop: `-${HERO_OVERLAP}px`,
        borderTopLeftRadius: RADIUS,
        borderTopRightRadius: RADIUS,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-24 sm:px-10 sm:pt-32 sm:pb-28 lg:px-16">
        <div className="max-w-[46ch]">
          <span
            className="block uppercase"
            style={{ fontFamily: MONO, letterSpacing: "0.18em", fontSize: "0.8rem", color: "#10B981" }}
          >
            Why GreenBit
          </span>
          <h2
            className="mt-5"
            style={{ fontFamily: DISPLAY, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.08, color: "#0F2E25", fontSize: "clamp(2rem,3.4vw,3rem)" }}
          >
            Built on research. Engineered for impact.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((p) => (
            <div key={p.k} className="pt-5" style={{ borderTop: "1px solid rgba(15,46,37,0.14)" }}>
              <div className="flex items-baseline gap-3">
                <span style={{ fontFamily: MONO, fontSize: "0.8rem", color: "#10B981" }}>{p.k}</span>
                <h3 style={{ fontFamily: SANS, fontWeight: 500, fontSize: "1.05rem", letterSpacing: "-0.01em", color: "#0F2E25" }}>
                  {p.title}
                </h3>
              </div>
              <p
                className="mt-3"
                style={{ fontFamily: SANS, fontWeight: 400, lineHeight: 1.55, color: "#3D4A43", fontSize: "0.95rem" }}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}