const palette = ["#e63946", "#3a5cff", "#2bb673", "#ffd84d", "#ff8ab8", "#8a5a2b"];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function AuthorChip({ author }: { author: string }) {
  const clean = author.replace(/^@/, "");
  const color = palette[hash(clean) % palette.length];
  const initial = clean.charAt(0).toUpperCase() || "?";
  return (
    <span className="inline-flex items-center gap-2 font-body text-base text-ink/80">
      <span
        className="inline-flex items-center justify-center pixel-border font-display text-[8px]"
        style={{ width: 18, height: 18, background: color, color: "#f4e9c8" }}
        aria-hidden="true"
      >
        {initial}
      </span>
      <span>@{clean}</span>
    </span>
  );
}
