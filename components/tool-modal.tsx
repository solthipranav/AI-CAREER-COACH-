"use client"
import { X } from "lucide-react"
import QnAChat from "./tools/qna-chat"
import ResumeAnalyzer from "./tools/resume-analyzer"
import RoadmapGenerator from "./tools/roadmap-generator"
import CoverLetterGenerator from "./tools/cover-letter-generator"
import MockInterview from "./tools/mock-interview"

interface ToolModalProps {
  tool: "qna" | "resume" | "roadmap" | "cover-letter" | "mock-interview"
  onClose: () => void
}

export default function ToolModal({ tool, onClose }: ToolModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-card-foreground">
            {tool === "qna" && "AI Career Q&A Chat"}
            {tool === "resume" && "AI Resume Analyzer"}
            {tool === "roadmap" && "Career Roadmap Generator"}
            {tool === "cover-letter" && "Cover Letter Generator"}
            {tool === "mock-interview" && "AI Mock Interview"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {tool === "qna" && <QnAChat />}
          {tool === "resume" && <ResumeAnalyzer />}
          {tool === "roadmap" && <RoadmapGenerator />}
          {tool === "cover-letter" && <CoverLetterGenerator />}
          {tool === "mock-interview" && <MockInterview />}
        </div>
      </div>
    </div>
  )
}
