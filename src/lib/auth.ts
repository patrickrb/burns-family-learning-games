import { jwtVerify } from "jose"
import { NextRequest } from "next/server"

const secret = new TextEncoder().encode(
<<<<<<< HEAD
  process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || 'fallback-secret-key'
=======
  process.env.NEXTAUTH_SECRET || 'fallback-secret-key'
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
)

export interface AuthUser {
  userId: string
<<<<<<< HEAD
  username: string | null
  email: string | null
  name: string | null
  role: string
=======
  username: string
  firstName: string
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
}

export async function getAuthUser(request: NextRequest): Promise<AuthUser | null> {
  try {
    const token = request.cookies.get('auth-token')?.value

    if (!token) {
      return null
    }

    const { payload } = await jwtVerify(token, secret)

    return {
      userId: payload.userId as string,
<<<<<<< HEAD
      username: payload.username as string | null,
      email: payload.email as string | null,
      name: payload.name as string | null,
      role: payload.role as string,
=======
      username: payload.username as string,
      firstName: payload.firstName as string,
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    }
  } catch (error) {
    console.error("Error verifying auth token:", error)
    return null
  }
}

export function requireAuth(handler: (request: NextRequest, user: AuthUser) => Promise<Response>) {
  return async (request: NextRequest) => {
    const user = await getAuthUser(request)

    if (!user) {
      return new Response(
        JSON.stringify({ error: "Authentication required" }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    return handler(request, user)
  }
<<<<<<< HEAD
}

export function requireAdmin(handler: (request: NextRequest, user: AuthUser) => Promise<Response>) {
  return async (request: NextRequest) => {
    const user = await getAuthUser(request)

    if (!user) {
      return new Response(
        JSON.stringify({ error: "Authentication required" }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    if (user.role !== 'admin') {
      return new Response(
        JSON.stringify({ error: "Admin access required" }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    return handler(request, user)
  }
}
=======
}
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
