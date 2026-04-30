"use client"

import { useState } from "react"
import { QuizCard } from "@/components/quiz/quiz-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Filter } from "lucide-react"

const quizzes = [
  {
    id: "javascript-basics",
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics including variables, functions, and control structures.",
    category: "Programming",
    difficulty: "Beginner" as const,
    duration: "15 min",
    totalQuestions: 20,
    attempts: 2,
    bestScore: 85,
    averageScore: 72,
    participants: 1247,
    isCompleted: true,
  },
  {
    id: "react-hooks",
    title: "React Hooks Deep Dive",
    description: "Advanced quiz covering useState, useEffect, useContext, and custom hooks in React.",
    category: "Frontend",
    difficulty: "Advanced" as const,
    duration: "25 min",
    totalQuestions: 15,
    attempts: 1,
    bestScore: 73,
    averageScore: 68,
    participants: 892,
    isCompleted: true,
  },
  {
    id: "css-flexbox",
    title: "CSS Flexbox Mastery",
    description: "Master CSS Flexbox layout with practical questions and real-world scenarios.",
    category: "Frontend",
    difficulty: "Intermediate" as const,
    duration: "20 min",
    totalQuestions: 18,
    attempts: 0,
    averageScore: 75,
    participants: 654,
    isCompleted: false,
  },
  {
    id: "nodejs-express",
    title: "Node.js & Express Fundamentals",
    description: "Test your backend development skills with Node.js and Express framework.",
    category: "Backend",
    difficulty: "Intermediate" as const,
    duration: "30 min",
    totalQuestions: 25,
    attempts: 0,
    averageScore: 69,
    participants: 543,
    isCompleted: false,
  },
  {
    id: "algorithms-basics",
    title: "Data Structures & Algorithms",
    description: "Challenge yourself with fundamental algorithms and data structure concepts.",
    category: "Computer Science",
    difficulty: "Advanced" as const,
    duration: "45 min",
    totalQuestions: 30,
    attempts: 0,
    averageScore: 58,
    participants: 321,
    isCompleted: false,
  },
  {
    id: "web-security",
    title: "Web Security Essentials",
    description: "Learn about common web vulnerabilities and security best practices.",
    category: "Security",
    difficulty: "Intermediate" as const,
    duration: "35 min",
    totalQuestions: 22,
    attempts: 0,
    averageScore: 71,
    participants: 456,
    isCompleted: false,
  },
]

const categories = ["All", "Programming", "Frontend", "Backend", "Computer Science", "Security"]
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"]

export default function QuizzesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [showCompletedOnly, setShowCompletedOnly] = useState(false)

  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch =
      quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || quiz.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "All" || quiz.difficulty === selectedDifficulty
    const matchesCompletion = !showCompletedOnly || quiz.isCompleted

    return matchesSearch && matchesCategory && matchesDifficulty && matchesCompletion
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black font-montserrat text-foreground">Quizzes</h1>
          <p className="text-muted-foreground font-open-sans">
            Test your knowledge and track your learning progress with interactive quizzes.
          </p>
        </div>
        <Button className="font-montserrat font-semibold">
          <Plus className="mr-2 h-4 w-4" />
          Create Quiz
        </Button>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search quizzes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-open-sans"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Category:</span>
            <div className="flex gap-1">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Difficulty:</span>
            <div className="flex gap-1">
              {difficulties.map((difficulty) => (
                <Badge
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedDifficulty(difficulty)}
                >
                  {difficulty}
                </Badge>
              ))}
            </div>
          </div>

          {/* Completed Only */}
          <Badge
            variant={showCompletedOnly ? "default" : "outline"}
            className="cursor-pointer font-open-sans"
            onClick={() => setShowCompletedOnly(!showCompletedOnly)}
          >
            Completed Only
          </Badge>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-open-sans">
          Showing {filteredQuizzes.length} of {quizzes.length} quizzes
        </p>
      </div>

      {/* Quizzes Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredQuizzes.map((quiz) => (
          <QuizCard key={quiz.id} {...quiz} />
        ))}
      </div>

      {filteredQuizzes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground font-open-sans">No quizzes found matching your criteria.</p>
          <Button
            variant="outline"
            className="mt-4 font-montserrat bg-transparent"
            onClick={() => {
              setSearchQuery("")
              setSelectedCategory("All")
              setSelectedDifficulty("All")
              setShowCompletedOnly(false)
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
