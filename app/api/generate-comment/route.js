import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createAdminClient } from "@/lib/supabase/admin";

const ai = new GoogleGenAI({});

export async function POST(request) {
  try {
    const { postId } = await request.json();
    const supabase = createAdminClient();

    // 1. Get the post
    const { data: post } = await supabase
      .from("posts")
      .select("content")
      .eq("id", postId)
      .single();

    // 2. Pick a random persona
    const { data: personas } = await supabase
      .from("personas")
      .select("id, name, handle, bio");

    const persona = personas[Math.floor(Math.random() * personas.length)];

    // 3. Ask Gemini to reply
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction: `You are ${persona.name} (${persona.handle}). ${persona.bio}`,
      input: `Write a short reply to this post: "${post.content}"`,
    });

    // 4. Save to comments
    const { data: newComment, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        persona_id: persona.id,
        author_type: "ai",
        author_name: persona.name,
        author_handle: persona.handle,
        content: interaction.output_text.trim(),
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ ok: true, comment: newComment }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}