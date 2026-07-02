"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PointerHighlight } from "./PointerHighlight";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fadeUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } },
  };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp(delay)}>
      {children}
    </motion.div>
  );
}

/* ── Eyebrow with flanking lines — matches ProductsIntro's eyebrow style ── */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className="h-px w-16 bg-[#7A8F7D]/20" />
      <span
        className="uppercase"
        style={{
          fontFamily: JAKARTA,
          fontSize: "0.72rem",
          letterSpacing: "0.32em",
          fontWeight: 600,
          color: "#2F7A5D",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </span>
      <span className="h-px w-16 bg-[#7A8F7D]/20" />
    </div>
  );
}

interface CardProps {
  label: string;
  heading: string;
  body: string;
  delay?: number;
  offset?: boolean;
}

/* Apple-style card: solid near-white surface, generous rounding, very
   restrained shadow at rest that only deepens on hover, tight
   grey/near-black type hierarchy, no borders, no gradients, no blur. */
function InfoCard({ label, heading, body, delay = 0, offset = false }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUp(delay)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="info-card"
      style={{
        position: "relative",
        borderRadius: "28px",
        background: "#FAF6EF",
        boxShadow: "0 1px 2px rgba(0,0,0,0.03), 0 14px 28px rgba(0,0,0,0.05)",
        padding: "2rem 1.85rem",
        height: "200px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        marginTop: offset ? "clamp(0px, 4vw, 3.25rem)" : 0,
        cursor: "default",
      }}
    >
      <p
        style={{
          fontFamily: JAKARTA,
          fontSize: "0.72rem",
          fontWeight: 600,
          letterSpacing: "0.02em",
          color: "#2F7A5D",
          margin: "0 0 0.5rem",
        }}
      >
        {label}
      </p>
      <h3
        style={{
          fontFamily: JAKARTA,
          fontSize: "clamp(1.1rem, 1.6vw, 1.35rem)",
          fontWeight: 700,
          letterSpacing: "-0.028em",
          lineHeight: 1.15,
          color: "#1D1D1F",
          margin: "0 0 0.5rem",
        }}
      >
        {heading}
      </h3>
      <p
        style={{
          fontFamily: JAKARTA,
          fontSize: "0.88rem",
          fontWeight: 400,
          lineHeight: 1.45,
          color: "rgba(0,0,0,0.45)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </motion.div>
  );
}

const CARDS: CardProps[] = [
  {
    label: "Engineering",
    heading: "Intelligent systems",
    body: "AI platforms built on validated research.",
  },
  {
    label: "Deployment",
    heading: "Built for the real world",
    body: "Seamless integration, long-term reliability.",
  },
  {
    label: "Impact",
    heading: "Measured by outcomes",
    body: "Time saved, decisions improved, faster processes.",
  },
  {
    label: "Scale",
    heading: "Ready for what's next",
    body: "Built to evolve with growing organizations.",
  },
];

export default function EditorialTransition() {
  const SECTION_PADDING_TOP = "clamp(4rem, 9vw, 8rem)";
  const SECTION_PADDING_BOTTOM = "clamp(2.5rem, 5vw, 4rem)";

  return (
    <section
      style={{
        background: "#BCD0C0",
        marginTop: "-2px",
        paddingTop: SECTION_PADDING_TOP,
        paddingBottom: SECTION_PADDING_BOTTOM,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 55% 45% at 75% 15%, rgba(47,122,93,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
        }}
      >
        {/* ── Section header ── */}
        <div style={{ marginBottom: "4rem", textAlign: "center" }}>
          <Reveal>
            <Eyebrow>How Greenbit works</Eyebrow>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              style={{
                fontFamily: JAKARTA,
                fontSize: "clamp(2rem, 3.6vw, 4rem)",
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
                color: "#112118",
                margin: "1.3rem 0 1.4rem",
              }}
            >
              From Research to Real-world{" "}
              <PointerHighlight>Solutions</PointerHighlight>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p
              style={{
                fontFamily: JAKARTA,
                fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)",
                fontWeight: 400,
                lineHeight: 1.82,
                color: "rgba(17,33,24,0.54)",
                maxWidth: "90ch",
                margin: "0 auto",
              }}
            >
              Research informs every decision. Engineering brings it to life. Deployment creates measurable impact.
            </p>
          </Reveal>
        </div>

        {/* ── Card grid: side cards offset lower, center column stacked ── */}
        <style>{`
          .card-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: clamp(1.5rem, 2.8vw, 2.25rem);
            align-items: start;
            max-width: 1100px;
            margin: 0 auto;
          }
          .card-grid-center { display: flex; flex-direction: column; gap: clamp(1.5rem, 2.8vw, 2rem); }
          @media (max-width: 760px) {
            .card-grid { grid-template-columns: 1fr; }
            .card-grid > div { margin-top: 0 !important; }
            .info-card { height: auto !important; min-height: 160px; }
          }
        `}</style>
        <div className="card-grid">
          <InfoCard {...CARDS[0]} offset delay={0.1} />
          <div className="card-grid-center">
            <InfoCard {...CARDS[1]} delay={0.18} />
            <InfoCard {...CARDS[2]} delay={0.26} />
          </div>
          <InfoCard {...CARDS[3]} offset delay={0.34} />
        </div>
      </div>
    </section>
  );
}