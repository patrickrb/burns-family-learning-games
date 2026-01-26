import { NextResponse } from "next/server"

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

    return NextResponse.json(games)
  } catch (error) {
    console.error("Error fetching games:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
