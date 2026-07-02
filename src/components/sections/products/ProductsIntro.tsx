import Reveal from "./Reveal";
import { MagicText } from "./MagicText";


const JAKARTA = "'Plus Jakarta Sans', sans-serif";

export default function ProductsIntro() {
  return (
    <div className="px-6 pt-10 pb-8 text-center sm:px-10 sm:pt-12 sm:pb-10">
      <Reveal>
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-[#7A8F7D]/20" />
          <span
            className="uppercase"
            style={{
              fontFamily: JAKARTA,
              fontSize: "0.72rem",
              letterSpacing: "0.32em",
              fontWeight: 600,
              color: "#2D5A45",
            }}
          >
            PRODUCT ECOSYSTEM
          </span>
          <span className="h-px w-16 bg-[#7A8F7D]/20" />
        </div>
      </Reveal>

      <Reveal delay={90}>
        <h2
          className="mx-auto mt-6 max-w-none"
          style={{
            fontFamily: JAKARTA,
            fontWeight: 700,
            letterSpacing: "-0.035em",
            lineHeight: 1.02,
            color: "#112118",
            fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)",
          }}
        >
          Built with purpose
        </h2>
      </Reveal>

      <Reveal delay={170}>
        <div
          className="mx-auto mt-6 max-w-[68ch]"
          style={{
            fontFamily: JAKARTA,
            fontWeight: 400,
            lineHeight: 1.82,
            color: "#3D4A43",
            fontSize: "clamp(1rem, 1.3vw, 1.2rem)",
          }}
        >
          
          <div className="mt-1">
            <MagicText
              text="Built to automate workflows, accelerate evaluation and optimize real-world environments."
              className="justify-center"
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}