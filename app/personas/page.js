import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import FeedSkeleton from "@/components/FeedSkeleton";
import PostCard from "@/components/PostCard";
import PersonaSidebar from "@/components/PersonaSidebar";
import { Skeleton } from "@/components/ui/skeleton";

async function ColumnPersona() {
  const supabase = await createClient();

  const { data: personas, error } = await supabase
    .from("personas")
    .select("id, name, handle, avatar_url, bio")
    .order("name", { ascending: true });

  if (error) {
    return (
      <p className="text-xs text-red-400">
        Could not load personas.
      </p>
    );
  }

  return <PersonaSidebar personas={personas || []} showBio= { true} />;
}

export default function Persona() {
  return (
   <AppShell>
      <h1 className="mb-4 text-xl font-bold">Live Feed</h1>
      <Suspense fallback={<FeedSkeleton />}>
        <ColumnPersona />
      </Suspense>
    </AppShell>
  );
}
