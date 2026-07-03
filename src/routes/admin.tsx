import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useIsAdmin } from "@/hooks/use-is-admin";
import type { Database } from "@/integrations/supabase/types";

type PostRow = Database["public"]["Tables"]["posts"]["Row"];

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Review Pending Posts" },
      { name: "description", content: "Approve or reject pending bulletin board submissions." },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const { session, loading: authLoading } = useAuth();
  const { isAdmin, checked } = useIsAdmin();
  const [tab, setTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [rows, setRows] = useState<PostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [claimMsg, setClaimMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !session) navigate({ to: "/auth" });
  }, [authLoading, session, navigate]);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("status", tab)
      .order("created_at", { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  }, [tab]);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  const setStatus = async (
    id: string,
    status: "approved" | "rejected",
    note?: string,
  ) => {
    setBusy(id);
    const patch: Database["public"]["Tables"]["posts"]["Update"] = {
      status,
      moderation_note: note ?? null,
      approved_by: status === "approved" ? session?.user.id ?? null : null,
      approved_at: status === "approved" ? new Date().toISOString() : null,
    };
    const { error } = await supabase.from("posts").update(patch).eq("id", id);
    setBusy(null);
    if (error) {
      alert(error.message);
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const claimAdmin = async () => {
    setClaiming(true);
    setClaimMsg(null);
    const { data, error } = await supabase.rpc("claim_admin_if_none");
    setClaiming(false);
    if (error) setClaimMsg(error.message);
    else if (data) {
      setClaimMsg("You are now admin. Reloading…");
      setTimeout(() => window.location.reload(), 600);
    } else {
      setClaimMsg("An admin already exists. Ask them to grant you access.");
    }
  };

  if (authLoading || !checked) {
    return (
      <div className="cork-bg min-h-screen flex items-center justify-center">
        <span className="font-display text-[10px] text-paper">LOADING…</span>
      </div>
    );
  }

  if (!session) return null;

  if (!isAdmin) {
    return (
      <div className="cork-bg min-h-screen text-ink flex items-center justify-center px-4">
        <div
          className="pixel-border pixel-shadow bg-paper p-6 max-w-md w-full space-y-4"
          style={{ transform: "rotate(-1deg)" }}
        >
          <h1 className="font-display text-[12px] uppercase">Not an admin</h1>
          <p className="font-body text-lg">
            This page is only for board moderators. If you're setting up the site
            for the first time, you can claim admin below — this only works while
            no admin exists yet.
          </p>
          <button
            onClick={claimAdmin}
            disabled={claiming}
            className="w-full font-display text-[10px] py-2 pixel-border pixel-shadow-sm bg-accent-red disabled:opacity-50"
            style={{ color: "var(--paper)" }}
          >
            {claiming ? "CLAIMING…" : "▶ CLAIM ADMIN (BOOTSTRAP)"}
          </button>
          {claimMsg && <p className="font-body text-base">{claimMsg}</p>}
          <Link to="/" className="block text-center font-display text-[9px] underline">
            ← BACK TO BOARD
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cork-bg min-h-screen text-ink">
      <header className="border-b-4 border-ink bg-paper">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <h1 className="font-display text-[14px] uppercase">Admin — Moderation</h1>
          <Link to="/" className="font-display text-[9px] underline">
            ← BACK TO BOARD
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-2 mb-6">
          {(["pending", "approved", "rejected"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="font-display text-[9px] px-3 py-2 pixel-border"
              style={{
                background: tab === t ? "var(--ink)" : "var(--paper)",
                color: tab === t ? "var(--paper)" : "var(--ink)",
              }}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="font-display text-[10px] text-paper">LOADING…</p>
        ) : rows.length === 0 ? (
          <p className="font-display text-[10px] text-paper">
            ▒▒ NOTHING {tab.toUpperCase()} ▒▒
          </p>
        ) : (
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.id} className="pixel-border pixel-shadow bg-paper p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-display text-[9px] uppercase">
                    [{r.category}] {r.title}
                  </span>
                  <span className="font-body text-sm text-ink/70">
                    {r.author_handle ? `@${r.author_handle}` : r.user_id.slice(0, 8)}
                    {" ▪ "}
                    {new Date(r.created_at).toLocaleString()}
                  </span>
                </div>
                <p className="font-body text-lg whitespace-pre-wrap">{r.body}</p>
                {r.image_url && (
                  <img
                    src={r.image_url}
                    alt=""
                    className="max-h-48 pixel-border"
                    style={{ imageRendering: "pixelated" }}
                  />
                )}
                {r.video_url && (
                  <video src={r.video_url} controls className="max-h-48 pixel-border" />
                )}
                {r.moderation_note && (
                  <p className="font-body text-sm text-accent-red">
                    note: {r.moderation_note}
                  </p>
                )}
                {tab === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setStatus(r.id, "approved")}
                      disabled={busy === r.id}
                      className="font-display text-[9px] px-3 py-2 pixel-border pixel-shadow-sm bg-sticky-mint disabled:opacity-50"
                    >
                      ✓ APPROVE
                    </button>
                    <button
                      onClick={() => {
                        const note = window.prompt("Reason (optional)") ?? undefined;
                        setStatus(r.id, "rejected", note || undefined);
                      }}
                      disabled={busy === r.id}
                      className="font-display text-[9px] px-3 py-2 pixel-border pixel-shadow-sm bg-accent-red disabled:opacity-50"
                      style={{ color: "var(--paper)" }}
                    >
                      ✕ REJECT
                    </button>
                  </div>
                )}
                {tab !== "pending" && (
                  <button
                    onClick={() =>
                      setStatus(r.id, tab === "approved" ? "rejected" : "approved")
                    }
                    disabled={busy === r.id}
                    className="font-display text-[9px] px-3 py-2 pixel-border disabled:opacity-50"
                  >
                    Move to {tab === "approved" ? "rejected" : "approved"}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
