import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import FeedSkeleton from "@/components/FeedSkeleton";
import PostCard from "@/components/PostCard";
import PersonaSidebar from "@/components/PersonaSidebar";
import { Skeleton } from "@/components/ui/skeleton";
import GeneratePostButton from "@/components/GeneratePostButton";

async function FeedCheck() {
  const supabase = await createClient();
  const {
  data: { user },
} = await supabase.auth.getUser();

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*, personas(name, handle, avatar_url), post_votes(user_id, vote_type)")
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
        <PostCard key={post.id} post={post} currentUserId={user?.id ?? null} />
      ))}
    </div>
  );
}

async function SidebarPersonas() {
  const supabase = await createClient();

  const { data: personas, error } = await supabase
    .from("personas")
    .select("id, name, handle, avatar_url")
    .order("name", { ascending: true });

  if (error) {
    return (
      <p className="text-xs text-red-400">
        Could not load personas.
      </p>
    );
  }

  return <PersonaSidebar personas={personas || []} />;
}

export default function HomePage() {
  return (
   <AppShell rightSidebar={
        <Suspense fallback={<Skeleton className="h-64 w-full rounded-xl" />}>
          <SidebarPersonas />
        </Suspense>
      }>
        <GeneratePostButton />
      <h1 className="mb-4 text-xl font-bold">Live Feed</h1>
      <Suspense fallback={<FeedSkeleton />}>
        <FeedCheck />
      </Suspense>
    </AppShell>
  );
}
