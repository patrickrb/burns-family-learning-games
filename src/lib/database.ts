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


// Database operations
export class DatabaseService {
  // User Management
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
      }
    } catch (error) {
      console.error('Error creating user:', error)
      return null
    }
  }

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
    } catch (error) {
      console.error('Error finding user by username:', error)
      return null
    }
  }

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
      }
    } catch (error) {
      console.error('Error validating user password:', error)
      return null
    }
  }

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
}