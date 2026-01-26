"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  User,
  Mail,
  Calendar,
  Trophy,
  Target,
  TrendingUp,
  Clock,
  ArrowLeft,
  Gamepad2,
} from "lucide-react"

interface UserStats {
  user: {
    id: string
    name: string | null
    username: string | null
    email: string | null
    role: string
    createdAt: string
  }
  summary: {
    totalGames: number
    completedGames: number
    averageScore: number
    totalCorrectAnswers: number
    totalWrongAnswers: number
    totalHintsUsed: number
    totalDuration: number
    accuracyRate: number
    totalIndividualAnswers: number
  }
  gameTypeAverages: Array<{
    gameType: string
    count: number
    avgScore: number
    avgCorrect: number
    avgWrong: number
    avgHints: number
    avgDuration: number
  }>
  regionAverages: Array<{
    region: string
    count: number
    avgScore: number
    avgCorrect: number
  }>
  difficultyAverages: Array<{
    difficulty: string
    count: number
    avgScore: number
    avgCorrect: number
  }>
  mostPlayedGames: Array<{
    gameType: string
    count: number
  }>
  recentGames: Array<{
    id: string
    gameType: string
    difficulty: string
    region: string
    score: number
    correctAnswers: number
    wrongAnswers: number
    hintsUsed: number
    durationSeconds: number | null
    completed: boolean
    createdAt: string
  }>
  performanceTimeline: Array<{
    date: string
    count: number
    totalScore: number
    totalCorrect: number
    avgScore: number
  }>
  problemStates: Array<{
    stateId: string
    stateName: string
    totalAttempts: number
    wrongAttempts: number
    correctAttempts: number
    accuracyRate: number
  }>
  strongestStates: Array<{
    stateId: string
    stateName: string
    totalAttempts: number
    wrongAttempts: number
    correctAttempts: number
    accuracyRate: number
  }>
  allStateStats: Array<{
    stateId: string
    stateName: string
    totalAttempts: number
    wrongAttempts: number
    correctAttempts: number
    accuracyRate: number
  }>
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]

export default function UserStatsPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params?.userId as string

  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (userId) {
      fetchUserStats()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId])

  const fetchUserStats = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/admin/users/${userId}/stats`)
      if (!response.ok) {
        throw new Error("Failed to fetch user stats")
      }
      const data = await response.json()
      setStats(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-600">Loading user statistics...</div>
      </div>
    )
  }

  if (error || !stats) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-red-600">Error: {error || "User not found"}</div>
      </div>
    )
  }

  return (
    <div>
      {/* Back Button */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/admin/users")}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Button>

        {/* User Header */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  {stats.user.username || stats.user.name || "Unnamed User"}
                </h1>
                <Badge variant={stats.user.role === "admin" ? "default" : "secondary"}>
                  {stats.user.role}
                </Badge>
              </div>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                {stats.user.email && (
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{stats.user.email}</span>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {formatDate(stats.user.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Games</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stats.summary.totalGames}
              </p>
            </div>
            <Gamepad2 className="h-8 w-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stats.summary.averageScore.toFixed(1)}
              </p>
            </div>
            <Trophy className="h-8 w-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Accuracy Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stats.summary.accuracyRate.toFixed(1)}%
              </p>
            </div>
            <Target className="h-8 w-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Time</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatDuration(stats.summary.totalDuration)}
              </p>
            </div>
            <Clock className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Performance Over Time */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
            Performance Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.performanceTimeline}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                labelFormatter={(value) => formatDate(value as string)}
                formatter={(value) => typeof value === 'number' ? value.toFixed(1) : value}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="avgScore"
                stroke="#3b82f6"
                name="Avg Score"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#10b981"
                name="Games Played"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Game Types Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Games by Type
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.gameTypeAverages}
                dataKey="count"
                nameKey="gameType"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {stats.gameTypeAverages.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Average Score by Game Type */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Average Score by Game Type
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.gameTypeAverages}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="gameType" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(1) : value} />
              <Legend />
              <Bar dataKey="avgScore" fill="#3b82f6" name="Avg Score" />
              <Bar dataKey="avgCorrect" fill="#10b981" name="Avg Correct" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Average Score by Difficulty */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Performance by Difficulty
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.difficultyAverages}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="difficulty" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(1) : value} />
              <Legend />
              <Bar dataKey="avgScore" fill="#f59e0b" name="Avg Score" />
              <Bar dataKey="count" fill="#8b5cf6" name="Games Played" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Average Score by Region */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Performance by Region
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.regionAverages}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(1) : value} />
              <Legend />
              <Bar dataKey="avgScore" fill="#ec4899" name="Avg Score" />
              <Bar dataKey="avgCorrect" fill="#10b981" name="Avg Correct" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Problem Areas and Strongest States */}
      {stats.problemStates && stats.problemStates.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Areas Needing Work */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <Target className="h-5 w-5 mr-2 text-red-600" />
              Areas Needing Work
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              States/capitals with the most incorrect attempts
            </p>
            {stats.problemStates.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.problemStates} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis
                    dataKey="stateName"
                    type="category"
                    tick={{ fontSize: 11 }}
                    width={100}
                  />
                  <Tooltip
                    formatter={(value, name) => {
                      const numValue = typeof value === 'number' ? value : 0
                      if (name === "wrongAttempts") return [numValue, "Wrong Attempts"]
                      if (name === "totalAttempts") return [numValue, "Total Attempts"]
                      if (name === "accuracyRate") return [`${numValue.toFixed(1)}%`, "Accuracy"]
                      return [value, name]
                    }}
                  />
                  <Legend />
                  <Bar dataKey="wrongAttempts" fill="#ef4444" name="Wrong Attempts" />
                  <Bar dataKey="correctAttempts" fill="#10b981" name="Correct Attempts" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-500 py-8">
                No problem areas yet - great work!
              </div>
            )}
          </Card>

          {/* Strongest Knowledge Areas */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-green-600" />
              Strongest Knowledge Areas
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              States/capitals with 100% accuracy (min 3 attempts)
            </p>
            {stats.strongestStates && stats.strongestStates.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.strongestStates} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis
                    dataKey="stateName"
                    type="category"
                    tick={{ fontSize: 11 }}
                    width={100}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="totalAttempts" fill="#10b981" name="Perfect Attempts" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-500 py-8">
                Keep practicing to build strong knowledge areas!
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Detailed State Breakdown Table */}
      {stats.allStateStats && stats.allStateStats.length > 0 && (
        <Card className="p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Detailed State/Capital Performance
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Complete breakdown of performance for each state/capital attempted
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    State
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Attempts
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Correct
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Wrong
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Accuracy
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stats.allStateStats.map((state) => (
                  <tr key={state.stateId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {state.stateName}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {state.totalAttempts}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-green-600">
                      {state.correctAttempts}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600">
                      {state.wrongAttempts}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {state.accuracyRate.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {state.accuracyRate === 100 ? (
                        <Badge className="bg-green-100 text-green-800">Perfect</Badge>
                      ) : state.accuracyRate >= 75 ? (
                        <Badge className="bg-blue-100 text-blue-800">Strong</Badge>
                      ) : state.accuracyRate >= 50 ? (
                        <Badge className="bg-yellow-100 text-yellow-800">Learning</Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800">Needs Work</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Recent Games */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Games
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Game Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Region
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Difficulty
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Correct
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wrong
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hints
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.recentGames.map((game) => (
                <tr key={game.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(game.createdAt)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 capitalize">
                    {game.gameType}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 capitalize">
                    {game.region}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 capitalize">
                    {game.difficulty}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                    {game.score}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-green-600">
                    {game.correctAnswers}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600">
                    {game.wrongAnswers}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {game.hintsUsed}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {game.durationSeconds ? formatDuration(game.durationSeconds) : "N/A"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant={game.completed ? "default" : "secondary"}>
                      {game.completed ? "Completed" : "Incomplete"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
