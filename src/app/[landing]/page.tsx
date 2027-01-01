import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ImageToPbrStudio } from "@/components/ImageToPbrStudio";
import { MaterialCard } from "@/components/MaterialCard";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { LANDINGS, getLandingBySlug } from "@/lib/landings";
import { MATERIALS } from "@/lib/pbr/catalog";
import { faqJsonLd, pageMeta, toolJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const { landing } = await params;
  const spec = getLandingBySlug(landing);
  if (!spec) return {};
  return pageMeta({
    title: spec.metaTitle,
    description: spec.description,
    path: `/${spec.slug}/`,
    absoluteTitle: true,
  });
}

export default async function LandingPage({ params }: { params: Promise<{ landing: string }> }) {
  const { landing } = await params;
  const spec = getLandingBySlug(landing);
  if (!spec) notFound();

  const featured = spec.match
    ? MATERIALS.filter((m) => spec.match!.test(m.slug)).slice(0, 24)
    : spec.highlightCategories.flatMap((c) => MATERIALS.filter((m) => m.category === c).slice(0, Math.ceil(16 / spec.highlightCategories.length)));
  const others = LANDINGS.filter((l) => l.slug !== spec.slug);

  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd data={toolJsonLd({ name: spec.title, description: spec.description, path: `/${spec.slug}/` })} />
      <JsonLd data={faqJsonLd(spec.faqs)} />

      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">{spec.eyebrow}</p>
        <h1 className="text-[34px] font-semibold leading-[1.06] text-[color:var(--fg)] sm:text-[52px]">{spec.title}</h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)] sm:text-[17px]">{spec.intro}</p>
      </div>

      {spec.showGenerator ? (
        <div className="mt-10">
          <ImageToPbrStudio />
        </div>
      ) : null}

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" />

      <section className="mt-12">
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {spec.steps.map((s, idx) => (
            <div key={s.title} className="tile p-6 sm:p-7">
              <span className="font-mono text-[12px] text-[color:var(--accent)]">Step {idx + 1}</span>
              <h2 className="mt-4 text-[20px] font-semibold text-[color:var(--fg)]">{s.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[color:var(--muted)]">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="eyebrow">Recommended Packs</p>
            <h2 className="text-[28px] font-semibold text-[color:var(--fg)] sm:text-[34px]">{spec.match ? spec.menu : "Free CC0"} materials to download</h2>
          </div>
          <a href={asset("/")} className="btn btn-ghost">
            Browse all {MATERIALS.length.toLocaleString()} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((m) => (
            <MaterialCard key={m.slug} material={m} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="eyebrow">FAQ</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {spec.faqs.map((f) => (
            <div key={f.q} className="card p-6">
              <h3 className="font-sans text-[16px] font-medium tracking-normal text-[color:var(--fg)]">{f.q}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="More guides" className="mt-14">
        <p className="eyebrow">More guides</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((l) => (
            <a key={l.slug} href={asset(`/${l.slug}/`)} className="pill">
              {l.menu}
            </a>
          ))}
        </div>
      </nav>

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
