"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
<<<<<<< HEAD
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    name: "",
=======
    username: "",
    password: "",
    confirmPassword: "",
    firstName: "",
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
<<<<<<< HEAD
          email: formData.email || undefined,
          username: formData.username,
          password: formData.password,
          name: formData.name,
=======
          username: formData.username,
          password: formData.password,
          firstName: formData.firstName,
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
        }),
      })

      const data = await response.json()

      if (response.ok) {
<<<<<<< HEAD
        // Registration successful, redirect to signin
        router.push("/auth/signin?message=Registration successful! Please log in.")
=======
        // Registration successful, redirect to login
        router.push("/auth/login?message=Registration successful! Please log in.")
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
      } else {
        setError(data.error || "Registration failed")
      }
    } catch {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            Create Account
          </CardTitle>
          <p className="text-gray-600">
            Join the States Learning Game
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
<<<<<<< HEAD
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="bg-white border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
=======
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <Input
                id="firstName"
                name="firstName"
                type="text"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Enter your first name"
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
              />
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <Input
                id="username"
                name="username"
                type="text"
                required
                value={formData.username}
                onChange={handleInputChange}
<<<<<<< HEAD
                placeholder="Choose a username (3-20 characters)"
                minLength={3}
                maxLength={20}
                className="bg-white border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
=======
                placeholder="Choose a username"
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
              />
            </div>

            <div>
<<<<<<< HEAD
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span className="text-gray-500 text-xs">(optional)</span>
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email address (optional)"
                className="bg-white border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>


            <div>
=======
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password"
                minLength={6}
<<<<<<< HEAD
                className="bg-white border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
=======
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm your password"
                minLength={6}
<<<<<<< HEAD
                className="bg-white border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
=======
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
<<<<<<< HEAD
              <Link href="/auth/signin" className="text-blue-600 hover:text-blue-500 font-medium">
=======
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-500 font-medium">
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}