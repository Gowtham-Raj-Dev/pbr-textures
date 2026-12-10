"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronRight, Menu, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { asset } from "@/lib/asset";
import { NAV_LINKS, SISTER } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        className={`sticky top-0 z-50 w-full border-b transition-shadow duration-200 ${
          scrolled || open
            ? "border-[color:var(--border-strong)] shadow-[0_6px_24px_-16px_rgba(0,0,0,0.16)]"
            : "border-[color:var(--border)]"
        }`}
      >
        {/* Separate background blur layer so fixed mobile drawer is never trapped inside header */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-white/95 backdrop-blur-md" />

        <div className="wrap flex h-16 items-center justify-between gap-3">
          <a href={asset("/")} aria-label="PBR Textures home" className="shrink-0">
            <Logo />
          </a>

          <nav
            className="hidden items-center gap-1 rounded-full border border-[color:var(--border)] bg-[color:var(--card-alt)] p-1 lg:flex"
            aria-label="Main"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={asset(l.href)}
                aria-current={active(l.href) ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-all duration-200 ${
                  active(l.href)
                    ? "bg-white text-[color:var(--fg)] shadow-[0_2px_8px_-3px_rgba(0,0,0,0.18)]"
                    : "text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SISTER.url}
              target="_blank"
              rel="noopener"
              className="btn btn-outline hidden h-10 px-4 text-[13px] sm:inline-flex"
            >
              models.codelove.in <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
            <a href={asset("/generator/")} className="btn btn-primary h-9 px-3.5 text-[12.5px] sm:h-10 sm:px-4 sm:text-[13px]">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Image to PBR</span>
              <span className="sm:hidden">Make PBR</span>
            </a>

            <button
              type="button"
              className="icon-btn h-9 w-9 border border-[color:var(--border)] sm:h-10 sm:w-10 lg:hidden"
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
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-[color:var(--border)] bg-white pb-10 pt-6 lg:hidden"
        >
          <div className="wrap grid gap-3">
            <p className="label px-1">Menu</p>
            <div className="grid gap-2.5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={asset(l.href)}
                  onClick={() => setOpen(false)}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-[20px] border px-5 py-4 text-[16px] font-bold transition-colors ${
                    active(l.href)
                      ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-white"
                      : "border-[color:var(--border)] bg-[color:var(--bg-alt)] text-[color:var(--fg)]"
                  }`}
                >
                  {l.label}
                  <ChevronRight className="h-4 w-4 opacity-60" />
                </a>
              ))}
              <a
                href={asset("/generator/")}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-[20px] border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-5 py-4 text-[16px] font-bold text-[color:var(--fg)]"
              >
                Image to PBR Studio
                <ChevronRight className="h-4 w-4 opacity-60" />
              </a>
              <a
                href={SISTER.url}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-between rounded-[20px] border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-5 py-4 text-[16px] font-bold text-[color:var(--fg)]"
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
