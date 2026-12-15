import type { ReactNode } from "react";

/** Eyebrow + big short heading + one muted line, with an optional action on the right. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
      <div className="max-w-2xl space-y-3">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <Tag className="text-[30px] font-semibold leading-[1.1] text-[color:var(--fg)] sm:text-[40px]">{title}</Tag>
        {description ? <p className="text-[15.5px] leading-relaxed text-[color:var(--muted)]">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
