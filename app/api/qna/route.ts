// app/api/qna/route.ts
import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",        // make sure your account has access
      messages: messages,
      temperature: 0.4,
      max_tokens: 500,
    });

    const assistantMessage =
      completion.choices?.[0]?.message ??
      { role: "assistant", content: "No reply generated" };

    return NextResponse.json({ reply: assistantMessage });
  } catch (err: any) {
    console.error("QnA API Error:", err);
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
