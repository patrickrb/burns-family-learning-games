"use client"

import { useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Play } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  // Don't auto-redirect logged in users anymore - let them see the games list
  useEffect(() => {
<<<<<<< HEAD
    // Removed auto-redirect
  }, [user, router])

=======
    if (user) {
      router.push("/setup")
    }
  }, [user, router])

  const handleGetStarted = () => {
    router.push("/auth/signin")
  }

  const handlePlayNow = () => {
    router.push("/setup")
  }

>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
          <div className="text-lg font-medium text-slate-600">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Educational Games
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Challenge yourself with interactive learning games designed to make education fun and engaging.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* States/Capitals Game Card */}
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">
                States & Capitals
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Test your knowledge of US states, capitals, and abbreviations.
                Choose from different difficulty levels and regions.
              </p>
              <div className="space-y-3">
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Difficulty:</span> Beginner to Advanced
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Topics:</span> States, Capitals, Abbreviations
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Regions:</span> All US Regions
                </div>
              </div>
              <Button
                asChild
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Link href="/setup" className="flex items-center justify-center space-x-2">
                  <Play className="h-4 w-4" />
                  <span>Play Game</span>
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Placeholder for future games */}
          <Card className="bg-gray-50 shadow-lg border-dashed border-2 border-gray-300">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-gray-400">+</span>
              </div>
              <CardTitle className="text-xl font-bold text-gray-500">
                More Games Coming Soon
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-500 mb-6">
                We&apos;re working on additional educational games to expand your learning experience.
              </p>
              <Button disabled className="w-full">
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Game Features Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Game Features
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 font-bold">📊</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600 text-sm">
                Monitor your learning progress and see how you improve over time.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-600 font-bold">🎯</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Multiple Difficulties</h3>
              <p className="text-gray-600 text-sm">
                Choose from beginner to advanced levels to match your skill level.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold">⏱️</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Timed Challenges</h3>
              <p className="text-gray-600 text-sm">
                Test your knowledge under pressure with optional timer challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
