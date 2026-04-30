"use client"

import { useState, useRef, useEffect } from "react"
import { ChatMessage } from "@/components/chat/chat-message"
import { ChatInput } from "@/components/chat/chat-input"
import { SuggestedQuestions } from "@/components/chat/suggested-questions"
import { ChatHistory } from "@/components/chat/chat-history"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

interface ChatSession {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
  messageCount: number
  messages: Message[]
}

// Mock chat sessions
const mockSessions: ChatSession[] = [
  {
    id: "1",
    title: "React Hooks Questions",
    lastMessage: "Great! Let me know if you have any other questions about React hooks.",
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    messageCount: 8,
    messages: [
      {
        id: "1",
        content: "Can you explain how useEffect works in React?",
        role: "user",
        timestamp: new Date(Date.now() - 86400000),
      },
      {
        id: "2",
        content:
          "useEffect is a React Hook that lets you perform side effects in functional components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined in React class components.\n\nHere's the basic syntax:\n```javascript\nuseEffect(() => {\n  // Side effect code here\n}, [dependencies]);\n```\n\nThe first argument is a function that contains the side effect code. The second argument is an optional dependency array that determines when the effect should run.",
        role: "assistant",
        timestamp: new Date(Date.now() - 86400000 + 30000),
      },
    ],
  },
  {
    id: "2",
    title: "JavaScript Fundamentals",
    lastMessage: "These concepts will help you build a strong foundation in JavaScript!",
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    messageCount: 12,
    messages: [],
  },
]

export default function ChatPage() {
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null)
  const [sessions, setSessions] = useState<ChatSession[]>(mockSessions)
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [currentSession?.messages])

  const handleSendMessage = async (content: string) => {
    if (!currentSession) {
      // Create new session if none exists
      const newSession: ChatSession = {
        id: Date.now().toString(),
        title: content.slice(0, 50) + (content.length > 50 ? "..." : ""),
        lastMessage: content,
        timestamp: new Date(),
        messageCount: 1,
        messages: [
          {
            id: Date.now().toString(),
            content,
            role: "user",
            timestamp: new Date(),
          },
        ],
      }
      setCurrentSession(newSession)
      setSessions((prev) => [newSession, ...prev])
    } else {
      // Add message to current session
      const userMessage: Message = {
        id: Date.now().toString(),
        content,
        role: "user",
        timestamp: new Date(),
      }

      const updatedSession = {
        ...currentSession,
        messages: [...currentSession.messages, userMessage],
        lastMessage: content,
        timestamp: new Date(),
        messageCount: currentSession.messageCount + 1,
      }

      setCurrentSession(updatedSession)
      setSessions((prev) => prev.map((s) => (s.id === currentSession.id ? updatedSession : s)))
    }

    setIsLoading(true)

    // Simulate AI response
    setTimeout(
      () => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: generateAIResponse(content),
          role: "assistant",
          timestamp: new Date(),
        }

        setCurrentSession((prev) => {
          if (!prev) return null
          const updated = {
            ...prev,
            messages: [...prev.messages, aiResponse],
            lastMessage: aiResponse.content,
            timestamp: new Date(),
            messageCount: prev.messageCount + 1,
          }
          setSessions((sessions) => sessions.map((s) => (s.id === prev.id ? updated : s)))
          return updated
        })

        setIsLoading(false)
      },
      1000 + Math.random() * 2000,
    ) // Random delay between 1-3 seconds
  }

  const generateAIResponse = (userMessage: string): string => {
    // Simple mock AI responses based on keywords
    const message = userMessage.toLowerCase()

    if (message.includes("react") || message.includes("hook")) {
      return "React is a powerful JavaScript library for building user interfaces. React Hooks like useState and useEffect allow you to use state and lifecycle features in functional components. Would you like me to explain any specific React concept in more detail?"
    }

    if (message.includes("javascript") || message.includes("js")) {
      return "JavaScript is a versatile programming language that's essential for web development. It handles everything from DOM manipulation to server-side programming with Node.js. What specific JavaScript topic would you like to explore?"
    }

    if (message.includes("learn") || message.includes("study")) {
      return "Great question about learning! I recommend starting with the fundamentals and building projects to reinforce your knowledge. Consistent practice and hands-on coding are key to mastering programming. What specific area would you like to focus on?"
    }

    if (message.includes("career") || message.includes("job")) {
      return "For a successful programming career, focus on building a strong portfolio, contributing to open source projects, and staying updated with industry trends. Networking and continuous learning are also crucial. What aspect of career development interests you most?"
    }

    // Default response
    return "That's an interesting question! I'm here to help you with your learning journey. Whether you need help with programming concepts, study strategies, or career advice, feel free to ask. Could you provide more details about what you'd like to know?"
  }

  const handleQuestionSelect = (question: string) => {
    handleSendMessage(question)
  }

  const handleSessionSelect = (sessionId: string) => {
    const session = sessions.find((s) => s.id === sessionId)
    if (session) {
      setCurrentSession(session)
    }
  }

  const handleSessionDelete = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId))
    if (currentSession?.id === sessionId) {
      setCurrentSession(null)
    }
  }

  const handleNewSession = () => {
    setCurrentSession(null)
  }

  return (
    <div className="p-6 h-[calc(100vh-2rem)]">
      <div className="grid gap-6 lg:grid-cols-4 h-full">
        {/* Chat History Sidebar */}
        <div className="lg:col-span-1">
          <ChatHistory
            sessions={sessions}
            currentSessionId={currentSession?.id}
            onSessionSelect={handleSessionSelect}
            onSessionDelete={handleSessionDelete}
            onNewSession={handleNewSession}
          />
        </div>

        {/* Main Chat Area */}
        <div className="lg:col-span-3">
          <Card className="h-full flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-border">
              <h1 className="text-2xl font-bold font-montserrat text-foreground">AI Learning Assistant</h1>
              <p className="text-sm text-muted-foreground font-open-sans">
                Get personalized help with your learning journey
              </p>
            </div>

            {/* Messages Area */}
            <div className="flex-1 flex flex-col min-h-0">
              <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                {!currentSession ? (
                  <SuggestedQuestions onQuestionSelect={handleQuestionSelect} />
                ) : (
                  <div className="space-y-6">
                    {currentSession.messages.map((message, index) => (
                      <ChatMessage
                        key={message.id}
                        message={message}
                        isLast={index === currentSession.messages.length - 1}
                      />
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="flex items-center gap-2 p-4 bg-muted rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                          </div>
                          <span className="text-sm text-muted-foreground font-open-sans">AI is thinking...</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </ScrollArea>

              {/* Chat Input */}
              <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
