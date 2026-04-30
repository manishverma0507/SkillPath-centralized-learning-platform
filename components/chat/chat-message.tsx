"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, ThumbsUp, ThumbsDown, Bot, User } from "lucide-react"
import { useState } from "react"

interface ChatMessageProps {
  message: {
    id: string
    content: string
    role: "user" | "assistant"
    timestamp: Date
  }
  isLast?: boolean
}

export function ChatMessage({ message, isLast = false }: ChatMessageProps) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFeedback = (type: "up" | "down") => {
    setFeedback(feedback === type ? null : type)
  }

  const isUser = message.role === "user"

  return (
    <div className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"} group`}>
      {!isUser && (
        <Avatar className="h-8 w-8 mt-1">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <Bot className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`max-w-[80%] ${isUser ? "order-first" : ""}`}>
        <Card className={`${isUser ? "bg-accent text-accent-foreground" : "bg-card"}`}>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="font-open-sans leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>

              {/* Message Actions (for assistant messages only) */}
              {!isUser && (
                <div className="flex items-center gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" onClick={handleCopy} className="h-6 px-2 text-xs hover:bg-muted">
                    <Copy className="h-3 w-3 mr-1" />
                    {copied ? "Copied!" : "Copy"}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleFeedback("up")}
                    className={`h-6 px-2 text-xs hover:bg-muted ${
                      feedback === "up" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" : ""
                    }`}
                  >
                    <ThumbsUp className="h-3 w-3" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleFeedback("down")}
                    className={`h-6 px-2 text-xs hover:bg-muted ${
                      feedback === "down" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" : ""
                    }`}
                  >
                    <ThumbsDown className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
          {isUser && (
            <Avatar className="h-4 w-4">
              <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                <User className="h-2 w-2" />
              </AvatarFallback>
            </Avatar>
          )}
          <span className="font-open-sans">
            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>

      {isUser && (
        <Avatar className="h-8 w-8 mt-1">
          <AvatarImage src="/generic-user-avatar.png" alt="You" />
          <AvatarFallback className="bg-accent text-accent-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}
