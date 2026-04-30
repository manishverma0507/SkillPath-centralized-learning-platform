"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsCard } from "@/components/settings/settings-card"
import { ThemeToggle } from "@/components/settings/theme-toggle"
import { Bell, Shield, Save } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
    location: "",
    website: "",
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    achievementAlerts: true,
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    showProgress: true,
    showCertificates: true,
  })

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile")
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    } else {
      setProfile({
        name: "John Doe",
        email: "john.doe@example.com",
        bio: "Passionate learner exploring new technologies and skills.",
        location: "New York, USA",
        website: "https://johndoe.dev",
      })
    }

    const savedNotifications = localStorage.getItem("notificationSettings")
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications))
    }

    const savedPrivacy = localStorage.getItem("privacySettings")
    if (savedPrivacy) {
      setPrivacy(JSON.parse(savedPrivacy))
    }
  }, [])

  const handleSaveProfile = () => {
    try {
      localStorage.setItem("userProfile", JSON.stringify(profile))

      const currentUser = localStorage.getItem("currentUser")
      if (currentUser) {
        const userData = JSON.parse(currentUser)
        userData.name = profile.name
        userData.email = profile.email
        localStorage.setItem("currentUser", JSON.stringify(userData))
      }

      window.dispatchEvent(new CustomEvent("profileUpdated"))

      console.log("[v0] Profile saved successfully:", profile)

      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      })
    } catch (error) {
      console.error("[v0] Error saving profile:", error)
      toast({
        title: "Error",
        description: "Failed to save profile. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSaveNotifications = () => {
    try {
      localStorage.setItem("notificationSettings", JSON.stringify(notifications))
      console.log("[v0] Notifications saved successfully:", notifications)

      toast({
        title: "Notification Settings Updated",
        description: "Your notification preferences have been saved.",
      })
    } catch (error) {
      console.error("[v0] Error saving notifications:", error)
      toast({
        title: "Error",
        description: "Failed to save notification settings. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSavePrivacy = () => {
    try {
      localStorage.setItem("privacySettings", JSON.stringify(privacy))
      console.log("[v0] Privacy settings saved successfully:", privacy)

      toast({
        title: "Privacy Settings Updated",
        description: "Your privacy settings have been updated.",
      })
    } catch (error) {
      console.error("[v0] Error saving privacy settings:", error)
      toast({
        title: "Error",
        description: "Failed to save privacy settings. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
      </div>

      {/* Profile Settings */}
      <SettingsCard title="Profile Information" description="Update your personal information and profile details.">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              rows={3}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={profile.website}
                onChange={(e) => setProfile({ ...profile, website: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleSaveProfile} className="w-full md:w-auto">
            <Save className="w-4 h-4 mr-2" />
            Save Profile
          </Button>
        </div>
      </SettingsCard>

      {/* Appearance Settings */}
      <SettingsCard title="Appearance" description="Customize the look and feel of your dashboard.">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Theme</Label>
              <p className="text-sm text-muted-foreground">Choose your preferred theme or use system setting.</p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </SettingsCard>

      {/* Notification Settings */}
      <SettingsCard title="Notifications" description="Configure how you want to receive notifications.">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive notifications via email</p>
            </div>
            <Switch
              checked={notifications.emailNotifications}
              onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Push Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
            </div>
            <Switch
              checked={notifications.pushNotifications}
              onCheckedChange={(checked) => setNotifications({ ...notifications, pushNotifications: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Weekly Digest</Label>
              <p className="text-sm text-muted-foreground">Get a weekly summary of your progress</p>
            </div>
            <Switch
              checked={notifications.weeklyDigest}
              onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyDigest: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Achievement Alerts</Label>
              <p className="text-sm text-muted-foreground">Get notified when you earn new achievements</p>
            </div>
            <Switch
              checked={notifications.achievementAlerts}
              onCheckedChange={(checked) => setNotifications({ ...notifications, achievementAlerts: checked })}
            />
          </div>
          <Button onClick={handleSaveNotifications} className="w-full md:w-auto">
            <Bell className="w-4 h-4 mr-2" />
            Save Notifications
          </Button>
        </div>
      </SettingsCard>

      {/* Privacy Settings */}
      <SettingsCard title="Privacy & Security" description="Control your privacy settings and account security.">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Profile Visibility</Label>
            <Select
              value={privacy.profileVisibility}
              onValueChange={(value) => setPrivacy({ ...privacy, profileVisibility: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="friends">Friends Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Show Progress</Label>
              <p className="text-sm text-muted-foreground">Allow others to see your learning progress</p>
            </div>
            <Switch
              checked={privacy.showProgress}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showProgress: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Show Certificates</Label>
              <p className="text-sm text-muted-foreground">Display your earned certificates on your profile</p>
            </div>
            <Switch
              checked={privacy.showCertificates}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showCertificates: checked })}
            />
          </div>
          <Button onClick={handleSavePrivacy} className="w-full md:w-auto">
            <Shield className="w-4 h-4 mr-2" />
            Save Privacy Settings
          </Button>
        </div>
      </SettingsCard>
    </div>
  )
}
