import { NextRequest, NextResponse } from "next/server"
import { DatabaseService, prisma } from "@/lib/database"
import { requireAdmin } from "@/lib/auth"

interface RouteParams {
  params: Promise<{ userId: string }>
}

// Update user role (admin only)
export async function PUT(request: NextRequest, { params }: RouteParams) {
  return requireAdmin(async (_req: NextRequest, admin) => {
    try {
      const { userId } = await params
      const { role } = await request.json()

      // Validate role
      if (!role || !['user', 'admin'].includes(role)) {
        return NextResponse.json(
          { error: "Role must be either 'user' or 'admin'" },
          { status: 400 }
        )
      }

      // Check if target user exists
      const targetUser = await DatabaseService.findUserById(userId)
      if (!targetUser) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      // Prevent admin from changing their own role to user (safety measure)
      if (admin.userId === userId && role === 'user') {
        return NextResponse.json(
          { error: "You cannot remove your own admin privileges" },
          { status: 403 }
        )
      }

      // Update user role
      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { role },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
      })

      return NextResponse.json({
        user: updatedUser,
        message: `User role updated to ${role}`
      })

    } catch (error) {
      console.error("Error updating user role:", error)
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      )
    }
  })(request)
}