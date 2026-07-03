import type { BoardCategory, BoardItem } from "@/data/board";
import type { Database } from "@/integrations/supabase/types";

type PostRow = Database["public"]["Tables"]["posts"]["Row"];

const COLORS = ["yellow", "pink", "mint", "blue", "paper"] as const;

export function dbPostToBoardItem(p: PostRow): BoardItem {
  // deterministic rotation from id so cards don't jump on refresh
  let hash = 0;
  for (let i = 0; i < p.id.length; i++) hash = (hash * 31 + p.id.charCodeAt(i)) | 0;
  const rotate = ((hash % 100) / 100) * 6 - 3;

  const color =
    (p.color as BoardItem["color"] | null) ??
    (p.category === "student" ? "pink" : "paper");

  return {
    id: p.id,
    category: p.category as BoardCategory,
    title: p.title,
    body: p.body,
    author: p.author_handle ? `@${p.author_handle.replace(/^@/, "")}` : undefined,
    meta: undefined,
    rotate,
    color: (COLORS as readonly string[]).includes(color as string)
      ? (color as BoardItem["color"])
      : "paper",
    imageUrl: p.image_url ?? undefined,
    videoUrl: p.video_url ?? undefined,
  };
}
