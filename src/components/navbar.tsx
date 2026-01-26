"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, User, ChevronDown, LogOut, Shield } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isGamesDropdownOpen, setIsGamesDropdownOpen] = useState(false)
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Project name and nav links */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <MapPin className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Burns Family Games</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
            {/* Games dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsGamesDropdownOpen(!isGamesDropdownOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <span>Games</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {isGamesDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <Link
                    href="/games"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    onClick={() => setIsGamesDropdownOpen(false)}
                  >
                    All Games
                  </Link>
                  <Link
                    href="/game"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    onClick={() => setIsGamesDropdownOpen(false)}
                  >
                    States/Capitals
                  </Link>
                </div>
              )}
            </div>

            {/* Admin link - only visible to admins */}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Shield className="h-4 w-4" />
                <span>Admin</span>
              </Link>
            )}
            </div>
          </div>

          {/* Right side - Auth section */}
          <div className="flex items-center space-x-4">
            {user ? (
              /* Logged in user */
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    {/* Avatar */}
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="hidden sm:block">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium">
                          {user.username || user.name || "User"}
                        </span>
                        {user.role === "admin" && (
                          <Badge variant="secondary" className="text-xs">
                            Admin
                          </Badge>
                        )}
                      </div>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {isUserDropdownOpen && (
                    <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <div className="text-sm font-medium text-gray-900">
                          {user.username || user.name || "User"}
                        </div>
                        <div className="text-xs text-gray-500">
                          {user.email || "No email"}
                        </div>
                      </div>
                      {user.role === "admin" && (
                        <Link
                          href="/admin"
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors flex items-center space-x-2"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <Shield className="h-4 w-4" />
                          <span>Admin Panel</span>
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors flex items-center space-x-2"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Not logged in */
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => router.push("/auth/signin")}
                  className="border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => router.push("/auth/register")}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu for Games (optional, can be enhanced later) */}
      <div className="md:hidden border-t border-gray-200">
        <div className="px-4 py-2">
          <button
            onClick={() => setIsGamesDropdownOpen(!isGamesDropdownOpen)}
            className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 w-full text-left"
          >
            <span>Games</span>
            <ChevronDown className="h-4 w-4" />
          </button>

          {isGamesDropdownOpen && (
            <div className="mt-2 space-y-1">
              <Link
                href="/games"
                className="block px-2 py-1 text-sm text-gray-600 hover:text-gray-900"
                onClick={() => setIsGamesDropdownOpen(false)}
              >
                All Games
              </Link>
              <Link
                href="/game"
                className="block px-2 py-1 text-sm text-gray-600 hover:text-gray-900"
                onClick={() => setIsGamesDropdownOpen(false)}
              >
                States/Capitals
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}