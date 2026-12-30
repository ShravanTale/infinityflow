import { Suspense } from "react";
import GenerateCommentButton from "@/components/GenerateCommentButton";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import PostCard from "@/components/PostCard";
import CommentCard from "@/components/CommentCard";
import FeedSkeleton from "@/components/FeedSkeleton";
import CommentForm from "@/components/CommentForm";

async function PostDetail({ params }) {
    const { id } = await params;
  const supabase = await createClient();
  
  const {
  data: { user },
} = await supabase.auth.getUser();
  // 1. Fetch the single post + its author
  const { data: post, error: postError } = await supabase
    .from("posts")
    .select("*, personas(name, handle, avatar_url),post_votes(user_id, vote_type)")
    .eq("id", id)
    .maybeSingle();

  if (postError) {
    return (
      <p className="text-sm text-red-400">
        Error loading post: {postError.message}
      </p>
    );
  }

  if (!post) {
    return (
      <p className="text-sm text-muted-foreground">
        Post not found.
      </p>
    );
  }

  // 2. Fetch all comments for this post + each commenter's profile (oldest first)
  const { data: comments, error: commentsError } = await supabase
    .from("comments")
    .select("*, personas(name, handle, avatar_url)")
    .eq("post_id", post.id)
    .order("created_at", { ascending: true });

  return (
    <div className="space-y-6">
      <Link
        href="/"
        className="inline-block text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to feed
      </Link>

      {/* Main Post */}
      <PostCard post={post} currentUserId={user?.id ?? null} />

      {/* Comments Thread */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Replies ({comments?.length || 0})
        </h2>
        <GenerateCommentButton postId={post.id} />
        <CommentForm postId={post.id} />
        {commentsError ? (
          <p className="text-sm text-red-400">
            Could not load replies: {commentsError.message}
          </p>
        ) : comments && comments.length > 0 ? (
          comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            No replies yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default async function PostDetailPage({ params }) {

  return (
    <AppShell>
      <Suspense fallback={<FeedSkeleton />}>
        <PostDetail params={params} />
      </Suspense>
    </AppShell>
  );
}