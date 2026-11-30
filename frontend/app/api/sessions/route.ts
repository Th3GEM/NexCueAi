import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const session =
      await prisma.interviewSession.create({
        data: {
          transcript: body.transcript,
          summary: body.summary,
          suggestion: body.suggestion,
          insights: body.insights,
          actionItems: body.actionItems,
        },
      });

    return NextResponse.json(session);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to save session",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    const sessions =
      await prisma.interviewSession.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      sessions
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to load sessions",
      },
      {
        status: 500,
      }
    );
  }
}
