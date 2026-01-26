import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"
import { SignJWT } from "jose"

const secret = new TextEncoder().encode(
<<<<<<< HEAD
  process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || 'fallback-secret-key'
=======
  process.env.NEXTAUTH_SECRET || 'fallback-secret-key'
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
)

export async function POST(request: NextRequest) {
  try {
<<<<<<< HEAD
    const { identifier, password } = await request.json()

    // Validate input
    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Username/email and password are required" },
=======
    const { username, password } = await request.json()

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
        { status: 400 }
      )
    }

<<<<<<< HEAD
    // Validate user credentials (works with both email and username)
    const user = await DatabaseService.validateUserPassword(identifier, password)
    if (!user) {
      return NextResponse.json(
        { error: "Invalid username/email or password" },
=======
    // Validate user credentials
    const user = await DatabaseService.validateUserPassword(username, password)
    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password" },
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
        { status: 401 }
      )
    }

    // Create JWT token
    const token = await new SignJWT({
      userId: user.id,
      username: user.username,
<<<<<<< HEAD
      email: user.email,
      name: user.name,
      role: user.role,
=======
      firstName: user.firstName,
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(secret)

    // Set HTTP-only cookie
    const response = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
<<<<<<< HEAD
        email: user.email,
        name: user.name,
        role: user.role,
=======
        firstName: user.firstName,
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
      },
      message: "Login successful"
    })

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response

  } catch (error) {
    console.error("Error in login:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}