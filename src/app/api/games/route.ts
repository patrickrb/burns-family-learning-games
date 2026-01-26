import { NextResponse } from "next/server"
<<<<<<< HEAD

export async function GET() {
  try {
    // Static game information for the states game
    const games = [
      {
        id: "states-northeast",
        name: "Northeast States",
        category: "Geography",
        region: "northeast",
        difficulty: "easy",
        description: "Learn the northeastern states"
      },
      {
        id: "states-southeast",
        name: "Southeast States",
        category: "Geography",
        region: "southeast",
        difficulty: "medium",
        description: "Learn the southeastern states"
      },
      {
        id: "capitals-northeast",
        name: "Northeast Capitals",
        category: "Geography",
        region: "northeast",
        difficulty: "hard",
        description: "Learn the capitals of northeastern states"
      }
    ]

=======
import { DatabaseService } from "@/lib/database"

export async function GET() {
  try {
    const games = await DatabaseService.getGames()
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
    return NextResponse.json(games)
  } catch (error) {
    console.error("Error fetching games:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}