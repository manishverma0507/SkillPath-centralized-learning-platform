import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface LeaderboardCardProps {
  rank: number
  user: {
    id: string
    name: string
    avatar?: string
    level: string
    streak: number
  }
  points: number
  completedRoadmaps: number
  quizzesTaken: number
  averageScore: number
  rankChange: "up" | "down" | "same"
  rankChangeValue?: number
  isCurrentUser?: boolean
}

export function LeaderboardCard({
  rank,
  user,
  points,
  completedRoadmaps,
  quizzesTaken,
  averageScore,
  rankChange,
  rankChangeValue,
  isCurrentUser = false,
}: LeaderboardCardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return (
          <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-montserrat font-bold text-muted-foreground">{rank}</span>
          </div>
        )
    }
  }

  const getRankChangeIcon = () => {
    switch (rankChange) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getRankChangeColor = () => {
    switch (rankChange) {
      case "up":
        return "text-green-600 dark:text-green-400"
      case "down":
        return "text-red-600 dark:text-red-400"
      default:
        return "text-muted-foreground"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card className={`transition-all duration-200 hover:shadow-md ${isCurrentUser ? "ring-2 ring-accent" : ""}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Rank */}
          <div className="flex flex-col items-center gap-1">
            {getRankIcon(rank)}
            {rankChangeValue && (
              <div className="flex items-center gap-1">
                {getRankChangeIcon()}
                <span className={`text-xs font-montserrat font-semibold ${getRankChangeColor()}`}>
                  {rankChangeValue}
                </span>
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3 flex-1">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="bg-accent text-accent-foreground font-montserrat font-semibold">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-montserrat font-semibold text-card-foreground truncate">{user.name}</h3>
                {isCurrentUser && (
                  <Badge variant="secondary" className="text-xs">
                    You
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1">
                <Badge variant="outline" className="text-xs font-open-sans">
                  {user.level}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span>🔥</span>
                  <span className="font-open-sans">{user.streak} day streak</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="text-right space-y-1">
            <div className="text-2xl font-black font-montserrat text-accent">{points.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground font-open-sans">points</div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-lg font-bold font-montserrat text-card-foreground">{completedRoadmaps}</div>
            <div className="text-xs text-muted-foreground font-open-sans">Roadmaps</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold font-montserrat text-card-foreground">{quizzesTaken}</div>
            <div className="text-xs text-muted-foreground font-open-sans">Quizzes</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold font-montserrat text-card-foreground">{averageScore}%</div>
            <div className="text-xs text-muted-foreground font-open-sans">Avg Score</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
