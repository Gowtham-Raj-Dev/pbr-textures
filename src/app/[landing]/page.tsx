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
import { pageMeta, toolJsonLd } from "@/lib/seo";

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

  const featured = MATERIALS.filter((m) => spec.highlightCategories.includes(m.category)).slice(0, 8);

  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd data={toolJsonLd({ name: spec.title, description: spec.description, path: `/${spec.slug}/` })} />

      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">{spec.eyebrow}</span>
        <h1 className="mt-4 text-[34px] font-extrabold leading-[1.06] text-[color:var(--fg)] sm:text-[50px]">
          {spec.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)]">{spec.intro}</p>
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
            <div key={s.title} className="tile bg-[color:var(--card-alt)] p-7">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-[color:var(--fg)] shadow-[var(--shadow-sm)]">
                Step {idx + 1}
              </span>
              <h2 className="mt-6 text-[20px] font-bold text-[color:var(--fg)]">{s.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[color:var(--muted)]">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between border-b border-[color:var(--border)] pb-4">
          <div>
            <span className="eyebrow">Recommended Packs</span>
            <h2 className="mt-3 text-[28px] font-extrabold text-[color:var(--fg)]">Popular CC0 Materials</h2>
          </div>
          <a href={asset("/")} className="btn btn-outline h-9 px-4 text-[13px]">
            Browse all {MATERIALS.length} <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((m) => (
            <MaterialCard key={m.slug} material={m} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <span className="eyebrow">FAQ</span>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {spec.faqs.map((f) => (
            <div key={f.q} className="card p-6">
              <h3 className="text-[16.5px] font-bold text-[color:var(--fg)]">{f.q}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
