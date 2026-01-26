<<<<<<< HEAD
import { PrismaClient, GameProgress } from '@prisma/client'
import bcrypt from 'bcryptjs'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export interface User {
  id: string
  name?: string | null
  username?: string | null
  email?: string | null
  password?: string | null
  role: string
  createdAt?: Date
  updatedAt?: Date
}

=======
import { createClient } from '@libsql/client'
import bcrypt from 'bcryptjs'

export interface User {
  id: string
  username: string
  firstName: string
  createdAt: Date
  updatedAt: Date
}

export interface Game {
  id: string
  name: string
  category: string
  subcategory?: string
  gameType: string
  description?: string
  isActive: boolean
  createdAt: Date
}

export interface GameSession {
  id: string
  userId: string
  gameId: string
  startTime: Date
  endTime?: Date
  totalQuestions: number
  correctAnswers: number
  accuracy: number
  timeSpent: number
  score: number
  completed: boolean
  createdAt: Date
}

export interface UserGameStats {
  id: string
  userId: string
  gameId: string
  totalPlays: number
  wins: number
  bestTime?: number
  bestAccuracy: number
  averageAccuracy: number
  averageTime?: number
  totalScore: number
  lastPlayedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Database client setup
const isDevelopment = process.env.NODE_ENV === 'development'
const useTurso = !isDevelopment || process.env.USE_TURSO === 'true'

let client: ReturnType<typeof createClient>

if (useTurso && process.env.burns_game_TURSO_DATABASE_URL && process.env.burns_game_TURSO_AUTH_TOKEN) {
  // Use Turso for production or when explicitly enabled
  client = createClient({
    url: process.env.burns_game_TURSO_DATABASE_URL,
    authToken: process.env.burns_game_TURSO_AUTH_TOKEN,
  })
} else {
  // Use local SQLite for development
  client = createClient({
    url: 'file:./prisma/dev.db'
  })
}

export const db = client
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de

// Database operations
export class DatabaseService {
  // User Management
<<<<<<< HEAD
  static async createUser(
    identifier: string, // Can be email or username
    password: string,
    name: string,
    role: string = 'user',
    isEmail: boolean = true
  ): Promise<User | null> {
    try {
      const hashedPassword = await bcrypt.hash(password, 10)

      const userData: {
        name: string
        password: string
        role: string
        email?: string
        username?: string
      } = {
        name,
        password: hashedPassword,
        role,
      }

      // Set either email or username based on the identifier type
      if (isEmail) {
        userData.email = identifier
      } else {
        userData.username = identifier
      }

      const user = await prisma.user.create({
        data: userData,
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

      return {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      }
    } catch (error) {
      console.error('Error creating user:', error)
      return null
    }
  }

  static async createUserWithUsernameAndEmail(
    username: string,
    email: string | null,
    password: string,
    name: string,
    role: string = 'user'
  ): Promise<User | null> {
    try {
      const hashedPassword = await bcrypt.hash(password, 10)

      const userData: {
        name: string
        username: string
        password: string
        role: string
        email?: string
      } = {
        name,
        username,
        password: hashedPassword,
        role,
      }

      // Add email only if provided
      if (email) {
        userData.email = email
      }

      const user = await prisma.user.create({
        data: userData,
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

      return {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
=======
  static async createUser(username: string, password: string, firstName: string): Promise<User | null> {
    try {
      const id = generateCuid()
      const hashedPassword = await bcrypt.hash(password, 10)
      const now = new Date().toISOString()

      await db.execute({
        sql: 'INSERT INTO User (id, username, password, firstName, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
        args: [id, username, hashedPassword, firstName, now, now]
      })

      return {
        id,
        username,
        firstName,
        createdAt: new Date(now),
        updatedAt: new Date(now),
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
      }
    } catch (error) {
      console.error('Error creating user:', error)
      return null
    }
  }

<<<<<<< HEAD
  static async findUserByEmail(email: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { email },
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

      return user
    } catch (error) {
      console.error('Error finding user by email:', error)
      return null
    }
  }

  static async findUserByUsername(username: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { username },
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

      return user
=======
  static async findUserByUsername(username: string): Promise<User | null> {
    try {
      const result = await db.execute({
        sql: 'SELECT id, username, firstName, createdAt, updatedAt FROM User WHERE username = ?',
        args: [username]
      })

      if (result.rows.length === 0) return null

      const row = result.rows[0]
      return {
        id: row.id as string,
        username: row.username as string,
        firstName: row.firstName as string,
        createdAt: new Date(row.createdAt as string),
        updatedAt: new Date(row.updatedAt as string),
      }
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    } catch (error) {
      console.error('Error finding user by username:', error)
      return null
    }
  }

<<<<<<< HEAD
  static async findUserByIdentifier(identifier: string): Promise<User | null> {
    try {
      // Try to find by email first, then username
      let user = await this.findUserByEmail(identifier)
      if (!user) {
        user = await this.findUserByUsername(identifier)
      }
      return user
    } catch (error) {
      console.error('Error finding user by identifier:', error)
      return null
    }
  }

  static async validateUserPassword(identifier: string, password: string): Promise<User | null> {
    try {
      // Find user by email or username
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            { email: identifier },
            { username: identifier }
          ]
        }
      })

      if (!user || !user.password) return null

      const isValid = await bcrypt.compare(password, user.password)
      if (!isValid) return null

      return {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
=======
  static async validateUserPassword(username: string, password: string): Promise<User | null> {
    try {
      const result = await db.execute({
        sql: 'SELECT * FROM User WHERE username = ?',
        args: [username]
      })

      if (result.rows.length === 0) return null

      const row = result.rows[0]
      const isValid = await bcrypt.compare(password, row.password as string)

      if (!isValid) return null

      return {
        id: row.id as string,
        username: row.username as string,
        firstName: row.firstName as string,
        createdAt: new Date(row.createdAt as string),
        updatedAt: new Date(row.updatedAt as string),
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
      }
    } catch (error) {
      console.error('Error validating user password:', error)
      return null
    }
  }

<<<<<<< HEAD
  static async findUserById(id: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id },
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

      return user
    } catch (error) {
      console.error('Error finding user by ID:', error)
      return null
    }
  }

  // Game Progress Management (using existing GameProgress from Prisma schema)
  static async createGameProgress(userId: string, gameType: string, difficulty: string, region: string): Promise<GameProgress | null> {
    try {
      return await prisma.gameProgress.create({
        data: {
          userId,
          gameType,
          difficulty,
          region,
        },
      })
    } catch (error) {
      console.error('Error creating game progress:', error)
      return null
    }
  }

  static async updateGameProgress(id: string, score: number, attempts: number, correctAnswers: number): Promise<GameProgress | null> {
    try {
      return await prisma.gameProgress.update({
        where: { id },
        data: {
          score,
          attempts,
          correctAnswers,
          updatedAt: new Date(),
        },
      })
    } catch (error) {
      console.error('Error updating game progress:', error)
      return null
    }
  }

  static async getUserGameProgress(userId: string): Promise<GameProgress[]> {
    try {
      return await prisma.gameProgress.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      })
    } catch (error) {
      console.error('Error getting user game progress:', error)
      return []
    }
  }
=======
  // Game Management
  static async getGames(): Promise<Game[]> {
    try {
      const result = await db.execute({
        sql: 'SELECT * FROM Game WHERE isActive = true ORDER BY category, subcategory, gameType'
      })

      return result.rows.map(row => ({
        id: row.id as string,
        name: row.name as string,
        category: row.category as string,
        subcategory: row.subcategory as string | undefined,
        gameType: row.gameType as string,
        description: row.description as string | undefined,
        isActive: Boolean(row.isActive),
        createdAt: new Date(row.createdAt as string),
      }))
    } catch (error) {
      console.error('Error getting games:', error)
      return []
    }
  }

  static async findGameById(gameId: string): Promise<Game | null> {
    try {
      const result = await db.execute({
        sql: 'SELECT * FROM Game WHERE id = ?',
        args: [gameId]
      })

      if (result.rows.length === 0) return null

      const row = result.rows[0]
      return {
        id: row.id as string,
        name: row.name as string,
        category: row.category as string,
        subcategory: row.subcategory as string | undefined,
        gameType: row.gameType as string,
        description: row.description as string | undefined,
        isActive: Boolean(row.isActive),
        createdAt: new Date(row.createdAt as string),
      }
    } catch (error) {
      console.error('Error finding game by ID:', error)
      return null
    }
  }

  // Game Session Management
  static async createGameSession(data: {
    userId: string
    gameId: string
    startTime: Date
  }): Promise<GameSession | null> {
    try {
      const id = generateCuid()
      const now = new Date().toISOString()

      await db.execute({
        sql: `INSERT INTO GameSession (id, userId, gameId, startTime, totalQuestions, correctAnswers,
              accuracy, timeSpent, score, completed, createdAt)
              VALUES (?, ?, ?, ?, 0, 0, 0, 0, 0, false, ?)`,
        args: [id, data.userId, data.gameId, data.startTime.toISOString(), now]
      })

      return {
        id,
        userId: data.userId,
        gameId: data.gameId,
        startTime: data.startTime,
        totalQuestions: 0,
        correctAnswers: 0,
        accuracy: 0,
        timeSpent: 0,
        score: 0,
        completed: false,
        createdAt: new Date(now),
      }
    } catch (error) {
      console.error('Error creating game session:', error)
      return null
    }
  }

  static async updateGameSession(sessionId: string, data: {
    endTime?: Date
    totalQuestions: number
    correctAnswers: number
    timeSpent: number
    score: number
    completed: boolean
  }): Promise<GameSession | null> {
    try {
      const accuracy = data.totalQuestions > 0 ? (data.correctAnswers / data.totalQuestions) * 100 : 0

      await db.execute({
        sql: `UPDATE GameSession
              SET endTime = ?, totalQuestions = ?, correctAnswers = ?, accuracy = ?,
                  timeSpent = ?, score = ?, completed = ?
              WHERE id = ?`,
        args: [
          data.endTime?.toISOString() || null,
          data.totalQuestions,
          data.correctAnswers,
          accuracy,
          data.timeSpent,
          data.score,
          data.completed,
          sessionId
        ]
      })

      // Fetch updated record
      const result = await db.execute({
        sql: 'SELECT * FROM GameSession WHERE id = ?',
        args: [sessionId]
      })

      if (result.rows.length === 0) return null

      const row = result.rows[0]
      return {
        id: row.id as string,
        userId: row.userId as string,
        gameId: row.gameId as string,
        startTime: new Date(row.startTime as string),
        endTime: row.endTime ? new Date(row.endTime as string) : undefined,
        totalQuestions: row.totalQuestions as number,
        correctAnswers: row.correctAnswers as number,
        accuracy: row.accuracy as number,
        timeSpent: row.timeSpent as number,
        score: row.score as number,
        completed: Boolean(row.completed),
        createdAt: new Date(row.createdAt as string),
      }
    } catch (error) {
      console.error('Error updating game session:', error)
      return null
    }
  }

  // User Game Statistics
  static async updateUserGameStats(userId: string, gameId: string, session: GameSession): Promise<void> {
    try {
      // Get or create user game stats
      const statsResult = await db.execute({
        sql: 'SELECT * FROM UserGameStats WHERE userId = ? AND gameId = ?',
        args: [userId, gameId]
      })

      const now = new Date().toISOString()

      if (statsResult.rows.length === 0) {
        // Create new stats
        const id = generateCuid()
        const isWin = session.completed && session.accuracy === 100

        await db.execute({
          sql: `INSERT INTO UserGameStats
                (id, userId, gameId, totalPlays, wins, bestTime, bestAccuracy, averageAccuracy,
                 averageTime, totalScore, lastPlayedAt, createdAt, updatedAt)
                VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            id, userId, gameId, isWin ? 1 : 0,
            session.timeSpent, session.accuracy, session.accuracy,
            session.timeSpent, session.score, now, now, now
          ]
        })
      } else {
        // Update existing stats
        const stats = statsResult.rows[0]
        const totalPlays = (stats.totalPlays as number) + 1
        const wins = (stats.wins as number) + (session.completed && session.accuracy === 100 ? 1 : 0)
        const bestTime = Math.min(stats.bestTime as number || session.timeSpent, session.timeSpent)
        const bestAccuracy = Math.max(stats.bestAccuracy as number, session.accuracy)
        const newTotalScore = (stats.totalScore as number) + session.score

        // Calculate new averages
        const averageAccuracy = ((stats.averageAccuracy as number) * (totalPlays - 1) + session.accuracy) / totalPlays
        const averageTime = ((stats.averageTime as number || 0) * (totalPlays - 1) + session.timeSpent) / totalPlays

        await db.execute({
          sql: `UPDATE UserGameStats
                SET totalPlays = ?, wins = ?, bestTime = ?, bestAccuracy = ?,
                    averageAccuracy = ?, averageTime = ?, totalScore = ?,
                    lastPlayedAt = ?, updatedAt = ?
                WHERE userId = ? AND gameId = ?`,
          args: [
            totalPlays, wins, bestTime, bestAccuracy, averageAccuracy, averageTime, newTotalScore,
            now, now, userId, gameId
          ]
        })
      }
    } catch (error) {
      console.error('Error updating user game stats:', error)
    }
  }

  static async getUserGameStats(userId: string): Promise<UserGameStats[]> {
    try {
      const result = await db.execute({
        sql: 'SELECT * FROM UserGameStats WHERE userId = ? ORDER BY lastPlayedAt DESC',
        args: [userId]
      })

      return result.rows.map(row => ({
        id: row.id as string,
        userId: row.userId as string,
        gameId: row.gameId as string,
        totalPlays: row.totalPlays as number,
        wins: row.wins as number,
        bestTime: row.bestTime as number | undefined,
        bestAccuracy: row.bestAccuracy as number,
        averageAccuracy: row.averageAccuracy as number,
        averageTime: row.averageTime as number | undefined,
        totalScore: row.totalScore as number,
        lastPlayedAt: row.lastPlayedAt ? new Date(row.lastPlayedAt as string) : undefined,
        createdAt: new Date(row.createdAt as string),
        updatedAt: new Date(row.updatedAt as string),
      }))
    } catch (error) {
      console.error('Error getting user game stats:', error)
      return []
    }
  }
}

// Simple CUID generator (simplified version)
function generateCuid(): string {
  const timestamp = Date.now().toString(36)
  const randomPart = Math.random().toString(36).substring(2, 15)
  return `c${timestamp}${randomPart}`
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
}