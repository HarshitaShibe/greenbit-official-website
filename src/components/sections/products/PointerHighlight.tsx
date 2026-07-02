"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import type { ReactNode } from "react";

export function PointerHighlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.6 });
  const originX = useTransform(smx, (v) => v * 100);
  const transformOrigin = useMotionTemplate`${originX}% 65%`;

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));

    if (cursorRef.current) {
      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;
    }
  };

  /* keep cursor tracking even if mouse moves slightly outside the span */
  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      {/* Custom cursor — rendered at root level via fixed positioning */}
      <div
        ref={cursorRef}
        aria-hidden
        style={{
          position: "fixed",
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "#245C44",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
          opacity: hovered ? 0.82 : 0,
          scale: hovered ? "1" : "0",
          mixBlendMode: "multiply",
          transition: reduce
            ? "opacity 0.15s ease"
            : "opacity 0.22s ease, scale 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />

      <span
        ref={ref}
        className={`relative inline-block ${className}`}
        style={{ cursor: "none" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={reduce ? undefined : onMove}
      >
        {/* Highlight glow box */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -z-10 rounded-[0.45em]"
          style={{
            left: "-0.24em",
            right: "-0.24em",
            top: "0.02em",
            bottom: "0.02em",
            background: "linear-gradient(180deg, #ddeedd 0%, #c2d9c5 100%)",
            filter: "blur(3px)",
            transformOrigin: reduce ? "center" : transformOrigin,
          }}
          initial={false}
          animate={
            reduce
              ? { opacity: hovered ? 1 : 0 }
              : { opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0.52 }
          }
          transition={
            reduce
              ? { duration: 0.2 }
              : { type: "spring", stiffness: 210, damping: 28 }
          }
        />

        {/* Text — same color as heading normally, lighter on hover */}
        <motion.em
          className="relative z-10"
          style={{ fontStyle: "italic" }}
          animate={{ color: hovered ? "#7aad8f" : "#1a2e22" }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
        >
          {children}
        </motion.em>
      </span>
    </>
  );
}