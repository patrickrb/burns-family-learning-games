import { NextRequest, NextResponse } from "next/server"
import { DatabaseService } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
<<<<<<< HEAD
    const { email, username, password, name } = await request.json()

    // Validate input - username is required, email is optional
    if (!username || !password || !name) {
      return NextResponse.json(
        { error: "Username, password, and name are required" },
=======
    const { username, password, firstName } = await request.json()

    // Validate input
    if (!username || !password || !firstName) {
      return NextResponse.json(
        { error: "Username, password, and first name are required" },
        { status: 400 }
      )
    }

    // Check username length and format
    if (username.length < 3 || username.length > 20) {
      return NextResponse.json(
        { error: "Username must be between 3 and 20 characters" },
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
        { status: 400 }
      )
    }

    // Check password length
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      )
    }

<<<<<<< HEAD
    // Validate username
    if (username.length < 3 || username.length > 20) {
      return NextResponse.json(
        { error: "Username must be between 3 and 20 characters" },
        { status: 400 }
      )
    }

    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: "Please provide a valid email address" },
          { status: 400 }
        )
      }

      // Check if email already exists
      const existingEmailUser = await DatabaseService.findUserByEmail(email)
      if (existingEmailUser) {
        return NextResponse.json(
          { error: "Email already exists" },
          { status: 409 }
        )
      }
    }

=======
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    // Check if username already exists
    const existingUser = await DatabaseService.findUserByUsername(username)
    if (existingUser) {
      return NextResponse.json(
        { error: "Username already exists" },
        { status: 409 }
      )
    }

<<<<<<< HEAD
    // Create the user with 'user' role only (public registration)
    const user = await DatabaseService.createUserWithUsernameAndEmail(username, email, password, name, 'user')
=======
    // Create the user
    const user = await DatabaseService.createUser(username, password, firstName)
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    if (!user) {
      return NextResponse.json(
        { error: "Failed to create user" },
        { status: 500 }
      )
    }

    // Return user without password
    return NextResponse.json({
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
        createdAt: user.createdAt,
      },
      message: "User created successfully"
    })

  } catch (error) {
    console.error("Error in registration:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}