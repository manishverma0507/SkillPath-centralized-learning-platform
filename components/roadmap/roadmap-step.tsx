"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle, Clock, BookOpen, Video, FileText } from "lucide-react"

interface RoadmapStepProps {
  id: string
  title: string
  description: string
  type: "lesson" | "video" | "reading" | "practice"
  duration: string
  isCompleted: boolean
  isLocked: boolean
  order: number
  onToggleComplete: (stepId: string, completed: boolean) => void
}

export function RoadmapStep({
  id,
  title,
  description,
  type,
  duration,
  isCompleted,
  isLocked,
  order,
  onToggleComplete,
}: RoadmapStepProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return Video
      case "reading":
        return FileText
      case "practice":
        return BookOpen
      default:
        return BookOpen
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "video":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "reading":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      case "practice":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const TypeIcon = getTypeIcon(type)

  return (
    <Card className={`transition-all duration-200 ${isLocked ? "opacity-50" : "hover:shadow-md"}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          {/* Step Number & Status */}
          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-montserrat font-bold ${
                isCompleted
                  ? "bg-green-500 text-white"
                  : isLocked
                    ? "bg-muted text-muted-foreground"
                    : "bg-accent text-accent-foreground"
              }`}
            >
              {isCompleted ? <CheckCircle className="h-4 w-4" /> : order}
            </div>
            {!isLocked && (
              <Checkbox
                checked={isCompleted}
                onCheckedChange={(checked) => onToggleComplete(id, checked as boolean)}
                className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
              />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className={getTypeColor(type)}>
                <TypeIcon className="mr-1 h-3 w-3" />
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span className="font-open-sans">{duration}</span>
              </div>
            </div>

            <CardTitle
              className={`text-lg font-montserrat font-semibold cursor-pointer ${
                isLocked ? "text-muted-foreground" : "text-card-foreground"
              }`}
              onClick={() => !isLocked && setIsExpanded(!isExpanded)}
            >
              {title}
            </CardTitle>

            <p className="text-sm text-muted-foreground font-open-sans line-clamp-2">{description}</p>
          </div>
        </div>
      </CardHeader>

      {isExpanded && !isLocked && (
        <CardContent className="pt-0">
          <div className="space-y-4 border-t border-border pt-4">
            <div className="prose prose-sm max-w-none">
              <p className="font-open-sans text-card-foreground">
                This step covers the fundamental concepts you need to understand. You'll learn through interactive
                examples and practical exercises that reinforce the key concepts.
              </p>
            </div>

            <div className="flex gap-2">
              <Button size="sm" className="font-montserrat font-semibold" disabled={isCompleted}>
                {isCompleted ? "Completed" : "Start Step"}
              </Button>
              {isCompleted && (
                <Button variant="outline" size="sm" className="font-montserrat bg-transparent">
                  Review
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
