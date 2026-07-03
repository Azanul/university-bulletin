export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden pixel-border bg-ink text-paper">
      <div className="flex marquee-track whitespace-nowrap py-2">
        {doubled.map((s, i) => (
          <span
            key={i}
            className="font-display text-[10px] px-6 flex items-center gap-3"
          >
            <span className="inline-block w-2 h-2 bg-accent-red" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
