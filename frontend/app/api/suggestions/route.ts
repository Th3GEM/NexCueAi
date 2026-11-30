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

Analyze conversation transcripts and return JSON only.

Format:

{
  "suggestion": "...",
  "insights": "...",
  "actionItems": "..."
}

suggestion:
Provide the best guidance for responding.

insights:
Explain what the other participant is trying to learn or achieve.

actionItems:
Provide practical next steps for the user.
`,
          },
          {
            role: "user",
            content:
              body.transcript,
          },
        ],

        response_format: {
          type: "json_object",
        },
      });

    const content =
      completion.choices[0].message.content || "{}";

    const result =
      JSON.parse(content);

    return NextResponse.json({
      suggestion:
        result.suggestion ||
        "No suggestion generated.",

      insights:
        result.insights ||
        "No insights generated.",

      actionItems:
        result.actionItems ||
        "No action items generated.",
    });
  } catch (error: any) {
    console.error(
      "OPENAI ERROR:",
      error
    );

    return NextResponse.json({
      suggestion:
        error?.message ||
        "Unable to generate suggestion.",

      insights:
        "AI service unavailable.",

      actionItems:
        "Try again later.",
    });
  }
}