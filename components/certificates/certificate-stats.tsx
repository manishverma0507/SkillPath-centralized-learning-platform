import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Trophy, Target, TrendingUp } from "lucide-react"

interface CertificateStatsProps {
  totalEarned: number
  inProgress: number
  totalAvailable: number
  completionRate: number
}

export function CertificateStats({ totalEarned, inProgress, totalAvailable, completionRate }: CertificateStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">
            Certificates Earned
          </CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">{totalEarned}</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">
            {totalEarned > 0 ? "Great achievements!" : "Start earning certificates"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">In Progress</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">{inProgress}</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">
            {inProgress > 0 ? "Keep going!" : "Start a new journey"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Total Available</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">{totalAvailable}</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">Certificates to unlock</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-open-sans text-muted-foreground">Completion Rate</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-montserrat text-card-foreground">{completionRate}%</div>
          <p className="text-xs text-muted-foreground font-open-sans mt-1">
            {completionRate >= 50 ? "Excellent progress!" : "Room for improvement"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
