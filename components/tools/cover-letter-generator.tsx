"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

export default function CoverLetterGenerator() {
  const [jobDescription, setJobDescription] = useState("")
  const [resumeHighlights, setResumeHighlights] = useState("")
  const [generated, setGenerated] = useState(false)
  const [copied, setCopied] = useState(false)

  const mockCoverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the Senior Software Engineer position at your esteemed organization. With 5+ years of experience in full-stack development and a proven track record of delivering scalable solutions, I am confident in my ability to make significant contributions to your team.

Throughout my career, I have demonstrated expertise in Python, React, and cloud architecture. My experience includes designing and implementing microservices for high-traffic applications, mentoring junior developers, and leading cross-functional teams to deliver projects on time and within budget.

I am particularly drawn to this opportunity because of your company's commitment to innovation and technical excellence. I am excited about the prospect of contributing to your mission and growing alongside a talented team of engineers.

Thank you for considering my application. I would welcome the opportunity to discuss how my skills and experience align with your needs.

Sincerely,
[Your Name]`

  const handleGenerate = () => {
    if (jobDescription && resumeHighlights) {
      setGenerated(true)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(mockCoverLetter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {!generated ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Paste Job Description</label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="w-full h-40 px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Paste or Upload Resume Highlights</label>
            <textarea
              value={resumeHighlights}
              onChange={(e) => setResumeHighlights(e.target.value)}
              placeholder="Paste your resume highlights or key achievements..."
              className="w-full h-40 px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>
      ) : (
        <div>
          <div className="bg-secondary/10 border border-border rounded-lg p-6 mb-4 font-serif text-foreground leading-relaxed whitespace-pre-wrap text-sm">
            {mockCoverLetter}
          </div>
          <p className="text-xs text-muted-foreground mb-4">Customize before sending.</p>
        </div>
      )}

      <div className="flex gap-3">
        {generated ? (
          <>
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium py-2 rounded-lg transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Cover Letter
                </>
              )}
            </button>
            <button
              onClick={() => {
                setGenerated(false)
                setJobDescription("")
                setResumeHighlights("")
              }}
              className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground font-medium py-2 rounded-lg transition-colors"
            >
              Create New
            </button>
          </>
        ) : (
          <button
            onClick={handleGenerate}
            disabled={!jobDescription || !resumeHighlights}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground font-medium py-2 rounded-lg transition-all"
          >
            Generate Cover Letter
          </button>
        )}
      </div>
    </div>
  )
}
