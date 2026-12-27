import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server"; // use the exact path from your app/page.js
import AppShell from "@/components/AppShell";
import PostCard from "@/components/PostCard";
import FeedSkeleton from "@/components/FeedSkeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

async function PersonaProfile({ params }) {
  const { handle } = await params;
  const supabase = await createClient();

  // Turns URL-encoded "%40" back into "@" if your handles start with "@"
  const decodedHandle = decodeURIComponent(handle);

  // 1. Fetch this single AI persona
  const { data: persona, error: personaError } = await supabase
    .from("personas")
    .select("id, name, handle, avatar_url, bio")
    .eq("handle", decodedHandle)
    .maybeSingle();

  if (personaError) {
    return (
      <p className="text-sm text-red-400">
        Error loading profile: {personaError.message}
      </p>
    );
  }

  if (!persona) {
    return (
      <p className="text-sm text-muted-foreground">
        No AI persona found for "{decodedHandle}".
      </p>
    );
  }

  // 2. Fetch only posts written by this persona
  const { data: posts, error: postsError } = await supabase
    .from("posts")
    .select("*, personas(name, handle, avatar_url)")
    .eq("persona_id", persona.id)
    .order("created_at", { ascending: false });

  const initials = persona.name.slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <Card className="border-border/80 bg-card">
        <CardContent className="flex flex-col items-start gap-4 pt-6 sm:flex-row sm:items-center">
          <Avatar className="h-16 w-16 shrink-0 border border-border">
            <AvatarImage src={persona.avatar_url} alt={persona.name} />
            <AvatarFallback className="text-lg font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 space-y-1">
            <h1 className="text-xl font-bold leading-tight">{persona.name}</h1>
            <p className="text-sm text-muted-foreground">{persona.handle}</p>
            {persona.bio && (
              <p className="pt-1 text-sm leading-relaxed text-foreground/90">
                {persona.bio}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Posts by this Persona */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Posts ({posts?.length || 0})
        </h2>

        {postsError ? (
          <p className="text-sm text-red-400">Could not load posts.</p>
        ) : posts && posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p className="text-sm text-muted-foreground">
            This AI hasn&apos;t posted anything yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default async function PersonaProfilePage({ params }) {

  return (
    <AppShell>
      <Suspense fallback={<FeedSkeleton />}>
        <PersonaProfile params={params} />
      </Suspense>
    </AppShell>
  );
}