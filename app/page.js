import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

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
    <pre className="overflow-auto rounded bg-zinc-900 p-4 text-sm text-green-400">
      {JSON.stringify(posts, null, 2)}
    </pre>
  );
}

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="mb-4 text-xl font-bold">InfinityFlow — Live DB Check</h1>
      <Suspense fallback={<p className="text-zinc-400">Loading posts...</p>}>
        <FeedCheck />
      </Suspense>
    </main>
  );
}