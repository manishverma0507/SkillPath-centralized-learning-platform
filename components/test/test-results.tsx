"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Clock, Target, CheckCircle, XCircle, RotateCcw } from "lucide-react"
import Link from "next/link"

interface TestResultsProps {
  testId: string
  testTitle: string
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: number
  timeTaken: string
  passed: boolean
  questions: Array<{
    question: string
    userAnswer: string
    correctAnswer: string
    isCorrect: boolean
    explanation?: string
  }>
}

export function TestResults({
  testId,
  testTitle,
  score,
  totalQuestions,
  correctAnswers,
  timeSpent,
  timeTaken,
  passed,
  questions,
}: TestResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400"
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  const getScoreBadgeColor = (passed: boolean) => {
    return passed
      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
  }

  return (
    <div className="space-y-6">
      {/* Results Summary */}
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div
              className={`p-4 rounded-full ${passed ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"}`}
            >
              <Trophy
                className={`h-8 w-8 ${passed ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">{testTitle} - Results</CardTitle>
          <Badge className={getScoreBadgeColor(passed)}>{passed ? "Passed" : "Failed"}</Badge>
        </CardHeader>

        <CardContent>
          <div className="text-center space-y-4">
            <div className={`text-6xl font-bold ${getScoreColor(score)}`}>{score}%</div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Target className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <div className="text-2xl font-semibold">
                  {correctAnswers}/{totalQuestions}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Correct Answers</div>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Clock className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <div className="text-2xl font-semibold">{timeTaken}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Time Taken</div>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Trophy className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <div className="text-2xl font-semibold">{Math.round((correctAnswers / totalQuestions) * 100)}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
              </div>
            </div>

            <div className="flex gap-4 justify-center mt-6">
              <Link href={`/dashboard/tests/${testId}`}>
                <Button className="bg-primary hover:bg-primary/90">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake Test
                </Button>
              </Link>
              <Link href="/dashboard/tests">
                <Button variant="outline">Back to Tests</Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Review */}
      <Card>
        <CardHeader>
          <CardTitle>Question Review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {questions.map((q, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                {q.isCorrect ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <h4 className="font-medium mb-2">
                    Question {index + 1}: {q.question}
                  </h4>

                  <div className="space-y-2 text-sm">
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Your answer:</span>
                      <span
                        className={
                          q.isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                        }
                      >
                        {q.userAnswer}
                      </span>
                    </div>

                    {!q.isCorrect && (
                      <div className="flex gap-2">
                        <span className="font-medium text-gray-600 dark:text-gray-400">Correct answer:</span>
                        <span className="text-green-600 dark:text-green-400">{q.correctAnswer}</span>
                      </div>
                    )}

                    {q.explanation && (
                      <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                        <span className="font-medium text-blue-800 dark:text-blue-300">Explanation: </span>
                        <span className="text-blue-700 dark:text-blue-300">{q.explanation}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
