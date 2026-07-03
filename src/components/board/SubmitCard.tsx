import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { BoardCategory } from "@/data/board";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { AuthorChip } from "./AuthorChip";
import { Paperclip } from "./Paperclip";

export function SubmitCard() {
  const { session, profile, signOut } = useAuth();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<BoardCategory>("student");
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaKind, setMediaKind] = useState<"image" | "video" | null>(null);
  const [mediaName, setMediaName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handle = profile?.display_name ?? session?.user.email?.split("@")[0] ?? "anon";

  const pickFile = (f: File | undefined) => {
    if (!f) return;
    const kind = f.type.startsWith("video/")
      ? "video"
      : f.type.startsWith("image/")
        ? "image"
        : null;
    if (!kind) return;
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    setMediaUrl(URL.createObjectURL(f));
    setMediaKind(kind);
    setMediaName(f.name);
  };

  const clearMedia = () => {
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    setMediaUrl(null);
    setMediaKind(null);
    setMediaName(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const resetForm = () => {
    setTitle("");
    setBody("");
    clearMedia();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!session || !title.trim() || !body.trim() || submitting) return;
    setSubmitting(true);
    const { error: insertError } = await supabase.from("posts").insert({
      user_id: session.user.id,
      category,
      title: title.trim().toUpperCase(),
      body: body.trim(),
      author_handle: handle,
      color: category === "student" ? "pink" : "paper",
      // Note: file previews are local blob URLs and can't be shared —
      // media uploads to storage are not enabled yet, so we drop them here.
    });
    setSubmitting(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    resetForm();
    setJustSubmitted(true);
  };

  return (
    <div
      className="relative"
      style={{ transform: "rotate(-1deg)" }}
      data-aura="submit"
    >
      <div className="absolute left-1/2 -top-1 -translate-x-1/2 z-10">
        <span className="block w-[18px] h-[18px]" aria-hidden="true">
          <svg viewBox="0 0 12 12" width="18" height="18" shapeRendering="crispEdges">
            <rect x="3" y="2" width="6" height="6" fill="#2bb673" />
            <rect x="4" y="3" width="2" height="2" fill="#8aff9e" />
            <rect x="3" y="1" width="6" height="1" fill="#1a1a1a" />
            <rect x="3" y="8" width="6" height="1" fill="#1a1a1a" />
            <rect x="2" y="2" width="1" height="6" fill="#1a1a1a" />
            <rect x="9" y="2" width="1" height="6" fill="#1a1a1a" />
          </svg>
        </span>
      </div>

      {!session ? (
        <div className="pixel-border pixel-shadow p-4 pt-6 bg-paper space-y-3">
          <h3 className="font-display text-[11px] uppercase">Pin Something Up</h3>
          <p className="font-body text-lg">
            Posting requires an account. All submissions are reviewed by an admin before they appear on the board.
          </p>
          <Link
            to="/auth"
            className="block text-center font-display text-[10px] py-2 pixel-border pixel-shadow-sm bg-accent-red"
            style={{ color: "var(--paper)" }}
          >
            ▶ SIGN IN TO SUBMIT
          </Link>
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="pixel-border pixel-shadow p-4 pt-6 bg-paper space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-[11px] uppercase">Submit a Post</h3>
            <button
              type="button"
              onClick={() => signOut()}
              className="font-display text-[8px] underline"
            >
              SIGN OUT
            </button>
          </div>
          <div className="font-body text-base text-ink/80">
            submitting as <AuthorChip author={handle} /> — admin review required
          </div>

          {justSubmitted && (
            <div className="pixel-border p-2 bg-sticky-mint font-body text-base">
              ✓ Submitted. An admin will review it shortly.{" "}
              <button
                type="button"
                onClick={() => setJustSubmitted(false)}
                className="underline font-display text-[8px] ml-1"
              >
                SUBMIT ANOTHER
              </button>
            </div>
          )}

          <div className="flex gap-2 flex-wrap">
            {(["student", "news", "article", "event"] as BoardCategory[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className="font-display text-[8px] px-2 py-1 pixel-border"
                style={{
                  background: category === c ? "var(--ink)" : "transparent",
                  color: category === c ? "var(--paper)" : "var(--ink)",
                }}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="TITLE"
            maxLength={48}
            className="w-full font-display text-[10px] px-2 py-2 pixel-border bg-white outline-none"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What's on the board?"
            rows={3}
            maxLength={200}
            className="w-full font-body text-lg px-2 py-2 pixel-border bg-white outline-none resize-none"
          />

          <input
            ref={fileRef}
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => pickFile(e.target.files?.[0])}
          />

          {mediaUrl ? (
            <div className="pixel-border bg-white p-2 flex items-center gap-2">
              {mediaKind === "video" ? (
                <video
                  src={mediaUrl}
                  muted
                  className="w-12 h-12 object-cover pixel-border bg-black"
                />
              ) : (
                <img
                  src={mediaUrl}
                  alt=""
                  className="w-12 h-12 object-cover pixel-border"
                  style={{ imageRendering: "pixelated" }}
                />
              )}
              <span className="font-body text-base flex-1 truncate">
                {mediaKind === "video" ? "▶ " : ""}
                {mediaName}
              </span>
              <button
                type="button"
                onClick={clearMedia}
                className="font-display text-[8px] px-2 py-1 pixel-border"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 font-display text-[9px] py-2 pixel-border bg-white hover:bg-paper"
            >
              <Paperclip size={16} />
              ATTACH (PREVIEW ONLY)
            </button>
          )}

          {error && (
            <p className="font-body text-base text-accent-red">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full font-display text-[10px] py-2 pixel-border pixel-shadow-sm bg-accent-red disabled:opacity-50"
            style={{ color: "var(--paper)" }}
          >
            {submitting ? "SUBMITTING…" : "▶ SUBMIT FOR REVIEW"}
          </button>
        </form>
      )}
    </div>
  );
}
