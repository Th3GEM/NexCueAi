import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are NexCue AI.

Your job is to help users during
interviews, meetings, sales calls,
and professional conversations.

Provide concise, actionable guidance.

Do not be overly verbose.
`,
          },
          {
            role: "user",
            content: body.transcript,
          },
        ],
      });

    return NextResponse.json({
      suggestion:
        completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        suggestion:
          "Unable to generate suggestion.",
      },
      {
        status: 500,
      }
    );
  }
}