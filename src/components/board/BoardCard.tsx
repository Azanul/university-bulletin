import type { BoardItem } from "@/data/board";
import { Pin, type PinColor } from "./Pin";
import { AuthorChip } from "./AuthorChip";
import { Paperclip } from "./Paperclip";

const colorMap: Record<NonNullable<BoardItem["color"]>, string> = {
  paper: "var(--paper)",
  yellow: "var(--sticky-yellow)",
  pink: "var(--sticky-pink)",
  mint: "var(--sticky-mint)",
  blue: "var(--sticky-blue)",
};

const pinForCategory: Record<BoardItem["category"], PinColor> = {
  news: "red",
  article: "blue",
  student: "yellow",
  event: "green",
};

const stampForCategory: Record<BoardItem["category"], { label: string; bg: string }> = {
  news: { label: "NEWS", bg: "var(--accent-red)" },
  article: { label: "ARTICLE", bg: "var(--accent-blue)" },
  student: { label: "STUDENT", bg: "var(--ink)" },
  event: { label: "EVENT", bg: "var(--accent-green)" },
};

// Deterministic "random" paperclip position based on post id so it is stable
// across SSR/client renders and the clip visibly grips the top edge of the photo.
function getPaperclipPosition(id: string) {
  const hash = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  // Keep clips away from the extreme corners so the whole jaw grips paper.
  const slots = [14, 26, 38, 50, 62, 74, 86];
  const left = slots[hash % slots.length];
  // Narrow tilt so the clip's opening stays roughly aligned with the top edge.
  const rotate = -8 + (hash % 17); // -8deg to +8deg
  return { left, rotate };
}


export function BoardCard({
  item,
  isNew = false,
}: {
  item: BoardItem;
  isNew?: boolean;
}) {
  const bg = colorMap[item.color ?? "paper"];
  const pin = item.isAd ? "yellow" : pinForCategory[item.category];
  const stamp = item.isAd
    ? { label: "AD", bg: "#ffb703" }
    : stampForCategory[item.category];
  const hasMedia = Boolean(item.imageUrl || item.videoUrl);
  const clipPos = hasMedia ? getPaperclipPosition(item.id) : null;


  return (
    <div
      className="relative"
      style={{ transform: `rotate(${item.rotate}deg)` }}
      data-aura={item.isAd ? "ad" : item.category}
    >
      {/* Diagonal "AD" tape ribbon in the corner */}
      {item.isAd && (
        <div
          aria-hidden="true"
          className="absolute -top-2 -right-3 z-20 font-display text-[9px] px-3 py-1 pixel-border"
          style={{
            background: "#ffb703",
            color: "var(--ink)",
            transform: "rotate(12deg)",
            letterSpacing: "1px",
          }}
        >
          AD ✦ SPONSORED
        </div>
      )}

      <div className="absolute left-1/2 -top-1 -translate-x-1/2 z-10">
        <Pin color={pin} />
      </div>

      <article
        className="pixel-border pixel-shadow torn-edge p-4 pt-6"
        style={{ background: bg }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="font-display text-[8px] px-2 py-1"
            style={{ background: stamp.bg, color: item.isAd ? "var(--ink)" : "#f4e9c8" }}
          >
            {stamp.label}
          </span>
          {isNew && !item.isAd && (
            <span className="font-display text-[8px] flex items-center gap-1 text-accent-red">
              NEW<span className="inline-block w-2 h-2 bg-accent-red blink" />
            </span>
          )}
        </div>

        <h3 className="font-display text-[11px] leading-[1.5] mb-2 uppercase">
          {item.title}
        </h3>

        {hasMedia && (
          <div className="relative mb-3 mt-3">
            <div className="pixel-border bg-white overflow-hidden">
              {item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="block w-full h-auto bg-black"
                />
              ) : (
                <img
                  src={item.imageUrl}
                  alt=""
                  loading="lazy"
                  className="block w-full h-auto"
                  style={{ imageRendering: "pixelated" }}
                />
              )}
            </div>
            {clipPos && (
              <>
                {/* Dark notch where the clip pinches the photo edge — sells the overlap */}
                <div
                  aria-hidden="true"
                  className="absolute z-10"
                  style={{
                    left: `calc(${clipPos.left}% - 7px)`,
                    top: -2,
                    width: 14,
                    height: 4,
                    background: "rgba(0,0,0,0.35)",
                    transform: `rotate(${clipPos.rotate}deg)`,
                    transformOrigin: "center",
                  }}
                />
                <div
                  className="absolute z-20"
                  style={{
                    left: `${clipPos.left}%`,
                    top: -13,
                    transform: `translateX(-50%) rotate(${clipPos.rotate}deg)`,
                    transformOrigin: "50% 60%",
                    filter:
                      "drop-shadow(1px 1px 0 rgba(0,0,0,0.55)) drop-shadow(2px 2px 0 rgba(0,0,0,0.25))",
                  }}
                >
                  <Paperclip size={30} />
                </div>
              </>
            )}
          </div>
        )}

        <p className="font-body text-xl leading-tight text-ink/90">{item.body}</p>

        {(item.author || item.meta) && (
          <div className="mt-3 pt-2 border-t-2 border-dashed border-ink/40 flex items-center justify-between gap-2 font-body text-base text-ink/70">
            {item.author ? <AuthorChip author={item.author} /> : <span />}
            <span className="text-right">{item.meta ?? ""}</span>
          </div>
        )}
      </article>
    </div>
  );
}
