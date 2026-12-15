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
    <div className="wrap pb-6 pt-10 sm:pt-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] text-[color:var(--subtle)]">
        <a href={asset("/")} className="hover:text-[color:var(--fg)]">Materials</a>
        <span>/</span>
        <span className="text-[color:var(--muted)]">{cat.shortName}</span>
      </nav>
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">Category · {items.length} materials</p>
        <h1 className="text-[36px] font-semibold leading-[1.06] text-[color:var(--fg)] sm:text-[52px]">{cat.name}</h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)]">{cat.description}</p>
      </div>

      <nav aria-label="Material categories" className="no-scrollbar -mx-4 mt-8 flex flex-nowrap gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <a href={asset("/")} className="pill">
          All Categories
        </a>
        {CATEGORIES.map((c) => (
          <a key={c.slug} href={asset(`/category/${c.slug}/`)} aria-current={c.slug === cat.slug ? "page" : undefined} className="pill">
            {c.shortName}
          </a>
        ))}
      </nav>

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((m) => (
          <MaterialCard key={m.slug} material={m} />
        ))}
      </div>

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
