"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronRight, Menu, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { asset } from "@/lib/asset";
import { NAV_LINKS, SISTER } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) =>
    href === "/" ? path === "/" || path === asset("/") : path.startsWith(href) || path.startsWith(asset(href));

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[color:var(--border)]">
        {/* Separate blur layer so the fixed mobile drawer is never trapped inside the header */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070b]/80 backdrop-blur-xl" />

        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href={asset("/")} aria-label="PBR Textures home" className="shrink-0 rounded-md">
            <Logo />
          </a>

          <div className="flex items-center gap-1">
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={asset(l.href)}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-[14px] transition-colors ${
                    active(l.href) ? "text-[color:var(--fg)]" : "text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={SISTER.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14px] text-[color:var(--muted)] transition-colors hover:text-[color:var(--fg)]"
              >
                3D Models <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </nav>

            <a href={asset("/generator/")} className="btn btn-primary ml-2 h-9 px-4 text-[13.5px]">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Image to PBR</span>
              <span className="sm:hidden">Make PBR</span>
            </a>

            <button
              type="button"
              className="icon-btn ml-1 border border-[color:var(--border)] lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Sibling full-screen mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-[color:var(--border)] bg-[color:var(--bg)] pb-10 pt-6 lg:hidden"
        >
          <div className="wrap grid gap-3">
            <p className="label px-1">Menu</p>
            <div className="grid gap-2">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={asset(l.href)}
                  onClick={() => setOpen(false)}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-[16px] font-medium transition-colors ${
                    active(l.href)
                      ? "border-[color:var(--accent-line)] bg-[color:var(--accent-soft)] text-[color:var(--fg)]"
                      : "border-[color:var(--border)] bg-[color:var(--card)] text-[color:var(--fg)]"
                  }`}
                >
                  {l.label}
                  <ChevronRight className="h-4 w-4 opacity-60" />
                </a>
              ))}
              <a
                href={asset("/generator/")}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-5 py-4 text-[16px] font-medium text-[color:var(--fg)]"
              >
                Image to PBR Studio
                <ChevronRight className="h-4 w-4 opacity-60" />
              </a>
              <a
                href={SISTER.url}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-5 py-4 text-[16px] font-medium text-[color:var(--fg)]"
              >
                models.codelove.in (3,000+ .GLBs)
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
