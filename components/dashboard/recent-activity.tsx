import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Trophy, Brain, Award } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "completion",
    title: "Completed React Fundamentals",
    description: "Finished all 12 lessons in the React roadmap",
    time: "2 hours ago",
    icon: CheckCircle,
    iconColor: "text-green-500",
  },
  {
    id: 2,
    type: "quiz",
    title: "JavaScript Quiz Completed",
    description: "Scored 85% on Advanced JavaScript concepts",
    time: "1 day ago",
    icon: Brain,
    iconColor: "text-blue-500",
  },
  {
    id: 3,
    type: "achievement",
    title: "7-Day Streak Achievement",
    description: "Maintained learning streak for a week",
    time: "2 days ago",
    icon: Trophy,
    iconColor: "text-yellow-500",
  },
  {
    id: 4,
    type: "certificate",
    title: "Frontend Development Certificate",
    description: "Earned certificate for completing the frontend track",
    time: "3 days ago",
    icon: Award,
    iconColor: "text-purple-500",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-montserrat">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`p-2 rounded-full bg-muted ${activity.iconColor}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium font-montserrat">{activity.title}</p>
              <p className="text-xs text-muted-foreground font-open-sans">{activity.description}</p>
              <p className="text-xs text-muted-foreground font-open-sans">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
