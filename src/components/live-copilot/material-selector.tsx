"use client";

import { ChevronDown, Gem } from "lucide-react";
import { useState } from "react";

type MaterialSelectorProps = {
  options: string[];
  value: string;
  onChange: (material: string) => void;
};

export function MaterialSelector({ options, value, onChange }: MaterialSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="space-y-3">
      <button
        className="flex h-14 w-full items-center justify-between rounded-full border border-[var(--color-line)] bg-[var(--color-card)] px-5 shadow-sm"
        onClick={() => setOpen((prev) => !prev)}
        type="button"
      >
        <span className="flex items-center gap-2">
          <Gem className="h-4 w-4 text-blue-500" />
          <span className="font-headline text-base font-bold">{value}</span>
        </span>
        <ChevronDown className={`h-4 w-4 text-[var(--color-muted)] transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--color-line)] bg-white p-3">
          {options.map((material) => (
            <button
              className={`rounded-lg px-2 py-2 text-xs transition ${
                material === value ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
              }`}
              key={material}
              onClick={() => {
                onChange(material);
                setOpen(false);
              }}
              type="button"
            >
              {material}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

