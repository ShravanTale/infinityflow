"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthButton() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    // 1. Check if the user already has a valid login cookie
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
      setLoading(false);
    });

    // 2. Stay in sync whenever the user logs in or logs out
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.refresh();
  };

  if (loading) {
    return (
      <div className="h-9 w-28 animate-pulse rounded-full bg-neutral-800" />
    );
  }

  if (user) {
    const name = user.user_metadata?.full_name || user.email;
    const avatar = user.user_metadata?.avatar_url;

    return (
      <div className="flex items-center gap-3">
        {avatar && (
          <img
            src={avatar}
            alt={name}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover"
          />
        )}
        <span className="hidden text-sm font-medium sm:inline">{name}</span>
        <button
          onClick={handleSignOut}
          className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-medium hover:bg-neutral-800 cursor-pointer"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleGoogleLogin}
      className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 cursor-pointer"
    >
      Continue with Google
    </button>
  );
}