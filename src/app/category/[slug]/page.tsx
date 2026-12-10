import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MaterialCard } from "@/components/MaterialCard";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { CATEGORIES, getCategoryBySlug, getMaterialsByCategory } from "@/lib/pbr/catalog";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return pageMeta({
    title: cat.seoTitle,
    description: cat.seoDescription,
    path: `/category/${cat.slug}/`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const items = getMaterialsByCategory(cat.slug);

  return (
    <div className="wrap py-10 sm:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">Category · {items.length} Materials</span>
        <h1 className="mt-4 text-[36px] font-extrabold leading-[1.06] text-[color:var(--fg)] sm:text-[50px]">{cat.name}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)]">{cat.description}</p>
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-2">
        <a
          href={asset("/")}
          className="rounded-full border border-[color:var(--border)] bg-[color:var(--card-alt)] px-4 py-2 text-[13px] font-semibold text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
        >
          All Categories
        </a>
        {CATEGORIES.map((c) => (
          <a
            key={c.slug}
            href={asset(`/category/${c.slug}/`)}
            className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
              c.slug === cat.slug
                ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-white"
                : "border-[color:var(--border)] bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
            }`}
          >
            {c.shortName}
          </a>
        ))}
      </div>

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((m) => (
          <MaterialCard key={m.slug} material={m} />
        ))}
      </div>

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
