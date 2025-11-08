"use client"

import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Target, TrendingUp, Trophy, Users, Play } from "lucide-react"

export default function Home() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (session) {
      router.push("/setup")
    }
  }, [session, router])

  const handleSignIn = () => {
    router.push("/auth/signin")
  }

  const handleRegister = () => {
    router.push("/auth/register")
  }

  const handlePlayNow = () => {
    router.push("/setup")
  }

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
          <div className="text-lg font-medium text-slate-600">Loading...</div>
        </div>
      </div>
    )
  }

  const features = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Interactive Learning",
      description: "Click on state names while viewing an interactive map",
      color: "bg-blue-50 border-blue-200 text-blue-800"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Track Progress",
      description: "Monitor your learning with scores and accuracy tracking",
      color: "bg-emerald-50 border-emerald-200 text-emerald-800"
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Multiple Levels",
      description: "Start with easy mode and work your way up",
      color: "bg-purple-50 border-purple-200 text-purple-800"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Card */}
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center pb-8 pt-12">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-blue-100 rounded-full">
                  <MapPin className="h-12 w-12 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-5xl font-bold text-slate-900 mb-4">
                Learn US States
              </CardTitle>
              <CardDescription className="text-xl text-slate-600 max-w-2xl mx-auto">
                Master US geography through interactive gameplay. Learn states, capitals, and abbreviations with real-time progress tracking.
              </CardDescription>
              <div className="flex justify-center mt-6">
                <Badge variant="secondary" className="px-4 py-2 text-sm">
                  <Users className="h-4 w-4 mr-2" />
                  Join thousands of learners
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="pb-12">
              {/* Features Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {features.map((feature, index) => (
                  <Card key={index} className={`border-2 ${feature.color.split(' ')[1]} ${feature.color.split(' ')[2]}`}>
                    <CardContent className="p-6">
                      <div className={`inline-flex p-2 rounded-lg ${feature.color.split(' ')[0]} mb-4`}>
                        <div className={feature.color.split(' ')[2]}>
                          {feature.icon}
                        </div>
                      </div>
                      <h3 className={`font-semibold ${feature.color.split(' ')[2]} mb-2`}>
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Available Content */}
              <Card className="bg-slate-50 border-slate-200 mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="h-5 w-5 text-slate-600 mr-2" />
                    <h3 className="text-lg font-semibold text-slate-900">Currently Available</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-slate-800 flex items-center">
                        📍 Northeast Region
                        <Badge variant="outline" className="ml-2">11 States</Badge>
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Connecticut, Delaware, Maine, Maryland, Massachusetts, New Hampshire,
                        New Jersey, New York, Pennsylvania, Rhode Island, and Vermont.
                      </p>
                    </div>
                    <Badge variant="secondary" className="inline-flex">
                      🚀 More regions coming soon!
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Separator className="my-8" />

              {/* CTA Section */}
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                  Ready to start learning?
                </h3>

                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <Button
                    onClick={handleRegister}
                    size="lg"
                    className="flex-1 h-12 text-base font-medium bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-lg"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Create Account
                  </Button>
                  <Button
                    onClick={handleSignIn}
                    variant="outline"
                    size="lg"
                    className="flex-1 h-12 text-base font-medium border-2 border-blue-600 text-blue-600 hover:bg-blue-50 bg-white shadow-lg"
                  >
                    Sign In
                  </Button>
                </div>

                {/* Guest Option */}
                <div className="pt-4">
                  <Button
                    onClick={handlePlayNow}
                    variant="ghost"
                    size="lg"
                    className="text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Try as Guest
                  </Button>
                  <p className="text-xs text-slate-500 mt-2">
                    No account required • Progress won&apos;t be saved
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}