import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MaterialDetailStudio } from "@/components/MaterialDetailStudio";
import { MATERIALS, getMaterialBySlug } from "@/lib/pbr/catalog";
import { materialJsonLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return MATERIALS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) return {};
  return pageMeta({
    title: `${material.name} PBR Texture – Seamless, Free CC0`,
    absoluteTitle: true,
    description: `${material.summary} Download free seamless ${material.name} Albedo, Normal, Roughness, Height & AO maps in 512px, 1K and 2K.`,
    path: `/material/${material.slug}/`,
  });
}

export default async function MaterialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) notFound();

  const related = MATERIALS.filter((m) => m.category === material.category && m.slug !== material.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={materialJsonLd(material)} />
      <MaterialDetailStudio material={material} related={related} />
    </>
  );
}
