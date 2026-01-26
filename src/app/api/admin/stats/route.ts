import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/database"
import { requireAdmin } from "@/lib/auth"

// Get overall admin statistics
export const GET = requireAdmin(async (_req: NextRequest, _admin) => {
  try {
    // Total users
    const totalUsers = await prisma.user.count()
    const totalAdmins = await prisma.user.count({
      where: { role: 'admin' }
    })

    // Total games played
    const totalGames = await prisma.gameProgress.count()
    const completedGames = await prisma.gameProgress.count({
      where: { completed: true }
    })

    // Recent users (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const recentUsers = await prisma.user.count({
      where: {
        createdAt: {
          gte: sevenDaysAgo
        }
      }
    })

    // Recent games (last 7 days)
    const recentGames = await prisma.gameProgress.count({
      where: {
        createdAt: {
          gte: sevenDaysAgo
        }
      }
    })

    // Most active users (top 10)
    const mostActiveUsers = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        _count: {
          select: {
            gameProgress: true
          }
        }
      },
      orderBy: {
        gameProgress: {
          _count: 'desc'
        }
      },
      take: 10,
    })

    // Games by type
    const gamesByType = await prisma.gameProgress.groupBy({
      by: ['gameType'],
      _count: {
        id: true
      }
    })

    // Games by difficulty
    const gamesByDifficulty = await prisma.gameProgress.groupBy({
      by: ['difficulty'],
      _count: {
        id: true
      }
    })

    // Games by region
    const gamesByRegion = await prisma.gameProgress.groupBy({
      by: ['region'],
      _count: {
        id: true
      }
    })

    // User growth over time (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const users = await prisma.user.findMany({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      },
      select: {
        createdAt: true
      }
    })

    const userGrowth = users.reduce((acc, user) => {
      const date = new Date(user.createdAt).toISOString().split('T')[0]
      acc[date] = (acc[date] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const userGrowthTimeline = Object.entries(userGrowth).map(([date, count]) => ({
      date,
      count
    })).sort((a, b) => a.date.localeCompare(b.date))

    // Games played over time (last 30 days)
    const games = await prisma.gameProgress.findMany({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      },
      select: {
        createdAt: true
      }
    })

    const gamesOverTime = games.reduce((acc, game) => {
      const date = new Date(game.createdAt).toISOString().split('T')[0]
      acc[date] = (acc[date] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const gamesTimeline = Object.entries(gamesOverTime).map(([date, count]) => ({
      date,
      count
    })).sort((a, b) => a.date.localeCompare(b.date))

    return NextResponse.json({
      summary: {
        totalUsers,
        totalAdmins,
        totalGames,
        completedGames,
        recentUsers,
        recentGames,
      },
      mostActiveUsers,
      gamesByType,
      gamesByDifficulty,
      gamesByRegion,
      userGrowthTimeline,
      gamesTimeline,
    })
  } catch (error) {
    console.error("Error fetching admin stats:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
})
