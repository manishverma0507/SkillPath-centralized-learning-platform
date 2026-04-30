"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Clock, RotateCcw, Share, CheckCircle, XCircle } from "lucide-react"

interface QuizResultsProps {
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: string
  questions: Array<{
    id: string
    text: string
    userAnswer: number | null
    correctAnswer: number
    isCorrect: boolean
  }>
  onRetake: () => void
  onBackToQuizzes: () => void
}

export function QuizResults({
  score,
  totalQuestions,
  correctAnswers,
  timeSpent,
  questions,
  onRetake,
  onBackToQuizzes,
}: QuizResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400"
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { text: "Excellent!", color: "bg-green-500" }
    if (score >= 80) return { text: "Great Job!", color: "bg-blue-500" }
    if (score >= 70) return { text: "Good Work!", color: "bg-yellow-500" }
    if (score >= 60) return { text: "Keep Trying!", color: "bg-orange-500" }
    return { text: "Need Practice", color: "bg-red-500" }
  }

  const scoreBadge = getScoreBadge(score)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <Badge className={`${scoreBadge.color} hover:${scoreBadge.color} text-white px-4 py-2`}>
            {scoreBadge.text}
          </Badge>
          <h1 className="text-4xl font-black font-montserrat text-foreground">Quiz Complete!</h1>
          <p className="text-muted-foreground font-open-sans">Here's how you performed</p>
        </div>
      </div>

      {/* Score Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg font-montserrat">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Final Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className={`text-4xl font-black font-montserrat ${getScoreColor(score)}`}>{score}%</div>
              <Progress value={score} className="h-3" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg font-montserrat">
              <Target className="h-5 w-5 text-blue-500" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold font-montserrat text-card-foreground">
                {correctAnswers}/{totalQuestions}
              </div>
              <p className="text-sm text-muted-foreground font-open-sans">Correct answers</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg font-montserrat">
              <Clock className="h-5 w-5 text-green-500" />
              Time Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold font-montserrat text-card-foreground">{timeSpent}</div>
              <p className="text-sm text-muted-foreground font-open-sans">Total time</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Question Review */}
      <Card>
        <CardHeader>
          <CardTitle className="font-montserrat">Question Review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {questions.map((question, index) => (
            <div key={question.id} className="flex items-center gap-4 p-3 rounded-lg border border-border">
              <div className="flex-shrink-0">
                {question.isCorrect ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-montserrat font-medium text-card-foreground">Question {index + 1}</p>
                <p className="text-sm text-muted-foreground font-open-sans line-clamp-1">{question.text}</p>
              </div>
              <div className="text-right">
                <Badge variant={question.isCorrect ? "default" : "destructive"} className="text-xs">
                  {question.isCorrect ? "Correct" : "Incorrect"}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={onRetake} variant="outline" className="font-montserrat font-semibold bg-transparent">
          <RotateCcw className="mr-2 h-4 w-4" />
          Retake Quiz
        </Button>
        <Button className="font-montserrat font-semibold">
          <Share className="mr-2 h-4 w-4" />
          Share Results
        </Button>
        <Button onClick={onBackToQuizzes} variant="outline" className="font-montserrat font-semibold bg-transparent">
          Back to Quizzes
        </Button>
      </div>
    </div>
  )
}
