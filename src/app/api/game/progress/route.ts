import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

// Start a new game session
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { gameId } = await request.json()

    if (!gameId) {
      return NextResponse.json(
        { error: "Game ID is required" },
        { status: 400 }
      )
    }

    // Verify the game exists
    const game = await DatabaseService.findGameById(gameId)
    if (!game) {
      return NextResponse.json(
        { error: "Game not found" },
        { status: 404 }
      )
    }

    // Create new game session
    const session = await DatabaseService.createGameSession({
      userId: user.userId,
      gameId,
      startTime: new Date(),
    })

    if (!session) {
      return NextResponse.json(
        { error: "Failed to create game session" },
        { status: 500 }
      )
    }

    return NextResponse.json(session)
  } catch (error) {
    console.error("Error starting game session:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
})

// Get user's game statistics
export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    const stats = await DatabaseService.getUserGameStats(user.userId)
    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error fetching game stats:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
})