"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Trophy, BookOpen } from "lucide-react"
import Link from "next/link"

interface TestCardProps {
  id: string
  title: string
  description: string
  duration: number
  questions: number
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  attempts: number
  bestScore?: number
  isCompleted: boolean
}

export function TestCard({
  id,
  title,
  description,
  duration,
  questions,
  difficulty,
  category,
  attempts,
  bestScore,
  isCompleted,
}: TestCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "Hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">{title}</CardTitle>
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          </div>
          <Badge className={getDifficultyColor(difficulty)}>{difficulty}</Badge>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Clock className="h-4 w-4" />
            <span>{duration} min</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <BookOpen className="h-4 w-4" />
            <span>{questions} questions</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Users className="h-4 w-4" />
            <span>{attempts} attempts</span>
          </div>
          {bestScore && (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Trophy className="h-4 w-4" />
              <span>{bestScore}% best</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Link href={`/dashboard/tests/${id}`} className="flex-1">
            <Button className="w-full bg-primary hover:bg-primary/90">
              {isCompleted ? "Retake Test" : "Start Test"}
            </Button>
          </Link>
          {isCompleted && (
            <Link href={`/dashboard/tests/${id}/results`}>
              <Button variant="outline" size="sm">
                View Results
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
