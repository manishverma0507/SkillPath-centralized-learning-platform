"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, X } from "lucide-react"
import { toast } from "sonner"

interface CreateRoadmapModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onRoadmapCreated?: () => void
}

export function CreateRoadmapModal({ open, onOpenChange, onRoadmapCreated }: CreateRoadmapModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    duration: "",
    steps: [] as string[],
    tools: [] as string[],
  })
  const [currentStep, setCurrentStep] = useState("")
  const [currentTool, setCurrentTool] = useState("")

  const categories = [
    "Frontend",
    "Backend",
    "Programming Languages",
    "Competitive Exams",
    "Design",
    "Computer Science",
    "Data Science",
  ]
  const difficulties = ["Beginner", "Intermediate", "Advanced"]

  const addStep = () => {
    if (currentStep.trim()) {
      setFormData((prev) => ({
        ...prev,
        steps: [...prev.steps, currentStep.trim()],
      }))
      setCurrentStep("")
    }
  }

  const removeStep = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index),
    }))
  }

  const addTool = () => {
    if (currentTool.trim()) {
      setFormData((prev) => ({
        ...prev,
        tools: [...prev.tools, currentTool.trim()],
      }))
      setCurrentTool("")
    }
  }

  const removeTool = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tools: prev.tools.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.difficulty ||
      formData.steps.length === 0
    ) {
      toast.error("Please fill in all required fields and add at least one step")
      return
    }

    // Create the roadmap (in a real app, this would save to a database)
    const newRoadmap = {
      id: `custom-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      difficulty: formData.difficulty as "Beginner" | "Intermediate" | "Advanced",
      duration: formData.duration || "Self-paced",
      totalSteps: formData.steps.length,
      completedSteps: 0,
      enrolledUsers: 1,
      isEnrolled: true,
      progress: 0,
      isCustom: true,
      steps: formData.steps,
      tools: formData.tools,
    }

    // Save to localStorage for persistence
    const existingRoadmaps = JSON.parse(localStorage.getItem("customRoadmaps") || "[]")
    localStorage.setItem("customRoadmaps", JSON.stringify([...existingRoadmaps, newRoadmap]))

    toast.success("Custom roadmap created successfully!")

    // Reset form
    setFormData({
      title: "",
      description: "",
      category: "",
      difficulty: "",
      duration: "",
      steps: [],
      tools: [],
    })

    if (onRoadmapCreated) {
      onRoadmapCreated()
    }

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-montserrat font-bold text-xl">Create Custom Roadmap</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="font-open-sans font-medium">
                Title *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Enter roadmap title"
                className="font-open-sans"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="font-open-sans font-medium">
                Description *
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Describe what students will learn in this roadmap"
                className="font-open-sans min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="font-open-sans font-medium">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="font-open-sans">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category} className="font-open-sans">
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-open-sans font-medium">Difficulty *</Label>
                <Select
                  value={formData.difficulty}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, difficulty: value }))}
                >
                  <SelectTrigger className="font-open-sans">
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map((difficulty) => (
                      <SelectItem key={difficulty} value={difficulty} className="font-open-sans">
                        {difficulty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration" className="font-open-sans font-medium">
                  Duration
                </Label>
                <Input
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                  placeholder="e.g., 4 weeks"
                  className="font-open-sans"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Label className="font-open-sans font-medium">Tools & Technologies</Label>

            {/* Add Tool Input */}
            <div className="flex gap-2">
              <Input
                value={currentTool}
                onChange={(e) => setCurrentTool(e.target.value)}
                placeholder="Enter a tool or technology"
                className="font-open-sans"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTool())}
              />
              <Button type="button" onClick={addTool} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Tools List */}
            {formData.tools.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground font-open-sans">Tools ({formData.tools.length}):</p>
                <div className="flex flex-wrap gap-2">
                  {formData.tools.map((tool, index) => (
                    <Badge key={index} variant="outline" className="font-open-sans">
                      {tool}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTool(index)}
                        className="ml-1 h-auto p-0 text-destructive hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Steps Section */}
          <div className="space-y-4">
            <Label className="font-open-sans font-medium">Learning Steps *</Label>

            {/* Add Step Input */}
            <div className="flex gap-2">
              <Input
                value={currentStep}
                onChange={(e) => setCurrentStep(e.target.value)}
                placeholder="Enter a learning step"
                className="font-open-sans"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addStep())}
              />
              <Button type="button" onClick={addStep} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Steps List */}
            {formData.steps.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground font-open-sans">Steps ({formData.steps.length}):</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {formData.steps.map((step, index) => (
                    <div key={index} className="flex items-center justify-between bg-muted/50 p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="font-open-sans">
                          {index + 1}
                        </Badge>
                        <span className="font-open-sans text-sm">{step}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeStep(index)}
                        className="text-destructive hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="font-montserrat">
              Cancel
            </Button>
            <Button type="submit" className="font-montserrat">
              Create Roadmap
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
