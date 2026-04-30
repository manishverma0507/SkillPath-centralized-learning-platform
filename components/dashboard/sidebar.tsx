"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  Map,
  Brain,
  FileText,
  Trophy,
  Award,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Roadmaps", href: "/dashboard/roadmaps", icon: Map },
  { name: "Quizzes", href: "/dashboard/quizzes", icon: Brain },
  { name: "Mock Tests", href: "/dashboard/tests", icon: FileText },
  { name: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy },
  { name: "Certificates", href: "/dashboard/certificates", icon: Award },
  { name: "AI Chatbot", href: "/dashboard/chat", icon: MessageCircle },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [userProfile, setUserProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
  })

  useEffect(() => {
    const loadUserProfile = () => {
      const savedProfile = localStorage.getItem("userProfile")
      if (savedProfile) {
        const profile = JSON.parse(savedProfile)
        setUserProfile({
          name: profile.name || "John Doe",
          email: profile.email || "john.doe@example.com",
        })
      }
    }

    loadUserProfile()

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "userProfile") {
        loadUserProfile()
      }
    }

    window.addEventListener("storage", handleStorageChange)

    const handleProfileUpdate = () => {
      loadUserProfile()
    }

    window.addEventListener("profileUpdated", handleProfileUpdate)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("profileUpdated", handleProfileUpdate)
    }
  }, [])

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-sidebar-accent flex items-center justify-center">
            <span className="text-sidebar-accent-foreground font-montserrat font-black text-lg">S</span>
          </div>
          <span className="font-montserrat font-bold text-sidebar-foreground">SkillPath</span>
        </Link>
      </div>

      {/* User Profile */}
      <div className="border-b border-sidebar-border p-6">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/generic-user-avatar.png" alt="User" />
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground font-montserrat font-semibold">
              {getUserInitials(userProfile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-sidebar-foreground font-montserrat truncate">{userProfile.name}</p>
            <p className="text-xs text-sidebar-foreground/70 font-open-sans truncate">Student</p>
          </div>
        </div>

        {/* Streak Counter */}
        <div className="mt-4 p-3 bg-sidebar-accent/10 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-open-sans text-sidebar-foreground">Learning Streak</span>
            <div className="flex items-center space-x-1">
              <span className="text-lg">🔥</span>
              <span className="font-montserrat font-bold text-sidebar-accent">7 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-open-sans transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/10 hover:text-sidebar-foreground",
                )}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Logout */}
      <div className="border-t border-sidebar-border p-3">
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent/10 font-open-sans"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Desktop sidebar */}
      <div className={cn("hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0", className)}>{sidebarContent}</div>

      {/* Mobile sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 z-50">{sidebarContent}</div>
        </div>
      )}
    </>
  )
}
