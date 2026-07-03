import { useCallback, useEffect, useState } from "react";

const KEY = "bulletin:seen-posts:v1";

function read(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(arr);
  } catch {
    return new Set();
  }
}

function write(seen: Set<string>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...seen]));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

/**
 * Per-client tracker of which post IDs have already been seen by this browser.
 * A post is considered "NEW" until it has been marked seen.
 */
export function useSeenPosts() {
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSeen(read());
    setHydrated(true);
  }, []);

  const isNew = useCallback(
    (id: string) => hydrated && !seen.has(id),
    [seen, hydrated],
  );

  const markSeen = useCallback((ids: string[]) => {
    setSeen((prev) => {
      let changed = false;
      const next = new Set(prev);
      for (const id of ids) {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      }
      if (changed) write(next);
      return changed ? next : prev;
    });
  }, []);

  return { isNew, markSeen, hydrated };
}
