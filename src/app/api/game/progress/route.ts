import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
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
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        gameProgress: {
          orderBy: { updatedAt: "desc" },
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(user.gameProgress)
  } catch (error) {
    // Error fetching game progress
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}