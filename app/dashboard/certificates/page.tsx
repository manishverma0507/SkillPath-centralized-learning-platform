"use client"

import { useState } from "react"
import { CertificateCard } from "@/components/certificates/certificate-card"
import { CertificatePreview } from "@/components/certificates/certificate-preview"
import { CertificateStats } from "@/components/certificates/certificate-stats"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, Award } from "lucide-react"

// Mock certificate data
const certificates = [
  {
    id: "1",
    title: "React Fundamentals Mastery",
    description: "Comprehensive understanding of React components, hooks, and state management.",
    issueDate: new Date("2024-01-15"),
    completionDate: new Date("2024-01-10"),
    credentialId: "SP-REACT-2024-001",
    skills: ["React", "JavaScript", "JSX", "Hooks", "State Management"],
    type: "roadmap" as const,
    status: "earned" as const,
  },
  {
    id: "2",
    title: "JavaScript Advanced Concepts",
    description: "Mastery of advanced JavaScript concepts including closures, prototypes, and async programming.",
    issueDate: new Date("2024-02-20"),
    completionDate: new Date("2024-02-18"),
    credentialId: "SP-JS-ADV-2024-002",
    skills: ["JavaScript", "Closures", "Prototypes", "Async/Await", "ES6+"],
    type: "quiz" as const,
    status: "earned" as const,
  },
  {
    id: "3",
    title: "Full-Stack Development",
    description: "Complete full-stack development skills from frontend to backend and database integration.",
    issueDate: new Date(),
    completionDate: new Date(),
    credentialId: "SP-FULL-2024-003",
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    type: "roadmap" as const,
    status: "in-progress" as const,
    progress: 65,
  },
  {
    id: "4",
    title: "CSS Master",
    description: "Advanced CSS skills including Grid, Flexbox, animations, and responsive design.",
    issueDate: new Date(),
    completionDate: new Date(),
    credentialId: "SP-CSS-2024-004",
    skills: ["CSS", "Flexbox", "Grid", "Animations", "Responsive Design"],
    type: "roadmap" as const,
    status: "in-progress" as const,
    progress: 30,
  },
  {
    id: "5",
    title: "Problem Solving Expert",
    description: "Exceptional problem-solving skills demonstrated through algorithm challenges.",
    issueDate: new Date(),
    completionDate: new Date(),
    credentialId: "SP-ALGO-2024-005",
    skills: ["Algorithms", "Data Structures", "Problem Solving", "Optimization"],
    type: "achievement" as const,
    status: "locked" as const,
    requirements: [
      "Complete 50 algorithm challenges",
      "Achieve 90%+ average score on coding quizzes",
      "Maintain 30-day learning streak",
    ],
  },
  {
    id: "6",
    title: "Database Design Specialist",
    description: "Expertise in database design, optimization, and management.",
    issueDate: new Date(),
    completionDate: new Date(),
    credentialId: "SP-DB-2024-006",
    skills: ["SQL", "Database Design", "Optimization", "NoSQL", "Data Modeling"],
    type: "roadmap" as const,
    status: "locked" as const,
    requirements: ["Complete Database Fundamentals roadmap", "Pass SQL mastery quiz with 85%+ score"],
  },
]

const statusFilters = ["All", "Earned", "In Progress", "Locked"]
const typeFilters = ["All", "Roadmap", "Quiz", "Achievement"]

export default function CertificatesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [selectedType, setSelectedType] = useState("All")
  const [previewCertificate, setPreviewCertificate] = useState<(typeof certificates)[0] | null>(null)

  const filteredCertificates = certificates.filter((cert) => {
    const matchesSearch =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesStatus = selectedStatus === "All" || cert.status === selectedStatus.toLowerCase().replace(" ", "-")
    const matchesType = selectedType === "All" || cert.type === selectedType.toLowerCase()

    return matchesSearch && matchesStatus && matchesType
  })

  const stats = {
    totalEarned: certificates.filter((c) => c.status === "earned").length,
    inProgress: certificates.filter((c) => c.status === "in-progress").length,
    totalAvailable: certificates.length,
    completionRate: Math.round((certificates.filter((c) => c.status === "earned").length / certificates.length) * 100),
  }

  const handlePreview = (certificate: (typeof certificates)[0]) => {
    if (certificate.status === "earned") {
      setPreviewCertificate({
        ...certificate,
        recipientName: "John Doe", // This would come from user data
      })
    }
  }

  const handleDownload = () => {
    // Simulate PDF download
    console.log("Downloading certificate PDF...")
    alert("Certificate PDF download started!")
  }

  const handleShare = () => {
    // Simulate sharing
    console.log("Sharing certificate...")
    alert("Certificate link copied to clipboard!")
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black font-montserrat text-foreground">Certificates</h1>
          <p className="text-muted-foreground font-open-sans">
            Track your achievements and showcase your learning milestones.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-yellow-500" />
          <span className="font-montserrat font-semibold text-foreground">Your Achievements</span>
        </div>
      </div>

      {/* Stats */}
      <CertificateStats {...stats} />

      {/* Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search certificates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-open-sans"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-4">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Status:</span>
            <div className="flex gap-1">
              {statusFilters.map((status) => (
                <Badge
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Badge>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Type:</span>
            <div className="flex gap-1">
              {typeFilters.map((type) => (
                <Badge
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-open-sans">
          Showing {filteredCertificates.length} of {certificates.length} certificates
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCertificates.map((certificate) => (
          <div key={certificate.id} onClick={() => handlePreview(certificate)}>
            <CertificateCard certificate={certificate} />
          </div>
        ))}
      </div>

      {filteredCertificates.length === 0 && (
        <div className="text-center py-12">
          <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground font-open-sans mb-4">No certificates found matching your criteria.</p>
          <Button
            variant="outline"
            className="font-montserrat bg-transparent"
            onClick={() => {
              setSearchQuery("")
              setSelectedStatus("All")
              setSelectedType("All")
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Certificate Preview Modal */}
      {previewCertificate && (
        <CertificatePreview
          certificate={previewCertificate}
          onClose={() => setPreviewCertificate(null)}
          onDownload={handleDownload}
          onShare={handleShare}
        />
      )}
    </div>
  )
}
