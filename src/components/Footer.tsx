import { ArrowUpRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { asset } from "@/lib/asset";
import { CATEGORIES } from "@/lib/pbr/catalog";
import { LANDINGS } from "@/lib/landings";
import { NETWORK_LINKS, SITE, SISTER } from "@/lib/site";

const linkCls = "group inline-flex items-center gap-1 text-[14px] text-[color:var(--muted)] transition-colors hover:text-[color:var(--fg)]";
const arrow = <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:opacity-100" />;

export function Footer() {
  return (
    <footer className="relative z-10 mt-16 w-full border-t border-[color:var(--border)] bg-[color:var(--bg-alt)]">
      <div className="wrap pb-10 pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <a href={asset("/")} aria-label="Free PBR Textures home">
              <Logo />
            </a>
            <p className="mt-4 text-[14px] leading-relaxed text-[color:var(--muted)]">
              Free seamless CC0 3D PBR textures and a client-side Image-to-PBR generator. Preview materials in live WebGL and download 512px, 1K, or 2K packs.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip">
                <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--fg)]" /> CC0 Public Domain
              </span>
              <span className="chip">
                <Lock className="h-3.5 w-3.5 text-[color:var(--fg)]" /> Zero uploads
              </span>
            </div>
          </div>

          <div>
            <h3 className="label text-[color:var(--fg)]">Categories</h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <a href={asset(`/category/${c.slug}/`)} className={linkCls}>
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-[color:var(--fg)]">Guides &amp; Tools</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={asset("/model-texturer/")} className={linkCls}>
                  3D Model PBR Texturer
                </a>
              </li>
              <li>
                <a href={asset("/generator/")} className={linkCls}>
                  Image to PBR Generator
                </a>
              </li>
              <li>
                <a href={asset("/packs/")} className={linkCls}>
                  Starter Packs
                </a>
              </li>
              <li>
                <a href={asset("/developers/")} className={linkCls}>
                  Developers &amp; JSON API
                </a>
              </li>
              {LANDINGS.map((l) => (
                <li key={l.slug}>
                  <a href={asset(`/${l.slug}/`)} className={linkCls}>
                    {l.menu}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-[color:var(--fg)]">Info &amp; Legal</h3>
            <ul className="mt-4 space-y-2.5">
              <li><a href={asset("/about/")} className={linkCls}>About</a></li>
              <li><a href={asset("/license/")} className={linkCls}>CC0 License</a></li>
              <li><a href={asset("/privacy/")} className={linkCls}>Privacy Policy</a></li>
              <li><a href={asset("/terms/")} className={linkCls}>Terms of Use</a></li>
              <li><a href={asset("/contact/")} className={linkCls}>Contact</a></li>
              <li>
                <a href={`mailto:${SITE.email}`} className={linkCls}>
                  <Mail className="h-3.5 w-3.5" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SISTER.url} target="_blank" rel="noopener" className={linkCls}>
                  {SISTER.name} {arrow}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* CodeLove network */}
        <div className="mt-12 grid gap-8 rounded-[28px] border border-[color:var(--border)] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <nav aria-label="CodeLove network">
            <h3 className="label text-[color:var(--fg)]">CodeLove network</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
              {NETWORK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} title={l.title} target="_blank" rel="noopener" className={`${linkCls} !text-[13px]`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-[240px]">
            <a href={SITE.brandUrl} target="_blank" rel="noopener noreferrer" aria-label="CodeLove: codelove.in" className="block w-fit transition-opacity hover:opacity-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/codelove/codelove-footer-on-light.png")} alt="CodeLove" width={704} height={144} loading="lazy" className="h-11 w-auto grayscale" />
            </a>
            <p className="mt-3 text-[13px] leading-relaxed text-[color:var(--muted)]">
              CodeLove builds free web tools, 3D assets, apps and games for creators and developers.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[13px] text-[color:var(--muted)] sm:flex-row">
          <p>© 2026 {SITE.brand} · Released under CC0 1.0 Public Domain.</p>
          <div className="flex items-center gap-5 font-mono text-[11.5px]">
            <a href={asset("/sitemap.xml")} className="hover:text-[color:var(--fg)]">Sitemap</a>
            <a href={asset("/privacy/")} className="hover:text-[color:var(--fg)]">Privacy</a>
            <a href={asset("/terms/")} className="hover:text-[color:var(--fg)]">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
