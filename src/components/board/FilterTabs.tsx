import type { BoardCategory } from "@/data/board";

export type Filter = "all" | BoardCategory;

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "news", label: "NEWS" },
  { id: "article", label: "ARTICLES" },
  { id: "student", label: "STUDENT" },
  { id: "event", label: "EVENTS" },
];

export function FilterTabs({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className="font-display text-[10px] px-3 py-2 pixel-border pixel-shadow-sm transition-none"
            style={{
              background: active ? "var(--ink)" : "var(--paper)",
              color: active ? "var(--paper)" : "var(--ink)",
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
