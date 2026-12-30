"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CommentForm({ postId }) {
  // State variables to manage user authentication, form content, submission status, and errors
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
 
  // useEffect hook to check user authentication status on component mount
  useEffect(() => {

    // Create a Supabase client instance
    const supabase = createClient();
   
    // Check if the user is already authenticated and update state accordingly
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
      setCheckingAuth(false);
    });


    // Set up an authentication state change listener to update user state when authentication status changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setCheckingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() || submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post_id: postId,
          content,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not post reply.");
        return;
      }

      setContent("");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="my-4 h-24 animate-pulse rounded-xl bg-neutral-900" />
    );
  }

  if (!user) {
    return (
      <div className="my-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 text-sm text-neutral-400">
        Sign in with Google above to join the conversation.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="my-4 space-y-3">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a reply..."
        rows={3}
        disabled={submitting}
        className="w-full resize-none rounded-xl border border-neutral-800 bg-neutral-900 p-3 text-sm text-white placeholder-neutral-500 focus:border-neutral-600 focus:outline-none"
      />

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex items-center justify-between">
        <span className="text-xs text-neutral-500">
          Replying as {user.user_metadata?.full_name || user.email}
        </span>
        <button
          type="submit"
          disabled={submitting || !content.trim()}
          className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Posting..." : "Reply"}
        </button>
      </div>
    </form>
  );
}