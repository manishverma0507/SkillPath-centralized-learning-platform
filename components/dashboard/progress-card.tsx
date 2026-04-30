import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface ProgressCardProps {
  title: string
  progress: number
  totalSteps: number
  completedSteps: number
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
}

export function ProgressCard({ title, progress, totalSteps, completedSteps, category, difficulty }: ProgressCardProps) {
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

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-montserrat font-semibold">{title}</CardTitle>
            <p className="text-sm text-muted-foreground font-open-sans">{category}</p>
          </div>
          <Badge variant="secondary" className={getDifficultyColor(difficulty)}>
            {difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-open-sans text-muted-foreground">Progress</span>
            <span className="font-montserrat font-semibold text-card-foreground">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-open-sans text-muted-foreground">
            {completedSteps} of {totalSteps} steps completed
          </span>
          {progress === 100 && (
            <Badge variant="default" className="bg-green-500 hover:bg-green-600">
              Completed
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
