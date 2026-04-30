"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, BookOpen, Play, Trash2 } from "lucide-react"
import Link from "next/link"

interface RoadmapCardProps {
  id: string
  title: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  totalSteps: number
  completedSteps: number
  enrolledUsers: number
  isEnrolled: boolean
  progress: number
  isCustom?: boolean
  steps?: string[]
  tools?: string[]
  onDelete?: () => void
}

export function RoadmapCard({
  id,
  title,
  description,
  category,
  difficulty,
  duration,
  totalSteps,
  completedSteps,
  enrolledUsers,
  isEnrolled,
  progress,
  isCustom,
  steps,
  tools,
  onDelete,
}: RoadmapCardProps) {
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
    <Card className="hover:shadow-lg transition-all duration-200 border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs font-open-sans">
                {category}
              </Badge>
              <Badge variant="secondary" className={getDifficultyColor(difficulty)}>
                {difficulty}
              </Badge>
              {isCustom && (
                <Badge variant="default" className="text-xs font-open-sans bg-primary">
                  Custom
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl font-montserrat font-bold text-card-foreground">{title}</CardTitle>
          </div>
          {isCustom && onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault()
                onDelete()
              }}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground font-open-sans line-clamp-2">{description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span className="font-open-sans">{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span className="font-open-sans">{totalSteps} steps</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span className="font-open-sans">{enrolledUsers}</span>
          </div>
        </div>

        {tools && tools.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium font-open-sans text-muted-foreground">Key Tools & Technologies:</p>
            <div className="flex flex-wrap gap-1">
              {tools.slice(0, 4).map((tool, index) => (
                <Badge key={index} variant="outline" className="text-xs font-open-sans">
                  {tool}
                </Badge>
              ))}
              {tools.length > 4 && (
                <Badge variant="outline" className="text-xs font-open-sans">
                  +{tools.length - 4} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Progress (if enrolled) */}
        {isEnrolled && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-open-sans text-muted-foreground">Progress</span>
              <span className="font-montserrat font-semibold text-card-foreground">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground font-open-sans">
              {completedSteps} of {totalSteps} steps completed
            </p>
          </div>
        )}

        {/* Action Button */}
        <Button asChild className="w-full font-montserrat font-semibold">
          <Link href={`/dashboard/roadmaps/${id}`}>
            <Play className="mr-2 h-4 w-4" />
            {isEnrolled ? "Continue Learning" : "Start Roadmap"}
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
