import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ sessionId: string }>
}

// Update game progress
export async function PUT(request: NextRequest, { params }: RouteParams) {
  return requireAuth(async (_req: NextRequest, _user) => {
    try {
      const { sessionId } = await params
      const { score, attempts, correctAnswers } = await request.json()

      if (score === undefined || attempts === undefined || correctAnswers === undefined) {
        return NextResponse.json(
          { error: "Missing required fields: score, attempts, correctAnswers" },
          { status: 400 }
        )
      }

      const progress = await DatabaseService.updateGameProgress(sessionId, score, attempts, correctAnswers)

      if (!progress) {
        return NextResponse.json(
          { error: "Game progress not found or failed to update" },
          { status: 404 }
        )
      }

      return NextResponse.json(progress)
    } catch (error) {
      console.error("Error updating game progress:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}
