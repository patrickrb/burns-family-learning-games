import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { email, difficulty, region, gameType, durationSeconds } = await request.json()

    if (!email || !difficulty || !region) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Find the user
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    // Find the most recent incomplete game session for this user/difficulty/region/gameType
    const gameProgress = await prisma.gameProgress.findFirst({
      where: {
        userId: user.id,
        difficulty,
        region,
        gameType: gameType || 'states',
        completed: false,
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    if (!gameProgress) {
      return NextResponse.json(
        { error: "No active game session found" },
        { status: 404 }
      )
    }

    // Mark the game as completed
    const updatedGameProgress = await prisma.gameProgress.update({
      where: { id: gameProgress.id },
      data: {
        completed: true,
        completedAt: new Date(),
        durationSeconds: durationSeconds || null,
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
