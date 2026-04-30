import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, Target, TrendingUp } from "lucide-react"

interface LeaderboardStatsProps {
  totalUsers: number
  currentUserRank: number
  currentUserPoints: number
  averagePoints: number
}

export function LeaderboardStats({
  totalUsers,
  currentUserRank,
  currentUserPoints,
  averagePoints,
}: LeaderboardStatsProps) {
  const percentile = Math.round(((totalUsers - currentUserRank + 1) / totalUsers) * 100)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Your Rank</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">#{currentUserRank}</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">Top {percentile}% of learners</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Your Points</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">
            {currentUserPoints.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">
            {currentUserPoints > averagePoints ? "Above" : "Below"} average
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Total Learners</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">{totalUsers.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">Active this month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Average Points</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">
            {averagePoints.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">Community average</p>
        </CardContent>
      </Card>
    </div>
  )
}
