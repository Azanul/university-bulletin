import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import Masonry from "react-masonry-css";
import { seedItems, deadlines } from "@/data/board";
import { BoardCard } from "@/components/board/BoardCard";
import { FilterTabs, type Filter } from "@/components/board/FilterTabs";
import { SubmitCard } from "@/components/board/SubmitCard";
import { Marquee } from "@/components/board/Marquee";
import { useSeenPosts } from "@/hooks/use-seen-posts";
import { useApprovedPosts } from "@/hooks/use-approved-posts";
import { useIsAdmin } from "@/hooks/use-is-admin";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "University Bulletin Board — Campus News, Articles & Student Posts" },
      {
        name: "description",
        content:
          "A pixel-art retro bulletin board for university news, articles, events, and student-generated posts.",
      },
      { property: "og:title", content: "University Bulletin Board" },
      {
        property: "og:description",
        content:
          "A pixel-art retro bulletin board for university news, articles, events, and student-generated posts.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const { items: approved } = useApprovedPosts();
  const { isAdmin } = useIsAdmin();
  const { isNew, markSeen, hydrated } = useSeenPosts();

  // Approved user submissions render first, then static seed/ads content.
  const items = useMemo(() => [...approved, ...seedItems], [approved]);

  const visible = useMemo(() => {
    const byCat = filter === "all" ? items : items.filter((i) => i.category === filter);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    const tokens = q.split(/\s+/).filter(Boolean);
    return byCat.filter((i) => {
      const hay = [i.title, i.body, i.author ?? "", i.meta ?? "", i.category]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [items, filter, query]);

  // Give the NEW badge time to be seen this visit, then mark visible posts seen.
  useEffect(() => {
    if (!hydrated) return;
    const ids = visible.filter((i) => !i.isAd).map((i) => i.id);
    if (ids.length === 0) return;
    const t = window.setTimeout(() => markSeen(ids), 4000);
    return () => window.clearTimeout(t);
  }, [visible, hydrated, markSeen]);

  return (
    <div className="cork-bg min-h-screen text-ink">
      {/* HEADER */}
      <header className="border-b-4 border-ink bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-block w-4 h-4 bg-accent-red pixel-border" />
            <h1 className="font-display text-[14px] sm:text-[18px] uppercase flex items-center">
              University Bulletin
              <span className="inline-block w-3 h-4 ml-2 bg-ink blink" />
            </h1>
          </div>
          <div className="font-display text-[9px] text-ink/70">
            EST. 1985 ▪ CHANNEL 04
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
          <Marquee items={deadlines} />
        </div>
      </header>

      {/* CONTROLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-4">
          <div>
            <h2 className="font-display text-[12px] uppercase mb-1 text-paper">
              The Board
            </h2>
            <p className="font-body text-xl text-paper/90">
              Everything pinned up this week. Move your cursor to scan.
            </p>
          </div>
          <FilterTabs value={filter} onChange={setFilter} />
        </div>
        <div className="relative max-w-md">
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 font-display text-[10px] text-ink/60"
          >
            ▸
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              filter === "all"
                ? "SEARCH THE BOARD…"
                : `SEARCH IN ${filter.toUpperCase()}…`
            }
            aria-label="Search posts"
            className="w-full font-display text-[10px] uppercase tracking-wider pl-8 pr-10 py-3 pixel-border pixel-shadow-sm bg-paper text-ink placeholder:text-ink/50 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 font-display text-[10px] px-2 py-1 pixel-border bg-paper hover:bg-ink hover:text-paper"
            >
              ✕
            </button>
          )}
        </div>
      </section>

      {/* BOARD GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <Masonry
          breakpointCols={{ default: 4, 1280: 4, 1024: 3, 640: 2, 480: 1 }}
          className="masonry-grid"
          columnClassName="masonry-col"
        >
          <SubmitCard />
          {isAdmin && (
            <Link
              to="/admin"
              className="block pixel-border pixel-shadow p-3 bg-sticky-mint font-display text-[9px] uppercase text-center"
              style={{ transform: "rotate(1deg)" }}
            >
              ▶ ADMIN DASHBOARD
            </Link>
          )}
          {visible.map((item) => (
            <BoardCard key={item.id} item={item} isNew={isNew(item.id)} />
          ))}
        </Masonry>

        {visible.length === 0 && (
          <div className="text-center py-16 font-display text-[10px] text-paper">
            ▒▒ NOTHING PINNED HERE YET ▒▒
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t-4 border-ink bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-display text-[9px]">
            © UNI BULLETIN BOARD ▪ ALL POSTS PROPERTY OF THEIR PINNERS
          </span>
          <span className="font-body text-base text-paper/70">
            press any key to refresh ✦ or just wait
          </span>
        </div>
      </footer>
    </div>
  );
}
