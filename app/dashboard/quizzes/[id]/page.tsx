"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { QuizQuestion } from "@/components/quiz/quiz-question"
import { QuizResults } from "@/components/quiz/quiz-results"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, Brain, Target, Play } from "lucide-react"

// Mock quiz data
const quizData = {
  "javascript-basics": {
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics including variables, functions, and control structures.",
    category: "Programming",
    difficulty: "Beginner" as const,
    duration: "15 min",
    totalQuestions: 5, // Reduced for demo
    questions: [
      {
        id: "1",
        text: "What is the correct way to declare a variable in JavaScript?",
        options: ["var myVar = 5;", "variable myVar = 5;", "v myVar = 5;", "declare myVar = 5;"],
        correctAnswer: 0,
        explanation:
          "The 'var' keyword is used to declare variables in JavaScript. 'let' and 'const' are also valid in modern JavaScript.",
      },
      {
        id: "2",
        text: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Integer", "Undefined"],
        correctAnswer: 2,
        explanation:
          "JavaScript doesn't have a specific 'Integer' type. Numbers in JavaScript are all of type 'Number', which can represent both integers and floating-point numbers.",
      },
      {
        id: "3",
        text: "What does the '===' operator do in JavaScript?",
        options: ["Assignment", "Equality without type checking", "Strict equality with type checking", "Not equal"],
        correctAnswer: 2,
        explanation:
          "The '===' operator performs strict equality comparison, checking both value and type. It's generally preferred over '==' for more predictable comparisons.",
      },
      {
        id: "4",
        text: "How do you create a function in JavaScript?",
        options: ["function myFunction() {}", "create myFunction() {}", "def myFunction() {}", "func myFunction() {}"],
        correctAnswer: 0,
        explanation:
          "Functions in JavaScript are declared using the 'function' keyword followed by the function name and parentheses.",
      },
      {
        id: "5",
        text: "What will console.log(typeof null) output?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        correctAnswer: 2,
        explanation:
          "This is a well-known quirk in JavaScript. typeof null returns 'object', which is considered a bug in the language but is maintained for backward compatibility.",
      },
    ],
  },
}

export default function QuizDetailPage() {
  const params = useParams()
  const router = useRouter()
  const quizId = params.id as string
  const quiz = quizData[quizId as keyof typeof quizData]

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [showResults, setShowResults] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState("15:00")
  const [startTime, setStartTime] = useState<Date | null>(null)

  useEffect(() => {
    if (quiz) {
      setAnswers(new Array(quiz.questions.length).fill(null))
    }
  }, [quiz])

  // Timer effect
  useEffect(() => {
    if (!quizStarted || showResults) return

    const timer = setInterval(() => {
      if (startTime) {
        const elapsed = Date.now() - startTime.getTime()
        const totalTime = 15 * 60 * 1000 // 15 minutes in milliseconds
        const remaining = Math.max(0, totalTime - elapsed)

        if (remaining === 0) {
          handleFinishQuiz()
          return
        }

        const minutes = Math.floor(remaining / 60000)
        const seconds = Math.floor((remaining % 60000) / 1000)
        setTimeRemaining(`${minutes}:${seconds.toString().padStart(2, "0")}`)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [quizStarted, startTime, showResults])

  if (!quiz) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold font-montserrat text-foreground mb-2">Quiz Not Found</h1>
          <p className="text-muted-foreground font-open-sans mb-4">The quiz you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/dashboard/quizzes")}>Back to Quizzes</Button>
        </div>
      </div>
    )
  }

  const handleStartQuiz = () => {
    setQuizStarted(true)
    setStartTime(new Date())
  }

  const handleAnswerSelect = (answer: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleFinishQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleFinishQuiz = () => {
    setShowResults(true)
  }

  const handleRetake = () => {
    setCurrentQuestion(0)
    setAnswers(new Array(quiz.questions.length).fill(null))
    setShowResults(false)
    setQuizStarted(false)
    setTimeRemaining("15:00")
    setStartTime(null)
  }

  const calculateResults = () => {
    const correctAnswers = answers.reduce((count, answer, index) => {
      return answer === quiz.questions[index].correctAnswer ? count + 1 : count
    }, 0)

    const score = Math.round((correctAnswers / quiz.questions.length) * 100)
    const timeSpent = startTime ? Math.round((Date.now() - startTime.getTime()) / 1000 / 60) + " minutes" : "Unknown"

    const questionResults = quiz.questions.map((question, index) => ({
      id: question.id,
      text: question.text,
      userAnswer: answers[index],
      correctAnswer: question.correctAnswer,
      isCorrect: answers[index] === question.correctAnswer,
    }))

    return {
      score,
      correctAnswers,
      timeSpent,
      questions: questionResults,
    }
  }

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

  if (showResults) {
    const results = calculateResults()
    return (
      <div className="p-6">
        <Button variant="ghost" onClick={() => router.push("/dashboard/quizzes")} className="mb-6 font-montserrat">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quizzes
        </Button>
        <QuizResults
          {...results}
          totalQuestions={quiz.questions.length}
          onRetake={handleRetake}
          onBackToQuizzes={() => router.push("/dashboard/quizzes")}
        />
      </div>
    )
  }

  if (!quizStarted) {
    return (
      <div className="p-6 space-y-6">
        <Button variant="ghost" onClick={() => router.push("/dashboard/quizzes")} className="font-montserrat">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quizzes
        </Button>

        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Badge variant="outline" className="font-open-sans">
                  {quiz.category}
                </Badge>
                <Badge variant="secondary" className={getDifficultyColor(quiz.difficulty)}>
                  {quiz.difficulty}
                </Badge>
              </div>
              <h1 className="text-4xl font-black font-montserrat text-foreground">{quiz.title}</h1>
              <p className="text-lg text-muted-foreground font-open-sans">{quiz.description}</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-center font-montserrat">Quiz Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <Clock className="h-8 w-8 text-accent mx-auto" />
                  <div>
                    <p className="font-montserrat font-semibold">{quiz.duration}</p>
                    <p className="text-sm text-muted-foreground font-open-sans">Duration</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Brain className="h-8 w-8 text-accent mx-auto" />
                  <div>
                    <p className="font-montserrat font-semibold">{quiz.totalQuestions} Questions</p>
                    <p className="text-sm text-muted-foreground font-open-sans">Multiple Choice</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Target className="h-8 w-8 text-accent mx-auto" />
                  <div>
                    <p className="font-montserrat font-semibold">Pass: 60%</p>
                    <p className="text-sm text-muted-foreground font-open-sans">Minimum Score</p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <Button onClick={handleStartQuiz} size="lg" className="font-montserrat font-semibold">
                  <Play className="mr-2 h-5 w-5" />
                  Start Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <Button variant="ghost" onClick={() => router.push("/dashboard/quizzes")} className="mb-6 font-montserrat">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Quizzes
      </Button>

      <div className="max-w-4xl mx-auto">
        <QuizQuestion
          question={quiz.questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={quiz.questions.length}
          selectedAnswer={answers[currentQuestion]}
          onAnswerSelect={handleAnswerSelect}
          onNext={handleNext}
          onPrevious={handlePrevious}
          showResult={false}
          isLast={currentQuestion === quiz.questions.length - 1}
          timeRemaining={timeRemaining}
        />
      </div>
    </div>
  )
}
