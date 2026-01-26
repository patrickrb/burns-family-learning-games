import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ sessionId: string }>
}

<<<<<<< HEAD
// Update game progress
export async function PUT(request: NextRequest, { params }: RouteParams) {
  return requireAuth(async (_req: NextRequest, _user) => {
    try {
      const { sessionId } = await params
      const { score, attempts, correctAnswers } = await request.json()

      if (score === undefined || attempts === undefined || correctAnswers === undefined) {
        return NextResponse.json(
          { error: "Missing required fields: score, attempts, correctAnswers" },
=======
// Update game session with progress
export async function PUT(request: NextRequest, { params }: RouteParams) {
  return requireAuth(async (req: NextRequest, user) => {
    try {
      const { sessionId } = await params
      const { totalQuestions, correctAnswers, timeSpent, score, completed } = await request.json()

      if (totalQuestions === undefined || correctAnswers === undefined || timeSpent === undefined || score === undefined) {
        return NextResponse.json(
          { error: "Missing required fields" },
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
          { status: 400 }
        )
      }

<<<<<<< HEAD
      const progress = await DatabaseService.updateGameProgress(sessionId, score, attempts, correctAnswers)

      if (!progress) {
        return NextResponse.json(
          { error: "Game progress not found or failed to update" },
=======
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
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
          { status: 404 }
        )
      }

<<<<<<< HEAD
      return NextResponse.json(progress)
    } catch (error) {
      console.error("Error updating game progress:", error)
=======
      // If the session is completed, update user game stats
      if (completed) {
        await DatabaseService.updateUserGameStats(user.userId, session.gameId, session)
      }

      return NextResponse.json(session)
    } catch (error) {
      console.error("Error updating game session:", error)
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}