"use client"

import { MessageCircle, FileText, Map, FileEdit, HelpCircle } from "lucide-react"
import ToolCard from "./tool-card"

interface ToolsGridProps {
  onToolClick: (tool: "qna" | "resume" | "roadmap" | "cover-letter" | "mock-interview") => void
}

export default function ToolsGrid({ onToolClick }: ToolsGridProps) {
  const tools = [
    {
      id: "qna",
      icon: MessageCircle,
      title: "AI Career Q&A Chat",
      description: "Ask personalized career questions and get instant answers.",
      buttonLabel: "Ask Now",
    },
    {
      id: "resume",
      icon: FileText,
      title: "AI Resume Analyzer",
      description: "Upload your resume, get an accuracy score and suggestions to improve.",
      buttonLabel: "Analyze Now",
    },
    {
      id: "roadmap",
      icon: Map,
      title: "Career Roadmap Generator",
      description: "Generate a personalized learning and career roadmap with recommended courses.",
      buttonLabel: "Generate Now",
    },
    {
      id: "cover-letter",
      icon: FileEdit,
      title: "Cover Letter Generator",
      description: "Create a tailored cover letter for any job description.",
      buttonLabel: "Create Now",
    },
    {
      id: "mock-interview",
      icon: HelpCircle,
      title: "AI Mock Interview",
      description: "Practice interview questions and quizzes based on your chosen subject.",
      buttonLabel: "Start Mock Interview",
    },
  ]

  return (
    <div className="mb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Available AI Tools</h2>
        <p className="text-muted-foreground">Start building and shape your career with these exclusive AI tools.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} {...tool} onClick={() => onToolClick(tool.id as any)} />
        ))}
      </div>
    </div>
  )
}
