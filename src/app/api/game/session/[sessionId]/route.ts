import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ sessionId: string }>
}

// Update game session with progress
export async function PUT(request: NextRequest, { params }: RouteParams) {
  return requireAuth(async (req: NextRequest, user) => {
    try {
      const { sessionId } = await params
      const { totalQuestions, correctAnswers, timeSpent, score, completed } = await request.json()

      if (totalQuestions === undefined || correctAnswers === undefined || timeSpent === undefined || score === undefined) {
        return NextResponse.json(
          { error: "Missing required fields" },
          { status: 400 }
        )
      }

      const endTime = completed ? new Date() : undefined

      const session = await DatabaseService.updateGameSession(sessionId, {
        endTime,
        totalQuestions,
        correctAnswers,
        timeSpent,
        score,
        completed: Boolean(completed),
      })

      if (!session) {
        return NextResponse.json(
          { error: "Session not found or failed to update" },
          { status: 404 }
        )
      }

      // If the session is completed, update user game stats
      if (completed) {
        await DatabaseService.updateUserGameStats(user.userId, session.gameId, session)
      }

      return NextResponse.json(session)
    } catch (error) {
      console.error("Error updating game session:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}