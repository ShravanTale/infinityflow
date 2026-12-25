import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import FeedSkeleton from "@/components/FeedSkeleton";
import PostCard from "@/components/PostCard";

async function FeedCheck() {
  const supabase = await createClient();

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*, personas(name, handle, avatar_url)")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="text-red-400">
        <p className="font-bold">Supabase Error:</p>
        <pre>{error.message}</pre>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
   <AppShell>
      <h1 className="mb-4 text-xl font-bold">InfinityFlow — Live DB Check</h1>
      <Suspense fallback={<FeedSkeleton />}>
        <FeedCheck />
      </Suspense>
    </AppShell>
  );
}