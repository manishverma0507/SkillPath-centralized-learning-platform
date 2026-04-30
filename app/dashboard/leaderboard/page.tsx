"use client"

import { useState } from "react"
import { LeaderboardCard } from "@/components/leaderboard/leaderboard-card"
import { LeaderboardStats } from "@/components/leaderboard/leaderboard-stats"
import { TopPerformers } from "@/components/leaderboard/top-performers"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Calendar, Users, Filter } from "lucide-react"

// Mock leaderboard data
const leaderboardData = [
  {
    rank: 1,
    user: {
      id: "1",
      name: "Sarah Chen",
      avatar: "/professional-woman-avatar.png",
      level: "Expert",
      streak: 45,
    },
    points: 12450,
    completedRoadmaps: 8,
    quizzesTaken: 32,
    averageScore: 94,
    rankChange: "same" as const,
  },
  {
    rank: 2,
    user: {
      id: "2",
      name: "Alex Rodriguez",
      avatar: "/professional-man-avatar.png",
      level: "Advanced",
      streak: 28,
    },
    points: 11890,
    completedRoadmaps: 7,
    quizzesTaken: 29,
    averageScore: 91,
    rankChange: "up" as const,
    rankChangeValue: 2,
  },
  {
    rank: 3,
    user: {
      id: "3",
      name: "Emma Thompson",
      avatar: "/professional-woman-avatar-2.png",
      level: "Advanced",
      streak: 21,
    },
    points: 11234,
    completedRoadmaps: 6,
    quizzesTaken: 28,
    averageScore: 89,
    rankChange: "down" as const,
    rankChangeValue: 1,
  },
  {
    rank: 4,
    user: {
      id: "4",
      name: "Michael Kim",
      avatar: "/professional-asian-man-avatar.png",
      level: "Advanced",
      streak: 19,
    },
    points: 10567,
    completedRoadmaps: 6,
    quizzesTaken: 25,
    averageScore: 87,
    rankChange: "up" as const,
    rankChangeValue: 3,
  },
  {
    rank: 5,
    user: {
      id: "5",
      name: "Lisa Wang",
      avatar: "/placeholder-uan5a.png",
      level: "Intermediate",
      streak: 15,
    },
    points: 9876,
    completedRoadmaps: 5,
    quizzesTaken: 22,
    averageScore: 85,
    rankChange: "same" as const,
  },
  {
    rank: 6,
    user: {
      id: "6",
      name: "David Johnson",
      avatar: "/professional-man-avatar-2.png",
      level: "Intermediate",
      streak: 12,
    },
    points: 9234,
    completedRoadmaps: 4,
    quizzesTaken: 20,
    averageScore: 82,
    rankChange: "down" as const,
    rankChangeValue: 2,
  },
  {
    rank: 7,
    user: {
      id: "7",
      name: "Rachel Green",
      avatar: "/placeholder-33egc.png",
      level: "Intermediate",
      streak: 8,
    },
    points: 8765,
    completedRoadmaps: 4,
    quizzesTaken: 18,
    averageScore: 80,
    rankChange: "up" as const,
    rankChangeValue: 1,
  },
  {
    rank: 8,
    user: {
      id: "8",
      name: "James Wilson",
      avatar: "/placeholder-ov129.png",
      level: "Intermediate",
      streak: 6,
    },
    points: 8234,
    completedRoadmaps: 3,
    quizzesTaken: 16,
    averageScore: 78,
    rankChange: "same" as const,
  },
  {
    rank: 9,
    user: {
      id: "9",
      name: "Maria Garcia",
      avatar: "/latina-professional-avatar.png",
      level: "Beginner",
      streak: 4,
    },
    points: 7890,
    completedRoadmaps: 3,
    quizzesTaken: 14,
    averageScore: 76,
    rankChange: "down" as const,
    rankChangeValue: 1,
  },
  {
    rank: 10,
    user: {
      id: "10",
      name: "John Doe",
      avatar: "/placeholder-j6gsp.png",
      level: "Beginner",
      streak: 7,
    },
    points: 7456,
    completedRoadmaps: 2,
    quizzesTaken: 12,
    averageScore: 74,
    rankChange: "up" as const,
    rankChangeValue: 2,
    isCurrentUser: true,
  },
]

const timeFilters = ["This Week", "This Month", "All Time"]
const categoryFilters = ["All", "Programming", "Frontend", "Backend", "Design"]

export default function LeaderboardPage() {
  const [selectedTimeFilter, setSelectedTimeFilter] = useState("This Month")
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All")

  const currentUser = leaderboardData.find((user) => user.isCurrentUser)
  const topThree = leaderboardData.slice(0, 3)
  const totalUsers = 1247
  const averagePoints = 6543

  const stats = {
    totalUsers,
    currentUserRank: currentUser?.rank || 0,
    currentUserPoints: currentUser?.points || 0,
    averagePoints,
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black font-montserrat text-foreground">Leaderboard</h1>
          <p className="text-muted-foreground font-open-sans">
            See how you rank against other learners in the community.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <span className="font-montserrat font-semibold text-foreground">Global Rankings</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium font-open-sans text-muted-foreground">Time Period:</span>
          <div className="flex gap-1">
            {timeFilters.map((filter) => (
              <Badge
                key={filter}
                variant={selectedTimeFilter === filter ? "default" : "outline"}
                className="cursor-pointer font-open-sans"
                onClick={() => setSelectedTimeFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium font-open-sans text-muted-foreground">Category:</span>
          <div className="flex gap-1">
            {categoryFilters.map((filter) => (
              <Badge
                key={filter}
                variant={selectedCategoryFilter === filter ? "default" : "outline"}
                className="cursor-pointer font-open-sans"
                onClick={() => setSelectedCategoryFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <LeaderboardStats {...stats} />

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Top Performers */}
        <div className="lg:col-span-1">
          <TopPerformers topThree={topThree} />
        </div>

        {/* Full Leaderboard */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-montserrat">
                <Users className="h-5 w-5 text-accent" />
                Full Rankings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {leaderboardData.map((user) => (
                <LeaderboardCard key={user.user.id} {...user} />
              ))}
            </CardContent>
          </Card>

          {/* Load More */}
          <div className="text-center">
            <Button variant="outline" className="font-montserrat font-semibold bg-transparent">
              Load More Rankings
            </Button>
          </div>
        </div>
      </div>

      {/* Achievement Highlights */}
      <Card>
        <CardHeader>
          <CardTitle className="font-montserrat">Recent Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <Trophy className="h-8 w-8 text-green-600" />
                <div>
                  <h3 className="font-montserrat font-semibold text-green-900 dark:text-green-100">Weekly Champion</h3>
                  <p className="text-sm text-green-700 dark:text-green-300 font-open-sans">Sarah Chen</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-montserrat font-semibold text-blue-900 dark:text-blue-100">Most Improved</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300 font-open-sans">Michael Kim (+15 ranks)</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3">
                <Calendar className="h-8 w-8 text-purple-600" />
                <div>
                  <h3 className="font-montserrat font-semibold text-purple-900 dark:text-purple-100">Longest Streak</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300 font-open-sans">Sarah Chen (45 days)</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
