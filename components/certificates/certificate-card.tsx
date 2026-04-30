import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Download, Share, Calendar, CheckCircle } from "lucide-react"

interface CertificateCardProps {
  certificate: {
    id: string
    title: string
    description: string
    issueDate: Date
    completionDate: Date
    credentialId: string
    skills: string[]
    type: "roadmap" | "quiz" | "achievement"
    status: "earned" | "in-progress" | "locked"
    progress?: number
    requirements?: string[]
  }
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "roadmap":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "quiz":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "achievement":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "earned":
        return "bg-green-500 text-white"
      case "in-progress":
        return "bg-yellow-500 text-white"
      case "locked":
        return "bg-gray-400 text-white"
      default:
        return "bg-gray-400 text-white"
    }
  }

  const isEarned = certificate.status === "earned"
  const isInProgress = certificate.status === "in-progress"

  return (
    <Card className={`transition-all duration-200 hover:shadow-lg ${isEarned ? "ring-2 ring-yellow-400" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className={getTypeColor(certificate.type)}>
                {certificate.type.charAt(0).toUpperCase() + certificate.type.slice(1)}
              </Badge>
              <Badge className={getStatusColor(certificate.status)}>
                {certificate.status === "earned" && <CheckCircle className="mr-1 h-3 w-3" />}
                {certificate.status.charAt(0).toUpperCase() + certificate.status.slice(1).replace("-", " ")}
              </Badge>
            </div>
            <CardTitle className="text-xl font-montserrat font-bold text-card-foreground flex items-center gap-2">
              <Award className={`h-6 w-6 ${isEarned ? "text-yellow-500" : "text-muted-foreground"}`} />
              {certificate.title}
            </CardTitle>
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-open-sans">{certificate.description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress (for in-progress certificates) */}
        {isInProgress && certificate.progress !== undefined && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-open-sans text-muted-foreground">Progress</span>
              <span className="font-montserrat font-semibold text-card-foreground">{certificate.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${certificate.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Requirements (for locked certificates) */}
        {certificate.status === "locked" && certificate.requirements && (
          <div className="space-y-2">
            <h4 className="font-montserrat font-semibold text-sm text-card-foreground">Requirements:</h4>
            <ul className="space-y-1">
              {certificate.requirements.map((req, index) => (
                <li key={index} className="text-xs text-muted-foreground font-open-sans flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
                  {req}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Skills */}
        <div className="space-y-2">
          <h4 className="font-montserrat font-semibold text-sm text-card-foreground">Skills Demonstrated:</h4>
          <div className="flex flex-wrap gap-1">
            {certificate.skills.map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs font-open-sans">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Certificate Details (for earned certificates) */}
        {isEarned && (
          <div className="space-y-2 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="font-open-sans text-muted-foreground">Issue Date:</span>
              <span className="font-montserrat font-semibold">{certificate.issueDate.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-open-sans text-muted-foreground">Credential ID:</span>
              <span className="font-montserrat font-mono text-xs">{certificate.credentialId}</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          {isEarned ? (
            <>
              <Button className="flex-1 font-montserrat font-semibold">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button variant="outline" className="font-montserrat bg-transparent">
                <Share className="mr-2 h-4 w-4" />
                Share
              </Button>
            </>
          ) : isInProgress ? (
            <Button variant="outline" className="w-full font-montserrat bg-transparent">
              <Calendar className="mr-2 h-4 w-4" />
              View Progress
            </Button>
          ) : (
            <Button variant="outline" disabled className="w-full font-montserrat bg-transparent">
              <Award className="mr-2 h-4 w-4" />
              Requirements Not Met
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
