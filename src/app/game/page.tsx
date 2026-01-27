"use client"

import { useState, useEffect, useCallback, Suspense, useRef } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter, useSearchParams } from "next/navigation"
import USMap from "@/components/us-map"
import StateList from "@/components/state-list"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getStatesByRegion } from "@/data/states"

interface GameState {
  currentStateId: string
  score: number
  attempts: number
  correctAnswers: number
  wrongAnswers: number
  correctStates: string[]
  incorrectStates: string[]
  selectedStates: string[]
  gameComplete: boolean
  startTime: number | null
  endTime: number | null
  elapsedTime: number
  sessionId: string | null
}

type GameMode = "states" | "capitals"
type Region = "northeast" | "southeast" | "midwest"

function GameContent() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // Get game parameters from URL
  const region = (searchParams.get("region") as Region) || "northeast"
  const gameMode = (searchParams.get("mode") as GameMode) || "states"
  
  // Get states data for the selected region
  const statesData = getStatesByRegion(region)

  const [gameState, setGameState] = useState<GameState>({
    currentStateId: "",
    score: 0,
    attempts: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    correctStates: [],
    incorrectStates: [],
    selectedStates: [],
    gameComplete: false,
    startTime: null,
    endTime: null,
    elapsedTime: 0,
    sessionId: null,
  })

  const [feedback, setFeedback] = useState<{ message: string; type: "success" | "error" | null }>({
    message: "",
    type: null,
  })

  // Timer state for display
  const [currentTime, setCurrentTime] = useState<number>(0)

  // Ref to prevent double initialization (React StrictMode)
  const sessionCreatedRef = useRef(false)

  // Redirect to setup if no valid parameters
  useEffect(() => {
    if (!region || !gameMode || statesData.length === 0) {
      router.push("/setup")
    }
  }, [region, gameMode, statesData, router])

  // Initialize game with random state that hasn't been completed
  const getRandomState = useCallback((currentCorrectStates: string[] = []) => {
    const availableStates = statesData.filter(
      (state) => !currentCorrectStates.includes(state.id)
    )
    if (availableStates.length === 0) return null
    const randomIndex = Math.floor(Math.random() * availableStates.length)
    return availableStates[randomIndex].id
  }, [statesData])

  const initializeGame = useCallback(() => {
    // Pick a random first state from all available states
    const firstState = statesData[Math.floor(Math.random() * statesData.length)]

    // Reset game state - timer starts on first click, not here
    const resetGameState: GameState = {
      currentStateId: firstState.id,
      score: 0,
      attempts: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      correctStates: [],
      incorrectStates: [],
      selectedStates: [],
      gameComplete: false,
      startTime: null, // Timer starts on first click
      endTime: null,
      elapsedTime: 0,
      sessionId: null,
    }

    setGameState(resetGameState)
    setCurrentTime(0)
  }, [statesData])

    const nextState = useCallback(async (updatedCorrectStates: string[]) => {
    const nextStateId = getRandomState(updatedCorrectStates)
    if (nextStateId) {
      // First set the new target state
      setGameState(prev => ({
        ...prev,
        currentStateId: nextStateId,
      }))

      // Then clear incorrect states after a small delay to ensure highlighting takes effect first
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          incorrectStates: [], // Clear incorrect states for the new round
        }))
      }, 50)
      setFeedback({ message: "", type: null })
    } else {
      // Game complete - record end time
      const endTime = Date.now()
      const elapsedMs = gameState.startTime ? endTime - gameState.startTime : 0
      const durationSeconds = Math.floor(elapsedMs / 1000)

      // Calculate final stats from current state
      const finalScore = gameState.score + 10 // Add points for the last correct answer
      const finalAttempts = gameState.attempts + 1
      const finalCorrect = gameState.correctAnswers + 1
      const finalWrong = gameState.wrongAnswers

      // Stop the timer display immediately
      setCurrentTime(elapsedMs)

      setGameState(prev => ({
        ...prev,
        gameComplete: true,
        endTime: endTime,
        elapsedTime: elapsedMs,
        score: finalScore,
        attempts: finalAttempts,
        correctAnswers: finalCorrect,
      }))

      // Mark game as completed in the database with final stats
      if (user && gameState.sessionId) {
        try {
          await fetch("/api/game/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              sessionId: gameState.sessionId,
              score: finalScore,
              attempts: finalAttempts,
              correctAnswers: finalCorrect,
              wrongAnswers: finalWrong,
              durationSeconds,
            }),
          })
        } catch (error) {
          console.error('Error marking game as complete:', error)
        }
      }
    }
  }, [getRandomState, gameState.startTime, gameState.sessionId, gameState.score, gameState.attempts, gameState.correctAnswers, gameState.wrongAnswers, user])

  // Initialize game on component mount
  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  // Timer effect - update current time every second while game is active
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (gameState.startTime && !gameState.gameComplete) {
      interval = setInterval(() => {
        const now = Date.now()
        setCurrentTime(now - gameState.startTime!)
      }, 100) // Update every 100ms for smooth display
    }
    
    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [gameState.startTime, gameState.gameComplete])

  // Format time for display
  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const ms = Math.floor((milliseconds % 1000) / 10) // Show centiseconds
    
    if (minutes > 0) {
      return `${minutes}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`
    } else {
      return `${seconds}.${ms.toString().padStart(2, '0')}s`
    }
  }

  const handleStateSelect = async (selectedStateId: string) => {
    const currentState = statesData.find(s => s.id === gameState.currentStateId)
    if (!currentState) return

    // Start timer and create session on first click
    if (!gameState.startTime) {
      const now = Date.now()
      setGameState(prev => ({ ...prev, startTime: now }))

      // Create a game session if user is logged in (only once)
      if (user && !sessionCreatedRef.current) {
        sessionCreatedRef.current = true
        try {
          const response = await fetch("/api/game/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              difficulty: "easy",
              region: region,
              gameType: gameMode,
            }),
          })
          if (response.ok) {
            const session = await response.json()
            setGameState(prev => ({ ...prev, sessionId: session.id }))
          }
        } catch (error) {
          console.error('Error creating game session:', error)
          sessionCreatedRef.current = false
        }
      }
    }

    let isCorrect = false
    let correctAnswer = ""
    let userAnswer = ""

    if (gameMode === "states") {
      // In states mode, user clicks state names and we check against the highlighted state
      isCorrect = selectedStateId === gameState.currentStateId
      correctAnswer = currentState.name
      // Find the name of what the user clicked
      const selectedState = statesData.find(s => s.id === selectedStateId)
      userAnswer = selectedState?.name || selectedStateId
    } else {
      // In capitals mode, user clicks capitals and we check against the capital of the shown state
      isCorrect = selectedStateId === currentState.capital
      correctAnswer = currentState.capital
      userAnswer = selectedStateId // In capitals mode, selectedStateId is the capital name
    }

    // Handle incorrect answers immediately
    if (!isCorrect) {
      // Only add to incorrectStates if not already there (avoid duplicates)
      const newIncorrectStates = gameState.incorrectStates.includes(selectedStateId)
        ? gameState.incorrectStates
        : [...gameState.incorrectStates, selectedStateId]

      setGameState(prev => ({
        ...prev,
        attempts: prev.attempts + 1,
        wrongAnswers: prev.wrongAnswers + 1,
        incorrectStates: newIncorrectStates,
        selectedStates: [...prev.selectedStates, selectedStateId],
      }))
    }

    if (isCorrect) {
      const feedbackMessage = gameMode === "states"
        ? `Correct! That's ${currentState?.name}!`
        : `Correct! ${currentState?.capital} is the capital of ${currentState?.name}!`

      setFeedback({
        message: feedbackMessage,
        type: "success"
      })

      const updatedCorrectStates = [...gameState.correctStates, gameState.currentStateId]

      // Immediately clear the current target to avoid yellow flashing
      setGameState(prev => ({
        ...prev,
        currentStateId: "", // Clear immediately to prevent yellow flash
        attempts: prev.attempts + 1,
        correctAnswers: prev.correctAnswers + 1,
        score: prev.score + 10,
        correctStates: updatedCorrectStates,
        selectedStates: [...prev.selectedStates, selectedStateId],
        incorrectStates: prev.incorrectStates.filter(id => id !== selectedStateId), // Remove from incorrect states when answered correctly
      }))

      // Move to next state after a delay, passing the updated correct states
      setTimeout(() => {
        nextState(updatedCorrectStates)
      }, 1500)
    } else {
      const errorMessage = gameMode === "states"
        ? "Incorrect! Look at the highlighted state and try again!"
        : "Incorrect! Try again!"

      setFeedback({
        message: errorMessage,
        type: "error"
      })

      // Clear feedback after delay but don't move to next state
      setTimeout(() => {
        setFeedback({ message: "", type: null })
      }, 3000)
    }
  }

  const resetGame = () => {
    // Reset the session ref to allow creating a new session
    sessionCreatedRef.current = false
    setGameState({
      currentStateId: "",
      score: 0,
      attempts: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      correctStates: [],
      incorrectStates: [],
      selectedStates: [],
      gameComplete: false,
      startTime: null,
      endTime: null,
      elapsedTime: 0,
      sessionId: null,
    })
    setFeedback({ message: "", type: null })
    setCurrentTime(0)
    initializeGame()
  }

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>
  }

  if (gameState.gameComplete) {
    const accuracy = gameState.attempts > 0 ? Math.round((gameState.correctAnswers / gameState.attempts) * 100) : 0
    const finalTime = gameState.elapsedTime
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-green-600 mb-4">
                🎉 Congratulations!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xl">
                You have completed the {region.charAt(0).toUpperCase() + region.slice(1)} {gameMode === "states" ? "States" : "Capitals"} game!
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
                <div className="bg-blue-100 p-4 rounded">
                  <div className="text-2xl font-bold text-blue-600">{gameState.score}</div>
                  <div className="text-sm text-blue-800">Total Score</div>
                </div>
                <div className="bg-green-100 p-4 rounded">
                  <div className="text-2xl font-bold text-green-600">{accuracy}%</div>
                  <div className="text-sm text-green-800">Accuracy</div>
                </div>
                <div className="bg-purple-100 p-4 rounded col-span-2">
                  <div className="text-3xl font-bold text-purple-600">{formatTime(finalTime)}</div>
                  <div className="text-sm text-purple-800">Final Time</div>
                  <div className="text-xs text-purple-600 mt-1">Can you beat this time?</div>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                {gameState.correctAnswers} correct out of {gameState.attempts} attempts
              </div>
              <Button onClick={resetGame} size="lg" className="mt-4">
                Play Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => router.push("/")}
              >
                ← Home
              </Button>
              <h1 className="text-3xl font-bold text-gray-900">
                {region.charAt(0).toUpperCase() + region.slice(1)} {gameMode === "states" ? "States" : "Capitals"} Game
              </h1>
            </div>
            <div className="text-right">
              {user ? (
                <div>
                  <p className="text-sm text-gray-600">Logged in as</p>
                  <p className="font-medium text-gray-900">{user.name || user.username}</p>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push("/auth/signin")}
                >
                  Sign In to Track Progress
                </Button>
              )}
            </div>
          </div>
          <p className="text-gray-600 mb-4">
            {gameMode === "states" 
              ? "Find the highlighted state on the map"
              : `What is the capital of ${statesData.find(s => s.id === gameState.currentStateId)?.name || "the highlighted state"}?`
            }
          </p>
          
          {/* Score Board */}
          <div className="flex justify-center space-x-6 mb-4">
            <div className="bg-white px-4 py-2 rounded-lg shadow">
              <span className="text-sm text-gray-600">Score: </span>
              <span className="font-bold text-blue-600">{gameState.score}</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow">
              <span className="text-sm text-gray-600">Correct: </span>
              <span className="font-bold text-green-600">{gameState.correctAnswers}</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow">
              <span className="text-sm text-gray-600">Attempts: </span>
              <span className="font-bold text-gray-800">{gameState.attempts}</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow">
              <span className="text-sm text-gray-600">Time: </span>
              <span className="font-bold text-purple-600">
                {gameState.startTime ? formatTime(currentTime) : "0.00s"}
              </span>
            </div>
            {!user && (
              <div className="bg-yellow-100 px-4 py-2 rounded-lg shadow border-yellow-300">
                <span className="text-sm text-yellow-800">Playing as Guest</span>
              </div>
            )}
          </div>

          {/* Feedback */}
          {feedback.message && (
            <div className={`p-3 rounded-lg mb-4 ${
              feedback.type === "success" 
                ? "bg-green-100 border border-green-300 text-green-800" 
                : "bg-red-100 border border-red-300 text-red-800"
            }`}>
              {feedback.message}
            </div>
          )}
        </div>

        {/* Game Area */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Map */}
          <div className="order-2 md:order-1">
            <USMap
              highlightedState={gameState.currentStateId}
              onStateClick={handleStateSelect}
              correctStates={gameState.correctStates}
              incorrectStates={gameState.incorrectStates}
              region={region}
            />
          </div>

          {/* State List */}
          <div className="order-1 md:order-2">
            <StateList
              onStateSelect={handleStateSelect}
              correctStates={gameState.correctStates}
              incorrectStates={gameState.incorrectStates}
              disabled={feedback.type === "success"}
              gameMode={gameMode}
              statesData={statesData}
            />
            
            <div className="mt-4 text-center">
              <Button
                onClick={resetGame}
                variant="outline"
                size="sm"
              >
                Reset Game
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function GameLoading() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-lg">Loading game...</div>
    </div>
  )
}

export default function GamePage() {
  return (
    <Suspense fallback={<GameLoading />}>
      <GameContent />
    </Suspense>
  )
}