import { NextResponse } from "next/server"

export async function POST() {
  try {
    const response = NextResponse.json({
      message: "Logged out successfully"
    })

    // Clear the auth cookie
    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0, // Expire immediately
    })

    return response

  } catch (error) {
    console.error("Error in logout:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
