import { NextRequest, NextResponse } from "next/server"
import { DatabaseService, prisma } from "@/lib/database"
import { requireAdmin } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ userId: string }>
}

// Get single user details (admin only)
export async function GET(request: NextRequest, { params }: RouteParams) {
  return requireAdmin(async (_req: NextRequest, _admin) => {
    try {
      const { userId } = await params

      const user = await DatabaseService.findUserById(userId)
      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      return NextResponse.json(user)
    } catch (error) {
      console.error("Error fetching user:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}

// Delete user (admin only)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  return requireAdmin(async (_req: NextRequest, admin) => {
    try {
      const { userId } = await params

      // Check if target user exists
      const targetUser = await DatabaseService.findUserById(userId)
      if (!targetUser) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      // Prevent admin from deleting themselves
      if (admin.userId === userId) {
        return NextResponse.json(
          { error: "You cannot delete your own account" },
          { status: 403 }
        )
      }

      // Delete user and all related data (cascade)
      await prisma.user.delete({
        where: { id: userId },
      })

      return NextResponse.json({
        message: "User deleted successfully"
      })

    } catch (error) {
      console.error("Error deleting user:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}