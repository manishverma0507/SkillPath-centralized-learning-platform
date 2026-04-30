"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, BookOpen, Brain, Trophy, HelpCircle } from "lucide-react"

interface SuggestedQuestionsProps {
  onQuestionSelect: (question: string) => void
}

const suggestedQuestions = [
  {
    category: "Learning Path",
    icon: BookOpen,
    questions: [
      "What should I learn next in my React journey?",
      "How do I choose between frontend and backend development?",
      "What are the most important programming concepts for beginners?",
    ],
  },
  {
    category: "Study Tips",
    icon: Brain,
    questions: [
      "How can I improve my coding problem-solving skills?",
      "What's the best way to practice JavaScript?",
      "How do I stay motivated while learning to code?",
    ],
  },
  {
    category: "Career Advice",
    icon: Trophy,
    questions: [
      "What skills do employers look for in junior developers?",
      "How do I build a strong programming portfolio?",
      "What are the current trends in web development?",
    ],
  },
  {
    category: "Technical Help",
    icon: HelpCircle,
    questions: [
      "Can you explain the difference between let, const, and var?",
      "How do React hooks work?",
      "What is the difference between SQL and NoSQL databases?",
    ],
  },
]

export function SuggestedQuestions({ onQuestionSelect }: SuggestedQuestionsProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <MessageCircle className="h-12 w-12 text-accent mx-auto" />
        <h2 className="text-2xl font-bold font-montserrat text-foreground">AI Learning Assistant</h2>
        <p className="text-muted-foreground font-open-sans">
          Get personalized help with your learning journey. Ask me anything!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {suggestedQuestions.map((category) => (
          <Card key={category.category}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-montserrat">
                <category.icon className="h-5 w-5 text-accent" />
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {category.questions.map((question, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-3 font-open-sans text-sm hover:bg-accent/10"
                  onClick={() => onQuestionSelect(question)}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
