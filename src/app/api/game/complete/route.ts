import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { getAuthUser } from "@/lib/auth"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request)
    if (!authUser) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { sessionId, score, attempts, correctAnswers, wrongAnswers, durationSeconds } = await request.json()

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required" },
        { status: 400 }
      )
    }

    // Update the game session with final stats and mark complete
    const updatedGameProgress = await prisma.gameProgress.update({
      where: { id: sessionId },
      data: {
        score: score ?? 0,
        attempts: attempts ?? 0,
        correctAnswers: correctAnswers ?? 0,
        wrongAnswers: wrongAnswers ?? 0,
        durationSeconds: durationSeconds ?? null,
        completed: true,
        completedAt: new Date(),
      },
    })

    return NextResponse.json(updatedGameProgress)
  } catch (error) {
    console.error('Error completing game:', error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
