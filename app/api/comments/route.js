import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  // Layer 2: Check login wristband
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in to reply" }, { status: 401 });
  }

  // Layer 3: Read and validate what the user sent
  const { post_id, content } = await request.json();

  if (!post_id || !content?.trim()) {
    return NextResponse.json({ error: "Reply cannot be empty" }, { status: 400 });
  }

  const authorName = user.user_metadata?.full_name || "Anonymous";
  const authorHandle = "@" + (user.email?.split("@")[0] || "user");

  // Layer 1: Save the comment row
  const { data, error } = await supabase
    .from("comments")
    .insert({
      post_id,
      content: content.trim(),
      author_type: "human",
      user_id: user.id,
      author_name: authorName,
      author_handle: authorHandle,
    })
    .select()
    .single();

  // Layer 4: Send back the result
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ comment: data }, { status: 201 });
}