import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Target, Trophy, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black font-montserrat text-primary mb-4">SkillPath</h1>
          <p className="text-xl text-muted-foreground font-open-sans mb-8 max-w-2xl mx-auto">
            Track your learning journey, complete roadmaps, take quizzes, and earn certificates. Your path to mastery
            starts here.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="font-montserrat font-semibold">
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-montserrat font-semibold bg-transparent">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center">
            <CardHeader>
              <BookOpen className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="font-montserrat">Learning Roadmaps</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-open-sans">
                Follow structured learning paths with progress tracking and milestone achievements.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Target className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="font-montserrat">Quizzes & Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-open-sans">
                Test your knowledge with interactive quizzes and comprehensive mock tests.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="font-montserrat">Certificates</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-open-sans">
                Earn certificates upon completing roadmaps and passing assessments.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="font-montserrat">Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-open-sans">
                Compete with peers and track your ranking on the global leaderboard.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
