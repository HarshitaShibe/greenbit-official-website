import { useState } from "react";
import { Dithering } from "@paper-design/shaders-react";

const JAKARTA = "'Plus Jakarta Sans', sans-serif";
const MAX_MESSAGE = 250;

// Where the form is submitted.
//  • Route A (PHP on Hostinger):  "/send.php"
//  • Route B (Web3Forms):         "https://api.web3forms.com/submit"
const ENDPOINT = "/send.php";

// Basic but solid email-format check: something@something.tld
const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

type Status = "idle" | "sending" | "success" | "error";

export default function ConnectWithUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — real users leave this empty
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const sending = status === "sending";
  const remaining = MAX_MESSAGE - message.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    if (!message.trim()) {
      setError("Please write a message.");
      setStatus("error");
      return;
    }
    if (message.length > MAX_MESSAGE) {
      setError(`Message must be ${MAX_MESSAGE} characters or fewer.`);
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          company, // honeypot
          // For Web3Forms (Route B), uncomment and add your key:
          // access_key: "YOUR_WEB3FORMS_ACCESS_KEY",
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && (data.success === undefined || data.success === true)) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError(data.message || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="relative z-20 px-4 sm:px-8 pb-20">
      {/* translateY hack only applies on desktop, where it visually centres the
          content; on mobile it would push content out of the padded box. */}
      <style>{`
        .gb-cwu-grid { transform: none; }
        @media (min-width: 768px) { .gb-cwu-grid { transform: translateY(39px); } }

        .gb-cwu-kicker { letter-spacing: 0.2em; font-size: 0.68rem; }
        @media (max-width: 480px) {
          .gb-cwu-kicker { letter-spacing: 0.1em; font-size: 0.62rem; }
          .gb-cwu-grid { gap: 28px !important; }
          .gb-cwu-textarea { min-height: 96px; }
        }
        @media (max-width: 640px) {
          .gb-cwu-card { min-height: unset !important; padding: clamp(28px, 7vw, 48px) !important; }
        }
      `}</style>

      <div
        className="gb-cwu-card relative mx-auto overflow-hidden"
        style={{
          background: "#43574C",
          minHeight: "500px",
          borderRadius: "32px",
          maxWidth: "990px",
          padding: "clamp(32px, 6vw, 80px)",
        }}
      >
        {/* Dithering Background */}
        <div className="absolute inset-0 z-0" style={{ opacity: 0.18, borderRadius: "32px", overflow: "hidden" }}>
          <Dithering
            colorBack="#43574C"
            colorFront="#97AD9B"
            shape="simplex"
            type="4x4"
            size={6}
            speed={0.3}
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Content — two columns: info (left, wider) + form (right) */}
        <div className="gb-cwu-grid relative z-10 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-14 items-center text-left">

          {/* LEFT — info */}
          <div>
            <p
              className="uppercase mb-4 gb-cwu-kicker"
              style={{
                fontFamily: JAKARTA,
                fontWeight: 600,
                color: "#97AD9B",
              }}
            >
              Partner with Greenbit Solutions
            </p>

            <h2
              className="mb-5"
              style={{
                fontFamily: JAKARTA,
                fontWeight: 650,
                fontSize: "clamp(1.7rem, 3.2vw, 2.9rem)",
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                color: "#C8D6C2",
              }}
            >
              Let's build intelligent systems together!
            </h2>

            <p
              style={{
                fontFamily: JAKARTA,
                fontSize: "clamp(1rem, 1.25vw, 1.15rem)",
                lineHeight: 1.75,
                color: "rgba(242,243,239,.85)",
                textAlign: "left",
                maxWidth: "42ch",
                margin: 0,
              }}
            >
              Partner with Greenbit Solutions to create research-driven platforms, sustainable technologies and automation frameworks that deliver measurable impact.
            </p>
          </div>

          {/* RIGHT — form (compact) */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 w-full">
            {/* Honeypot — visually hidden; bots fill it, humans don't */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
              aria-hidden="true"
            />

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name (optional)"
              disabled={sending}
              className="rounded-full px-4 py-2.5 focus:outline-none placeholder:text-[rgba(242,243,239,0.45)]"
              style={inputStyle}
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={sending}
              className="rounded-full px-4 py-2.5 focus:outline-none placeholder:text-[rgba(242,243,239,0.45)]"
              style={inputStyle}
            />

            {/* The message box — capped at 250 chars */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message…"
              required
              rows={3}
              maxLength={MAX_MESSAGE}
              disabled={sending}
              className="gb-cwu-textarea px-4 py-2.5 focus:outline-none placeholder:text-[rgba(242,243,239,0.45)] resize-y"
              style={{ ...inputStyle, borderRadius: "16px", lineHeight: 1.55 }}
            />

            {/* Character counter */}
            <div
              style={{
                fontFamily: JAKARTA,
                fontSize: "0.7rem",
                textAlign: "right",
                marginTop: "-2px",
                color: remaining <= 20 ? "#F0C9C0" : "rgba(242,243,239,0.55)",
              }}
            >
              {message.length}/{MAX_MESSAGE}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="rounded-full px-6 py-3 text-sm transition hover:brightness-110 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                fontFamily: JAKARTA,
                fontWeight: 600,
                background: "#97AD9B",
                color: "#112118",
              }}
            >
              {sending ? "Sending…" : "Get in Touch"}
            </button>

            {status === "success" && (
              <p style={{ fontFamily: JAKARTA, fontSize: "0.82rem", color: "#C8D6C2", marginTop: "2px" }}>
                Thanks! Your message has been sent. We'll be in touch shortly.
              </p>
            )}
            {status === "error" && error && (
              <p style={{ fontFamily: JAKARTA, fontSize: "0.82rem", color: "#F0C9C0", marginTop: "2px" }}>
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  fontFamily: JAKARTA,
  fontSize: "16px", // 16px prevents iOS Safari auto-zoom on focus
  width: "100%",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.14)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  color: "#F2F3EF",
};