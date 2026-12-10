export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden className="shrink-0">
        <rect width="64" height="64" rx="14" fill="#09090b" />
        <polygon points="32,12 52,23 32,34 12,23" fill="#ffffff" />
        <polygon points="12,23 32,34 32,54 12,43" fill="#d4d4d8" />
        <polygon points="32,34 52,23 52,43 32,54" fill="#71717a" />
        <path
          d="M32 12 L52 23 L52 43 L32 54 L12 43 L12 23 Z M12 23 L32 34 L52 23 M32 34 L32 54"
          stroke="#09090b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M22 17.5 L42 28.5 M42 17.5 L22 28.5" stroke="#09090b" strokeWidth="1.3" strokeOpacity="0.35" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-tight text-[color:var(--fg)]">
          PBR Textures
        </span>
        <span className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[color:var(--subtle)]">
          by CodeLove
        </span>
      </span>
    </span>
  );
}
