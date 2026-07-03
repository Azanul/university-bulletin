import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — University Bulletin Board" },
      { name: "description", content: "Sign in with a magic link to pin posts to the board." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate({ to: "/" });
  }, [loading, session, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: window.location.origin },
    });
    setSubmitting(false);
    if (error) setError(error.message);
    else setSent(true);
  };

  return (
    <div className="cork-bg min-h-screen text-ink flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="mb-4">
          <Link to="/" className="font-display text-[9px] text-paper underline">
            ← BACK TO BOARD
          </Link>
        </div>
        <div className="pixel-border pixel-shadow bg-paper p-6 space-y-4" style={{ transform: "rotate(-1deg)" }}>
          <h1 className="font-display text-[14px] uppercase">Sign in to pin</h1>
          <p className="font-body text-lg">
            Posting to the board requires an account. We'll email you a magic link — no password.
          </p>

          {sent ? (
            <div className="pixel-border p-3 bg-sticky-mint font-body text-lg">
              ✓ Check <strong>{email}</strong> for a sign-in link.
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full font-display text-[10px] px-2 py-2 pixel-border bg-white outline-none"
              />
              {error && (
                <p className="font-body text-base text-accent-red">{error}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full font-display text-[10px] py-2 pixel-border pixel-shadow-sm bg-accent-red disabled:opacity-50"
                style={{ color: "var(--paper)" }}
              >
                {submitting ? "SENDING…" : "▶ EMAIL ME A LINK"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
