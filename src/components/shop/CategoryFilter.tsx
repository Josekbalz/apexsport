"use client";
import { Category } from "@/types";
import { cn } from "@/lib/utils";

const categories: { value: Category | "todos"; label: string }[] = [
  { value: "todos",      label: "Todos" },
  { value: "proteina",   label: "Proteína" },
  { value: "creatina",   label: "Creatina" },
  { value: "preworkout", label: "Pre-workout" },
  { value: "vitaminas",  label: "Vitaminas" },
  { value: "perdida",    label: "Pérdida de peso" },
];

interface Props {
  active: string;
  onChange: (cat: string) => void;
}

export function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150",
            active === value
              ? "bg-ink-900 text-white border-ink-900"
              : "bg-white border-ink-200 text-ink-600 hover:border-ink-400 hover:text-ink-900"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
