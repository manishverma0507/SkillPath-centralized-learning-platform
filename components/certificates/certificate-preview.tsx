"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Award, Download, Share, X } from "lucide-react"

interface CertificatePreviewProps {
  certificate: {
    id: string
    title: string
    recipientName: string
    issueDate: Date
    completionDate: Date
    credentialId: string
    skills: string[]
    type: "roadmap" | "quiz" | "achievement"
  }
  onClose: () => void
  onDownload: () => void
  onShare: () => void
}

export function CertificatePreview({ certificate, onClose, onDownload, onShare }: CertificatePreviewProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-bold font-montserrat text-foreground">Certificate Preview</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Certificate Design */}
        <div className="p-8">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 border-2 border-blue-200 dark:border-blue-800">
            <CardContent className="p-12 text-center space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Award className="h-12 w-12 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h1 className="text-4xl font-black font-montserrat text-blue-900 dark:text-blue-100">
                    Certificate of Completion
                  </h1>
                  <p className="text-lg font-open-sans text-blue-700 dark:text-blue-300">This certifies that</p>
                </div>
              </div>

              {/* Recipient */}
              <div className="space-y-2">
                <h2 className="text-5xl font-black font-montserrat text-blue-900 dark:text-blue-100 border-b-2 border-blue-300 dark:border-blue-700 pb-2 inline-block">
                  {certificate.recipientName}
                </h2>
                <p className="text-lg font-open-sans text-blue-700 dark:text-blue-300">has successfully completed</p>
              </div>

              {/* Course Title */}
              <div className="space-y-4">
                <h3 className="text-3xl font-bold font-montserrat text-blue-900 dark:text-blue-100">
                  {certificate.title}
                </h3>
                <div className="flex justify-center">
                  <Badge
                    variant="secondary"
                    className="bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200 px-4 py-2 text-sm"
                  >
                    {certificate.type.charAt(0).toUpperCase() + certificate.type.slice(1)} Certificate
                  </Badge>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-3">
                <p className="text-sm font-montserrat font-semibold text-blue-800 dark:text-blue-200 uppercase tracking-wide">
                  Skills Demonstrated
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {certificate.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-blue-300 text-blue-700 dark:border-blue-700 dark:text-blue-300 font-open-sans"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-end pt-8 border-t border-blue-200 dark:border-blue-800">
                <div className="text-left">
                  <p className="text-sm font-open-sans text-blue-600 dark:text-blue-400">Completion Date</p>
                  <p className="font-montserrat font-semibold text-blue-900 dark:text-blue-100">
                    {certificate.completionDate.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mb-2">
                    <span className="text-2xl font-black font-montserrat text-white">SP</span>
                  </div>
                  <div className="border-t border-blue-300 dark:border-blue-700 pt-1">
                    <p className="text-xs font-montserrat font-semibold text-blue-900 dark:text-blue-100">SkillPath</p>
                    <p className="text-xs font-open-sans text-blue-600 dark:text-blue-400">Learning Platform</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-open-sans text-blue-600 dark:text-blue-400">Credential ID</p>
                  <p className="font-montserrat font-mono text-xs text-blue-900 dark:text-blue-100">
                    {certificate.credentialId}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex gap-4 p-4 border-t border-border">
          <Button onClick={onDownload} className="flex-1 font-montserrat font-semibold">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
          <Button onClick={onShare} variant="outline" className="flex-1 font-montserrat bg-transparent">
            <Share className="mr-2 h-4 w-4" />
            Share Certificate
          </Button>
        </div>
      </div>
    </div>
  )
}
