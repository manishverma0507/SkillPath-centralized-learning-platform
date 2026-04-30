import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Brain, Play, CheckCircle } from "lucide-react"
import Link from "next/link"

interface QuizCardProps {
  id: string
  title: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  totalQuestions: number
  attempts: number
  bestScore?: number
  averageScore: number
  participants: number
  isCompleted: boolean
}

export function QuizCard({
  id,
  title,
  description,
  category,
  difficulty,
  duration,
  totalQuestions,
  attempts,
  bestScore,
  averageScore,
  participants,
  isCompleted,
}: QuizCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400"
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs font-open-sans">
                {category}
              </Badge>
              <Badge variant="secondary" className={getDifficultyColor(difficulty)}>
                {difficulty}
              </Badge>
              {isCompleted && (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Completed
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl font-montserrat font-bold text-card-foreground">{title}</CardTitle>
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-open-sans line-clamp-2">{description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="font-open-sans">{duration}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Brain className="h-4 w-4" />
            <span className="font-open-sans">{totalQuestions} questions</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="font-open-sans">{participants} taken</span>
          </div>
          <div className="text-muted-foreground font-open-sans">
            Avg: <span className={getScoreColor(averageScore)}>{averageScore}%</span>
          </div>
        </div>

        {/* Personal Stats (if attempted) */}
        {attempts > 0 && (
          <div className="p-3 bg-muted/50 rounded-lg space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-open-sans text-muted-foreground">Your attempts:</span>
              <span className="font-montserrat font-semibold">{attempts}</span>
            </div>
            {bestScore !== undefined && (
              <div className="flex items-center justify-between text-sm">
                <span className="font-open-sans text-muted-foreground">Best score:</span>
                <span className={`font-montserrat font-bold ${getScoreColor(bestScore)}`}>{bestScore}%</span>
              </div>
            )}
          </div>
        )}

        {/* Action Button */}
        <Button asChild className="w-full font-montserrat font-semibold">
          <Link href={`/dashboard/quizzes/${id}`}>
            <Play className="mr-2 h-4 w-4" />
            {attempts > 0 ? "Retake Quiz" : "Start Quiz"}
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
