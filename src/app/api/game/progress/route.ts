import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

// Start a new game session
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
<<<<<<< HEAD
    const {
      email,
      difficulty,
      region,
      isCorrect,
      gameType,
      sessionId,
      stateId,
      stateName,
      correctAnswer,
      userAnswer,
      questionType
    } = await request.json()
=======
    const { gameId } = await request.json()
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de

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

<<<<<<< HEAD
    // Find or create game progress for this session
    let gameProgress = await prisma.gameProgress.findFirst({
      where: {
        userId: user.id,
        difficulty,
        region,
        gameType: gameType || 'states',
        completed: false, // Only look for active sessions
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    if (gameProgress) {
      // Update existing progress
      gameProgress = await prisma.gameProgress.update({
        where: { id: gameProgress.id },
        data: {
          attempts: gameProgress.attempts + 1,
          correctAnswers: isCorrect
            ? gameProgress.correctAnswers + 1
            : gameProgress.correctAnswers,
          wrongAnswers: !isCorrect
            ? gameProgress.wrongAnswers + 1
            : gameProgress.wrongAnswers,
          score: isCorrect
            ? gameProgress.score + 10
            : gameProgress.score,
          updatedAt: new Date(),
        },
      })
    } else {
      // Create new progress for this game session
      gameProgress = await prisma.gameProgress.create({
        data: {
          userId: user.id,
          gameType: gameType || 'states',
          difficulty,
          region,
          attempts: 1,
          correctAnswers: isCorrect ? 1 : 0,
          wrongAnswers: !isCorrect ? 1 : 0,
          score: isCorrect ? 10 : 0,
        },
      })
    }

    // Create a detailed answer record if we have the necessary information
    if (stateId && stateName && correctAnswer && userAnswer) {
      await prisma.gameAnswer.create({
        data: {
          gameProgressId: gameProgress.id,
          userId: user.id,
          questionType: questionType || gameType || 'state',
          stateId,
          stateName,
          correctAnswer,
          userAnswer,
          isCorrect,
        },
      })
    }

    return NextResponse.json(gameProgress)
  } catch (error) {
    console.error('Error saving game progress:', error)
=======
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
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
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