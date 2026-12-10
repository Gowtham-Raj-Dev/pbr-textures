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
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 text-[36px] font-extrabold leading-[1.08] text-[color:var(--fg)] sm:text-[48px]">{title}</h1>
        {intro ? <p className="mt-4 text-[17px] leading-relaxed text-[color:var(--muted)]">{intro}</p> : null}
        <div className="panel mt-8 p-6 sm:p-10 prose-doc">{children}</div>
      </div>
    </section>
  );
}
