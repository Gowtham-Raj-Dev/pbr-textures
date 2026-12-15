"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  prefix?: string;
  ariaLabel?: string;
  placement?: "bottom" | "top";
  size?: "sm" | "md";
  className?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  prefix,
  ariaLabel,
  placement = "bottom",
  size = "md",
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Group options preserving order
  const groups: { name?: string; items: SelectOption[] }[] = [];
  for (const opt of options) {
    const last = groups[groups.length - 1];
    if (last && last.name === opt.group) {
      last.items.push(opt);
    } else {
      groups.push({ name: opt.group, items: [opt] });
    }
  }

  const triggerSize =
    size === "sm"
      ? "h-9 px-3.5 text-[12px]"
      : "h-11 px-4 text-[13.5px]";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex w-full items-center justify-between gap-2.5 rounded-full border bg-white/[0.03] font-medium text-[color:var(--fg)] transition-all ${triggerSize} ${
          open
            ? "border-[color:var(--accent-line)] ring-2 ring-[color:var(--accent)]/15"
            : "border-[color:var(--border-strong)] hover:border-white/25"
        }`}
      >
        <span className="truncate">
          {prefix ? <span className="mr-1 font-normal text-[color:var(--subtle)]">{prefix}</span> : null}
          {selected?.label ?? value}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[color:var(--muted)] transition-transform duration-200 ${
            open ? "rotate-180 text-[color:var(--fg)]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          className={`absolute left-0 z-50 max-h-72 min-w-[210px] w-full overflow-y-auto rounded-2xl border border-[color:var(--border)] bg-[color:var(--elevated)] p-1.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.7)] ${
            placement === "top" ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {groups.map((grp, gi) => (
            <div key={grp.name ?? `g-${gi}`} className={gi > 0 ? "mt-1 border-t border-[color:var(--border)] pt-1" : ""}>
              {grp.name ? (
                <div className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[color:var(--subtle)]">
                  {grp.name}
                </div>
              ) : null}
              {grp.items.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                      isSelected
                        ? "bg-[color:var(--accent-soft)] font-medium text-[#a7f3d0]"
                        : "text-[color:var(--fg)] hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
