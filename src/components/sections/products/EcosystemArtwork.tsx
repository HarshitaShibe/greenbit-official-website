export default function EcosystemArt() {
  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-[2400px]">
        <style>{`
          @keyframes gb-f1{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
          @keyframes gb-f2{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
          @keyframes gb-f3{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}
          @keyframes gb-dot{0%,100%{opacity:.25}50%{opacity:.85}}
          .gb-f1{animation:gb-f1 4.2s ease-in-out infinite}
          .gb-f2{animation:gb-f2 5s ease-in-out infinite .4s}
          .gb-f3{animation:gb-f3 3.8s ease-in-out infinite .7s}
          .gb-dotp{animation:gb-dot 2.6s ease-in-out infinite}
          @media (prefers-reduced-motion: reduce){.gb-f1,.gb-f2,.gb-f3,.gb-dotp{animation:none!important}}
        `}</style>

        <svg viewBox="0 78 600 320" className="h-auto w-full" fill="none" role="img" aria-label="GreenBit connected product ecosystem">
          <defs>
            <filter id="gb-shadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="13" stdDeviation="17" floodColor="#173E2C" floodOpacity="0.18" />
            </filter>
            <linearGradient id="gb-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(255,255,255,0.72)" />
              <stop offset="1" stopColor="rgba(232,240,234,0.42)" />
            </linearGradient>
            <linearGradient id="gb-cream" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F4F5F1" />
              <stop offset="1" stopColor="#E7EBE4" />
            </linearGradient>
          </defs>

          <g>
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 5 }).map((_, c) => {
                const pulse = (r + c) % 4 === 0;
                return (
                  <circle key={`${r}-${c}`} cx={64 + c * 26} cy={190 + r * 24} r="3.4" fill="#245C44"
                    opacity={0.16 + c * 0.12} className={pulse ? "gb-dotp" : undefined}
                    style={pulse ? { animationDelay: `${(r + c) * 0.2}s` } : undefined} />
                );
              }),
            )}
          </g>

          <g className="gb-f2" filter="url(#gb-shadow)">
            <rect x="222" y="108" width="132" height="196" rx="14" fill="#245C44" />
            <rect x="246" y="140" width="78" height="8" rx="4" fill="rgba(255,255,255,0.92)" />
            <rect x="246" y="160" width="64" height="7" rx="3.5" fill="rgba(255,255,255,0.6)" />
            <rect x="246" y="176" width="70" height="7" rx="3.5" fill="rgba(255,255,255,0.6)" />
            <rect x="246" y="192" width="48" height="7" rx="3.5" fill="rgba(255,255,255,0.45)" />
          </g>

          <g className="gb-f2" style={{ animationDelay: "1s" }} filter="url(#gb-shadow)">
            <rect x="372" y="150" width="168" height="126" rx="16" fill="url(#gb-cream)" />
            <rect x="488" y="164" width="38" height="38" rx="8" fill="#10B981" />
            <rect x="392" y="170" width="74" height="8" rx="4" fill="#5E9C77" />
            <rect x="392" y="190" width="58" height="7" rx="3.5" fill="#AEC6B4" />
            <rect x="392" y="224" width="134" height="7" rx="3.5" fill="#AEC6B4" />
            <rect x="392" y="240" width="100" height="7" rx="3.5" fill="#C6D4C8" />
          </g>

          <g className="gb-f1" filter="url(#gb-shadow)">
            <rect x="258" y="176" width="120" height="162" rx="16" fill="url(#gb-glass)" stroke="rgba(255,255,255,0.82)" strokeWidth="1.2" />
            <rect x="278" y="198" width="60" height="7" rx="3.5" fill="rgba(36,92,68,0.5)" />
            <rect x="278" y="214" width="44" height="6" rx="3" fill="rgba(36,92,68,0.32)" />
          </g>

          <g className="gb-f3" filter="url(#gb-shadow)">
            <circle cx="330" cy="350" r="48" fill="#3E8C63" />
            <path d="M330,350 L330,302 A48,48 0 0,1 372,374 Z" fill="#10B981" />
            <circle cx="330" cy="350" r="20" fill="#F1F3EE" />
          </g>

          <g className="gb-f3" style={{ animationDelay: ".3s" }}>
            <rect x="408" y="92" width="30" height="30" rx="8" fill="#3E8C63" filter="url(#gb-shadow)" />
          </g>
          <g className="gb-f1" style={{ animationDelay: ".6s" }}>
            <circle cx="196" cy="118" r="9" fill="#10B981" filter="url(#gb-shadow)" />
          </g>
        </svg>
      </div>
    </div>
  );
}