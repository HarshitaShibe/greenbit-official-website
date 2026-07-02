const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

export default function EditorialTicker() {
  return (
    <div className="flex items-center justify-center gap-6" style={{ height: "48px" }}>
      <span aria-hidden className="h-px w-20" style={{ background: "rgba(45,90,69,0.12)" }} />
      <span
        className="uppercase"
        style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.22em", color: "rgba(45,90,69,0.55)" }}
      >
        Research • Intelligence • Impact
      </span>
      <span aria-hidden className="h-px w-20" style={{ background: "rgba(45,90,69,0.12)" }} />
    </div>
  );
}