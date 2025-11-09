import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/database"
import { requireAdmin } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ userId: string }>
}

// Get detailed user statistics (admin only)
export async function GET(request: NextRequest, { params }: RouteParams) {
  return requireAdmin(async (_req: NextRequest, _admin) => {
    try {
      const { userId } = await params

      // Get user basic info
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
      })

      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      // Get all game progress for this user
      const gameProgress = await prisma.gameProgress.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      })

      // Calculate statistics
      const totalGames = gameProgress.length
      const completedGames = gameProgress.filter(g => g.completed).length
      const totalScore = gameProgress.reduce((sum, g) => sum + g.score, 0)
      const totalCorrectAnswers = gameProgress.reduce((sum, g) => sum + g.correctAnswers, 0)
      const totalWrongAnswers = gameProgress.reduce((sum, g) => sum + g.wrongAnswers, 0)
      const totalHintsUsed = gameProgress.reduce((sum, g) => sum + g.hintsUsed, 0)
      const totalDuration = gameProgress.reduce((sum, g) => sum + (g.durationSeconds || 0), 0)

      // Average scores by game type
      interface GameTypeStats {
        count: number
        totalScore: number
        totalCorrect: number
        totalWrong: number
        totalHints: number
        totalDuration: number
      }

      const gameTypeStats = gameProgress.reduce((acc, game) => {
        if (!acc[game.gameType]) {
          acc[game.gameType] = {
            count: 0,
            totalScore: 0,
            totalCorrect: 0,
            totalWrong: 0,
            totalHints: 0,
            totalDuration: 0,
          }
        }
        acc[game.gameType].count++
        acc[game.gameType].totalScore += game.score
        acc[game.gameType].totalCorrect += game.correctAnswers
        acc[game.gameType].totalWrong += game.wrongAnswers
        acc[game.gameType].totalHints += game.hintsUsed
        acc[game.gameType].totalDuration += game.durationSeconds || 0
        return acc
      }, {} as Record<string, GameTypeStats>)

      // Calculate averages
      const gameTypeAverages = Object.entries(gameTypeStats).map(([gameType, stats]) => ({
        gameType,
        count: stats.count,
        avgScore: stats.totalScore / stats.count,
        avgCorrect: stats.totalCorrect / stats.count,
        avgWrong: stats.totalWrong / stats.count,
        avgHints: stats.totalHints / stats.count,
        avgDuration: stats.totalDuration / stats.count,
      }))

      // Average scores by region
      interface RegionStats {
        count: number
        totalScore: number
        totalCorrect: number
      }

      const regionStats = gameProgress.reduce((acc, game) => {
        if (!acc[game.region]) {
          acc[game.region] = {
            count: 0,
            totalScore: 0,
            totalCorrect: 0,
          }
        }
        acc[game.region].count++
        acc[game.region].totalScore += game.score
        acc[game.region].totalCorrect += game.correctAnswers
        return acc
      }, {} as Record<string, RegionStats>)

      const regionAverages = Object.entries(regionStats).map(([region, stats]) => ({
        region,
        count: stats.count,
        avgScore: stats.totalScore / stats.count,
        avgCorrect: stats.totalCorrect / stats.count,
      }))

      // Average scores by difficulty
      interface DifficultyStats {
        count: number
        totalScore: number
        totalCorrect: number
      }

      const difficultyStats = gameProgress.reduce((acc, game) => {
        if (!acc[game.difficulty]) {
          acc[game.difficulty] = {
            count: 0,
            totalScore: 0,
            totalCorrect: 0,
          }
        }
        acc[game.difficulty].count++
        acc[game.difficulty].totalScore += game.score
        acc[game.difficulty].totalCorrect += game.correctAnswers
        return acc
      }, {} as Record<string, DifficultyStats>)

      const difficultyAverages = Object.entries(difficultyStats).map(([difficulty, stats]) => ({
        difficulty,
        count: stats.count,
        avgScore: stats.totalScore / stats.count,
        avgCorrect: stats.totalCorrect / stats.count,
      }))

      // Most played game types
      const mostPlayedGames = gameTypeAverages.sort((a, b) => b.count - a.count)

      // Recent games (last 10)
      const recentGames = gameProgress.slice(0, 10)

      // Performance over time (group by date)
      interface PerformanceDay {
        date: string
        count: number
        totalScore: number
        totalCorrect: number
      }

      const performanceByDate = gameProgress.reduce((acc, game) => {
        const date = new Date(game.createdAt).toISOString().split('T')[0]
        if (!acc[date]) {
          acc[date] = {
            date,
            count: 0,
            totalScore: 0,
            totalCorrect: 0,
          }
        }
        acc[date].count++
        acc[date].totalScore += game.score
        acc[date].totalCorrect += game.correctAnswers
        return acc
      }, {} as Record<string, PerformanceDay>)

      const performanceTimeline = Object.values(performanceByDate)
        .map((day) => ({
          ...day,
          avgScore: day.totalScore / day.count,
        }))
        .sort((a, b) => a.date.localeCompare(b.date))

      // Get all individual answers for detailed analysis
      const allAnswers = await prisma.gameAnswer.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      })

      // Calculate problem areas - which states/capitals user struggles with
      interface StateStats {
        stateId: string
        stateName: string
        totalAttempts: number
        wrongAttempts: number
        correctAttempts: number
        accuracyRate: number
      }

      const stateAnswerStats = allAnswers.reduce((acc, answer) => {
        const key = answer.stateId
        if (!acc[key]) {
          acc[key] = {
            stateId: answer.stateId,
            stateName: answer.stateName,
            totalAttempts: 0,
            wrongAttempts: 0,
            correctAttempts: 0,
            accuracyRate: 0,
          }
        }
        acc[key].totalAttempts++
        if (answer.isCorrect) {
          acc[key].correctAttempts++
        } else {
          acc[key].wrongAttempts++
        }
        acc[key].accuracyRate = (acc[key].correctAttempts / acc[key].totalAttempts) * 100
        return acc
      }, {} as Record<string, StateStats>)

      // Get states/capitals that need work (sorted by most wrong attempts)
      const problemStates = Object.values(stateAnswerStats)
        .filter(stat => stat.wrongAttempts > 0) // Only include states with at least one wrong attempt
        .sort((a, b) => b.wrongAttempts - a.wrongAttempts)
        .slice(0, 10) // Top 10 problem areas

      // Get strongest states (sorted by accuracy rate, minimum 3 attempts to qualify)
      const strongestStates = Object.values(stateAnswerStats)
        .filter(stat => stat.totalAttempts >= 3 && stat.accuracyRate === 100)
        .sort((a, b) => b.totalAttempts - a.totalAttempts)
        .slice(0, 10) // Top 10 strongest areas

      // Overall state accuracy (all states with attempts)
      const allStateStats = Object.values(stateAnswerStats)
        .sort((a, b) => a.stateName.localeCompare(b.stateName))

      return NextResponse.json({
        user,
        summary: {
          totalGames,
          completedGames,
          averageScore: totalGames > 0 ? totalScore / totalGames : 0,
          totalCorrectAnswers,
          totalWrongAnswers,
          totalHintsUsed,
          totalDuration,
          accuracyRate: totalCorrectAnswers + totalWrongAnswers > 0
            ? (totalCorrectAnswers / (totalCorrectAnswers + totalWrongAnswers)) * 100
            : 0,
          totalIndividualAnswers: allAnswers.length,
        },
        gameTypeAverages,
        regionAverages,
        difficultyAverages,
        mostPlayedGames,
        recentGames,
        performanceTimeline,
        problemStates, // States/capitals the user needs to work on
        strongestStates, // States/capitals the user knows well
        allStateStats, // Complete breakdown by state
      })
    } catch (error) {
      console.error("Error fetching user stats:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}
