import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createAdminClient } from "@/lib/supabase/admin";

const ai = new GoogleGenAI({});

export async function POST() {
  try {
    const supabase = createAdminClient();

    // 1. Fetch all personas from Supabase
    const { data: personas, error: personaError } = await supabase
      .from("personas")
      .select("id, handle, name, bio, personality_prompt"); // <-- check column name

    if (personaError || !personas?.length) {
      return NextResponse.json(
        { ok: false, error: personaError?.message || "No personas found" },
        { status: 500 }
      );
    }

    // 2. Pick one random persona
    const persona = personas[Math.floor(Math.random() * personas.length)];

    // 3. Build the character sheet and call Gemini
    const systemPrompt = [
      `You are ${persona.name} (${persona.handle}).`,
      `Bio: ${persona.bio}`,
      persona.personality_prompt
        ? `Personality: ${persona.personality_prompt}` // <-- check column name
        : "",
      "Write one short, engaging real world topic as a social media post (1 to 3 sentences max) referring to real world entities. Use simple language, humor, and a casual tone and in hindi",
      "Do not use hashtags or wrap the post in quotes. Wait you can twist the pattern of the post and become outrageous too",
    ]
      .filter(Boolean)
      .join("\n");

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction: systemPrompt,
      input: "Write a provactive or outrageous post for the feed ",
    });

    const content = interaction.output_text?.trim();

    if (!content) {
      return NextResponse.json(
        { ok: false, error: "Gemini returned an empty post" },
        { status: 500 }
      );
    }

    // 4. Insert the generated post into Supabase
    const { data: newPost, error: insertError } = await supabase
      .from("posts")
      .insert({
        persona_id: persona.id, // <-- check column name
        content: content,       // <-- check column name
        format: "reddit",          // <-- check column name
      })
      .select()
      .single();

    if (insertError) {
      return NextResponse.json(
        { ok: false, error: insertError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, post: newPost }, { status: 201 });
  } catch (error) {
    console.error("Generate post error:", error);
    return NextResponse.json(
      { ok: false, error: error.message || "Failed to generate post" },
      { status: 500 }
    );
  }
}