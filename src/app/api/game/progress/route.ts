import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

// Save game progress
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const {
      difficulty,
      region,
      gameType,
    } = await request.json()

    if (!difficulty || !region) {
      return NextResponse.json(
        { error: "Difficulty and region are required" },
        { status: 400 }
      )
    }

    // Create game progress for this session
    const gameProgress = await DatabaseService.createGameProgress(
      user.userId,
      gameType || 'states',
      difficulty,
      region
    )

    if (!gameProgress) {
      return NextResponse.json(
        { error: "Failed to create game progress" },
        { status: 500 }
      )
    }

    return NextResponse.json(gameProgress)
  } catch (error) {
    console.error('Error saving game progress:', error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
})

// Get user's game progress
export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    const progress = await DatabaseService.getUserGameProgress(user.userId)
    return NextResponse.json(progress)
  } catch (error) {
    console.error("Error fetching game progress:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
})
