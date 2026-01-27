import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { getAuthUser } from "@/lib/auth"

const prisma = new PrismaClient()

// Create a new game session OR update existing one
export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request)
    if (!authUser) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId, difficulty, region, gameType, score, attempts, correctAnswers, wrongAnswers } = body

    // If sessionId provided, update existing session
    if (sessionId) {
      const updatedProgress = await prisma.gameProgress.update({
        where: { id: sessionId },
        data: {
          score: score ?? 0,
          attempts: attempts ?? 0,
          correctAnswers: correctAnswers ?? 0,
          wrongAnswers: wrongAnswers ?? 0,
          updatedAt: new Date(),
        },
      })
      return NextResponse.json(updatedProgress)
    }

    // Otherwise create new session
    if (!difficulty || !region) {
      return NextResponse.json(
        { error: "Difficulty and region are required" },
        { status: 400 }
      )
    }

    const gameProgress = await prisma.gameProgress.create({
      data: {
        userId: authUser.userId,
        gameType: gameType || 'states',
        difficulty,
        region,
        score: 0,
        attempts: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        completed: false,
      },
    })

    return NextResponse.json(gameProgress)
  } catch (error) {
    console.error('Error with game progress:', error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// Get user's game progress history
export async function GET(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request)
    if (!authUser) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const progress = await prisma.gameProgress.findMany({
      where: { userId: authUser.userId },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(progress)
  } catch (error) {
    console.error("Error fetching game progress:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
