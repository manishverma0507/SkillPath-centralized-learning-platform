"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Clock } from "lucide-react"

interface QuizQuestionProps {
  question: {
    id: string
    text: string
    options: string[]
    correctAnswer: number
    explanation?: string
  }
  questionNumber: number
  totalQuestions: number
  selectedAnswer: number | null
  onAnswerSelect: (answer: number) => void
  onNext: () => void
  onPrevious: () => void
  showResult: boolean
  isLast: boolean
  timeRemaining?: string
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  showResult,
  isLast,
  timeRemaining,
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100

  const getOptionStyle = (optionIndex: number) => {
    if (!showResult) {
      return selectedAnswer === optionIndex ? "border-accent bg-accent/10" : "border-border hover:border-accent/50"
    }

    if (optionIndex === question.correctAnswer) {
      return "border-green-500 bg-green-50 dark:bg-green-900/20"
    }

    if (selectedAnswer === optionIndex && optionIndex !== question.correctAnswer) {
      return "border-red-500 bg-red-50 dark:bg-red-900/20"
    }

    return "border-border opacity-60"
  }

  const getOptionIcon = (optionIndex: number) => {
    if (!showResult) return null

    if (optionIndex === question.correctAnswer) {
      return <CheckCircle className="h-5 w-5 text-green-500" />
    }

    if (selectedAnswer === optionIndex && optionIndex !== question.correctAnswer) {
      return <XCircle className="h-5 w-5 text-red-500" />
    }

    return null
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-open-sans text-muted-foreground">
              Question {questionNumber} of {totalQuestions}
            </p>
            <Progress value={progress} className="w-64 h-2" />
          </div>
          {timeRemaining && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="font-montserrat font-semibold">{timeRemaining}</span>
            </div>
          )}
        </div>
      </div>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-montserrat font-semibold leading-relaxed">{question.text}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={selectedAnswer?.toString()}
            onValueChange={(value) => !showResult && onAnswerSelect(Number.parseInt(value))}
            disabled={showResult}
          >
            {question.options.map((option, index) => (
              <div key={index} className={`p-4 rounded-lg border-2 transition-all ${getOptionStyle(index)}`}>
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-0.5" />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 font-open-sans text-base leading-relaxed cursor-pointer"
                  >
                    {option}
                  </Label>
                  {getOptionIcon(index)}
                </div>
              </div>
            ))}
          </RadioGroup>

          {/* Explanation */}
          {showResult && question.explanation && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-montserrat font-semibold text-blue-900 dark:text-blue-100 mb-2">Explanation</h4>
              <p className="font-open-sans text-blue-800 dark:text-blue-200">{question.explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={questionNumber === 1}
          className="font-montserrat bg-transparent"
        >
          Previous
        </Button>

        <div className="flex gap-2">
          {!showResult && selectedAnswer !== null && (
            <Button onClick={onNext} className="font-montserrat font-semibold">
              {isLast ? "Finish Quiz" : "Next Question"}
            </Button>
          )}
          {showResult && (
            <Button onClick={onNext} className="font-montserrat font-semibold">
              {isLast ? "View Results" : "Next Question"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
