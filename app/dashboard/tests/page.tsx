"use client"

import { useState } from "react"
import { TestCard } from "@/components/test/test-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, BookOpen, Trophy, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data for tests
const mockTests = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics including variables, functions, and control structures.",
    duration: 30,
    questions: 20,
    difficulty: "Easy" as const,
    category: "Programming",
    attempts: 156,
    bestScore: 85,
    isCompleted: true,
  },
  {
    id: "2",
    title: "React Advanced Concepts",
    description: "Advanced React topics including hooks, context, performance optimization, and testing.",
    duration: 45,
    questions: 25,
    difficulty: "Hard" as const,
    category: "Frontend",
    attempts: 89,
    bestScore: 92,
    isCompleted: true,
  },
  {
    id: "3",
    title: "Node.js Backend Development",
    description: "Server-side development with Node.js, Express, databases, and API design.",
    duration: 60,
    questions: 30,
    difficulty: "Medium" as const,
    category: "Backend",
    attempts: 234,
    isCompleted: false,
  },
  {
    id: "4",
    title: "Database Design & SQL",
    description: "Database concepts, SQL queries, normalization, and performance optimization.",
    duration: 40,
    questions: 22,
    difficulty: "Medium" as const,
    category: "Database",
    attempts: 178,
    bestScore: 78,
    isCompleted: true,
  },
  {
    id: "5",
    title: "System Design Fundamentals",
    description: "Learn about scalability, load balancing, caching, and distributed systems.",
    duration: 90,
    questions: 35,
    difficulty: "Hard" as const,
    category: "System Design",
    attempts: 67,
    isCompleted: false,
  },
  {
    id: "6",
    title: "CSS & Responsive Design",
    description: "Modern CSS techniques, Flexbox, Grid, animations, and responsive design principles.",
    duration: 35,
    questions: 18,
    difficulty: "Easy" as const,
    category: "Frontend",
    attempts: 298,
    bestScore: 94,
    isCompleted: true,
  },
]

export default function TestsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")

  const categories = ["all", ...Array.from(new Set(mockTests.map((test) => test.category)))]
  const difficulties = ["all", "Easy", "Medium", "Hard"]

  const filteredTests = mockTests.filter((test) => {
    const matchesSearch =
      test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || test.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || test.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const completedTests = mockTests.filter((test) => test.isCompleted).length
  const totalAttempts = mockTests.reduce((sum, test) => sum + test.attempts, 0)
  const averageScore =
    mockTests.filter((test) => test.bestScore).reduce((sum, test) => sum + (test.bestScore || 0), 0) /
    mockTests.filter((test) => test.bestScore).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mock Tests</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Test your knowledge with comprehensive mock tests and track your progress.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTests}</div>
            <p className="text-xs text-muted-foreground">out of {mockTests.length} available tests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Attempts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAttempts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">across all tests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(averageScore)}%</div>
            <p className="text-xs text-muted-foreground">from completed tests</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search tests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty} value={difficulty}>
                    {difficulty === "all" ? "All Levels" : difficulty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTests.map((test) => (
          <TestCard key={test.id} {...test} />
        ))}
      </div>

      {filteredTests.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tests found</h3>
          <p className="text-gray-600 dark:text-gray-400">Try adjusting your search criteria or filters.</p>
        </div>
      )}
    </div>
  )
}
