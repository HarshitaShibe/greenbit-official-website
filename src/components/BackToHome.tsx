export default function BackToHome({ href = "/" }: { href?: string }) {
  return (
    <a
      href={href}
      aria-label="Back to home"
      title="Back to home"
      className="group fixed left-5 top-5 z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/20 backdrop-blur-md transition duration-300 ease-out hover:-translate-x-0.5 hover:bg-black/55 sm:left-7 sm:top-7"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
    </a>
  );
}