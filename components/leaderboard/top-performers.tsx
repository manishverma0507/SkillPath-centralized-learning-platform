import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Crown } from "lucide-react"

interface TopPerformersProps {
  topThree: Array<{
    rank: number
    user: {
      id: string
      name: string
      avatar?: string
      level: string
    }
    points: number
    completedRoadmaps: number
  }>
}

export function TopPerformers({ topThree }: TopPerformersProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-8 w-8 text-yellow-500" />
      case 2:
        return <Medal className="h-8 w-8 text-gray-400" />
      case 3:
        return <Award className="h-8 w-8 text-amber-600" />
      default:
        return <Trophy className="h-8 w-8 text-muted-foreground" />
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800"
      case 2:
        return "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-gray-200 dark:border-gray-800"
      case 3:
        return "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800"
      default:
        return "bg-card border-border"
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-montserrat">
          <Trophy className="h-5 w-5 text-yellow-500" />
          Top Performers
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topThree.map((performer) => (
          <div
            key={performer.user.id}
            className={`p-4 rounded-lg border-2 ${getRankBg(performer.rank)} transition-all duration-200`}
          >
            <div className="flex items-center gap-4">
              {/* Rank Icon */}
              <div className="flex-shrink-0">{getRankIcon(performer.rank)}</div>

              {/* User Info */}
              <div className="flex items-center gap-3 flex-1">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={performer.user.avatar || "/placeholder.svg"} alt={performer.user.name} />
                  <AvatarFallback className="bg-accent text-accent-foreground font-montserrat font-semibold">
                    {getInitials(performer.user.name)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <h3 className="font-montserrat font-bold text-card-foreground truncate">{performer.user.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs font-open-sans">
                      {performer.user.level}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-open-sans">
                      {performer.completedRoadmaps} roadmaps completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <div className="text-xl font-black font-montserrat text-accent">
                  {performer.points.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground font-open-sans">points</div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
