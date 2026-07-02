export const FONT = {
  display: '"Cormorant Garamond", "Fraunces", ui-serif, Georgia, serif',
  sans:    '"DM Sans", "Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", monospace',
} as const;



export const COLOR = {
  bg: "#BCD0C0",
  surface: "#F2F3EF",
  surfaceAlt: "#CBDCC8",
  primary: "#2D5A45",
  accent: "#10B981",
  text: "#112118",
  textMuted: "#3D4A43",
  textFaint: "rgba(17,33,24,0.45)",
  border: "rgba(45,90,69,0.16)",
  borderStrong: "rgba(45,90,69,0.30)",
  onPrimary: "#F2F3EF",
  onAccent: "#06130E",
} as const;

export const EASE = "cubic-bezier(0.22,1,0.36,1)";