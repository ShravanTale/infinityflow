"use client";

import React from 'react'
import { useState } from 'react';
import { Heart, ThumbsDown } from "lucide-react";

const VoteButtons = ({ postId, initialLikes, initialDislikes, initialUserVote, isLoggedIn }) => {

    const [likes, setLikes] = useState(initialLikes);
    const [dislikes, setDislikes] = useState(initialDislikes);
    const [userVote, setUserVote] = useState(initialUserVote);
    const [isUpdating, setIsUpdating] = useState(false);
    const [hint, setHint] = useState("");

    const handleVote = async (e, clickedType) => {
    // 1. Stop click from opening the PostCard link
    e.preventDefault();
    e.stopPropagation();

    // 2. Safety guards
    if (!isLoggedIn) {
      setHint("Sign in to vote");
      return;
    }
    if (isUpdating) return;

    // 3. Backup snapshot (in case the API call fails in Step 3)
    const prevLikes = likes;
    const prevDislikes = dislikes;
    const prevVote = userVote;

    // 4. Mirror the 3-way decision from /api/votes for instant UI feedback
    let nextLikes = likes;
    let nextDislikes = dislikes;
    let nextVote = clickedType;

    if (!userVote) {
      // Path A: No vote yet -> add 1
      if (clickedType === "like") nextLikes += 1;
      else nextDislikes += 1;
    } else if (userVote === clickedType) {
      // Path B: Clicked same button again -> un-vote
      nextVote = null;
      if (clickedType === "like") nextLikes -= 1;
      else nextDislikes -= 1;
    } else {
      // Path C: Switching from like <-> dislike
      if (clickedType === "like") {
        nextLikes += 1;
        nextDislikes -= 1;
      } else {
        nextDislikes += 1;
        nextLikes -= 1;
      }
    }

    // 5. Update the screen immediately (optimistic update)
    setHint("");
    setLikes(nextLikes);
    setDislikes(nextDislikes);
    setUserVote(nextVote);

    // Step 3 (background fetch + rollback) will go right here
    // 6. Save to Supabase in the background
    setIsUpdating(true);

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post_id: postId,
          vote_type: clickedType,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not save vote");
      }
    } catch (err) {
      // Restore the backup snapshot if the server or network failed
      setLikes(prevLikes);
      setDislikes(prevDislikes);
      setUserVote(prevVote);
      setHint(err.message || "Could not save vote");
    } finally {
      setIsUpdating(false);
    }
  };

        return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={(e) => handleVote(e, "like")}
        disabled={isUpdating}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition disabled:opacity-60 ${
          userVote === "like"
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
            : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
        }`}
      >
        <Heart className="h-3 w-3" />
        <span>{likes}</span>
      </button>

      <button
        type="button"
        onClick={(e) => handleVote(e, "dislike")}
        disabled={isUpdating}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition disabled:opacity-60 ${
          userVote === "dislike"
            ? "border-red-500/40 bg-red-500/15 text-red-400"
            : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
        }`}
      >
        <ThumbsDown className="h-3 w-3" />
        <span>{dislikes}</span>
      </button>

      {hint && <span className="text-xs text-neutral-400">{hint}</span>}
    </div>
  );
}

export default VoteButtons
