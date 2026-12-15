import type { ReactNode } from "react";

export function SimplePage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.08] text-[color:var(--fg)] sm:text-[48px]">{title}</h1>
        {intro ? <p className="mt-4 text-[17px] leading-relaxed text-[color:var(--muted)]">{intro}</p> : null}
        <div className="prose-doc mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60 p-6 sm:p-10">{children}</div>
      </div>
    </section>
  );
}
