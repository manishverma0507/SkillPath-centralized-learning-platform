import { StatsCard } from "@/components/dashboard/stats-card"
import { ProgressCard } from "@/components/dashboard/progress-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { BookOpen, Target, Trophy, Award, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black font-montserrat text-foreground">Dashboard</h1>
        <p className="text-muted-foreground font-open-sans">Welcome back! Here's your learning progress overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Roadmaps"
          value={3}
          description="Currently in progress"
          icon={BookOpen}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Quizzes Completed"
          value={24}
          description="This month"
          icon={Target}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Current Rank"
          value="#12"
          description="Out of 1,247 students"
          icon={Trophy}
          trend={{ value: 3, isPositive: true }}
        />
        <StatsCard title="Certificates Earned" value={5} description="Total achievements" icon={Award} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-montserrat text-foreground">Your Progress</h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground font-open-sans">
            <TrendingUp className="h-4 w-4" />
            <span>Overall progress: 68%</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ProgressCard
            title="React Development"
            progress={85}
            totalSteps={15}
            completedSteps={13}
            category="Frontend"
            difficulty="Intermediate"
          />
          <ProgressCard
            title="JavaScript Fundamentals"
            progress={100}
            totalSteps={20}
            completedSteps={20}
            category="Programming"
            difficulty="Beginner"
          />
          <ProgressCard
            title="Node.js Backend"
            progress={45}
            totalSteps={18}
            completedSteps={8}
            category="Backend"
            difficulty="Advanced"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold font-montserrat text-foreground">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 text-left rounded-lg border border-border hover:bg-accent/10 transition-colors">
              <div className="font-medium font-montserrat text-sm">Continue Learning</div>
              <div className="text-xs text-muted-foreground font-open-sans">Resume React Development</div>
            </button>
            <button className="w-full p-3 text-left rounded-lg border border-border hover:bg-accent/10 transition-colors">
              <div className="font-medium font-montserrat text-sm">Take a Quiz</div>
              <div className="text-xs text-muted-foreground font-open-sans">Test your JavaScript knowledge</div>
            </button>
            <button className="w-full p-3 text-left rounded-lg border border-border hover:bg-accent/10 transition-colors">
              <div className="font-medium font-montserrat text-sm">View Leaderboard</div>
              <div className="text-xs text-muted-foreground font-open-sans">See your ranking</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
