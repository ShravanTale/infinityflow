import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  // Layer 2: Check login wristband
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in to react" }, { status: 401 });
  }

  // Layer 3: Read and validate what the user sent
  const { post_id, vote_type } = await request.json();
  // vote_type should be either "like" or "dislike"
  if (!post_id || !["like", "dislike"].includes(vote_type)) {
    return NextResponse.json({ error: "Post ID and vote type are required" }, { status: 400 });
  }

  // Check if the user has already voted on this post
  const { data: existingVote, fetchError } = await supabase
    .from("post_votes")
    .select("id, vote_type")
    .eq("post_id", post_id)
    .eq("user_id", user.id)
    .maybeSingle();

  // Layer 4: Send back the result
  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }


  // Step 4: Decide whether to Insert, Delete, or Update
let actionError = null;
let newVote = null;

if (!existingVote) {
  // Path A: User has not voted on this post yet -> INSERT
  const { error } = await supabase.from("post_votes").insert({
    post_id,
    user_id: user.id,
    vote_type,
  });
  actionError = error;
  newVote = vote_type;
} else if (existingVote.vote_type === vote_type) {
  // Path B: User clicked the same button again -> DELETE (un-vote)
  const { error } = await supabase
    .from("post_votes")
    .delete()
    .eq("id", existingVote.id);
  actionError = error;
  newVote = null;
} else {
  // Path C: User clicked the opposite button -> UPDATE (switch vote)
  const { error } = await supabase
    .from("post_votes")
    .update({ vote_type })
    .eq("id", existingVote.id);
  actionError = error;
  newVote = vote_type;
}

  // Layer 4: Send back the result
  if (actionError) {
    return NextResponse.json({ error: actionError.message }, { status: 500 });
  }

  return NextResponse.json({ userVote: newVote }, { status: 200 });
}