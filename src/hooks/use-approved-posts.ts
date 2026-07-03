import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { BoardItem } from "@/data/board";
import { dbPostToBoardItem } from "@/lib/posts";

export function useApprovedPosts() {
  const [items, setItems] = useState<BoardItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("status", "approved")
      .order("approved_at", { ascending: false })
      .limit(100);
    if (!error && data) setItems(data.map(dbPostToBoardItem));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return { items, loading, refresh: load };
}
