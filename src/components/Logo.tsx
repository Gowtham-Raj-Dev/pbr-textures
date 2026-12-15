import { useId } from "react";

/** Brand mark: emerald to lime tile with a dark PBR cube. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  const gradient = `pbr-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden className={`${className} shrink-0`}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#a3e635" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${gradient})`} />
      <path d="M32 11.5 50 21.75 32 32 14 21.75z" fill="#07070b" fillOpacity="0.92" />
      <path d="M14 21.75 32 32v20.5L14 42.25z" fill="#07070b" fillOpacity="0.68" />
      <path d="M50 21.75 32 32v20.5l18-10.25z" fill="#07070b" fillOpacity="0.45" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[17px] font-semibold tracking-tight text-[color:var(--fg)]">PBR Textures</span>
    </span>
  );
}
