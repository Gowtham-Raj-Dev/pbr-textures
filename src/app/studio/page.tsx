"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MaterialDetailStudio } from "@/components/MaterialDetailStudio";
import { MATERIALS, getMaterialBySlug } from "@/lib/pbr/catalog";

function StudioInner() {
  const params = useSearchParams();
  const slug = params.get("m") ?? "";
  const [selectedSlug, setSelectedSlug] = useState(slug || MATERIALS[0].slug);

  useEffect(() => {
    if (slug && getMaterialBySlug(slug)) {
      setSelectedSlug(slug);
    }
  }, [slug]);

  const material = useMemo(() => getMaterialBySlug(selectedSlug) ?? MATERIALS[0], [selectedSlug]);
  const related = useMemo(
    () => MATERIALS.filter((m) => m.category === material.category && m.slug !== material.slug).slice(0, 4),
    [material]
  );

  return <MaterialDetailStudio material={material} related={related} />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="wrap py-16 text-center font-mono text-sm">Loading 3D PBR Studio…</div>}>
      <StudioInner />
    </Suspense>
  );
}
