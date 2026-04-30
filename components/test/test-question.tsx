"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface TestQuestionProps {
  questionNumber: number
  totalQuestions: number
  question: string
  options: string[]
  selectedAnswer: string
  onAnswerSelect: (answer: string) => void
  onNext: () => void
  onPrevious: () => void
  isFirst: boolean
  isLast: boolean
}

export function TestQuestion({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  isFirst,
  isLast,
}: TestQuestionProps) {
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="outline">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          <div className="w-full max-w-xs bg-gray-200 dark:bg-gray-700 rounded-full h-2 ml-4">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
        <CardTitle className="text-xl font-semibold mt-4">{question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <RadioGroup value={selectedAnswer} onValueChange={onAnswerSelect}>
          {options.map((option, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-sm font-medium">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onPrevious} disabled={isFirst}>
            Previous
          </Button>
          <Button onClick={onNext} disabled={!selectedAnswer} className="bg-primary hover:bg-primary/90">
            {isLast ? "Submit Test" : "Next Question"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
