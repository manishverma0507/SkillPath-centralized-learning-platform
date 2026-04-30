"use client"

import { useState, useEffect } from "react"
import { Clock, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TestTimerProps {
  duration: number // in minutes
  onTimeUp: () => void
  isActive: boolean
}

export function TestTimer({ duration, onTimeUp, isActive }: TestTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration * 60) // convert to seconds

  useEffect(() => {
    if (!isActive) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isActive, onTimeUp])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getTimerColor = () => {
    const percentage = (timeLeft / (duration * 60)) * 100
    if (percentage <= 10) return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    if (percentage <= 25) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  }

  const isLowTime = timeLeft <= duration * 60 * 0.1 // 10% of total time

  return (
    <Badge className={`${getTimerColor()} flex items-center gap-2 px-3 py-1`}>
      {isLowTime ? <AlertTriangle className="h-4 w-4 animate-pulse" /> : <Clock className="h-4 w-4" />}
      <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
    </Badge>
  )
}
