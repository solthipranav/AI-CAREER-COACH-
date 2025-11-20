"use client"

import { useState } from "react"
import { Upload, CheckCircle } from "lucide-react"

export default function ResumeAnalyzer() {
  const [uploaded, setUploaded] = useState(false)

  const suggestions = [
    { category: "Skills Gap", improvement: "Add cloud technologies like AWS, GCP" },
    { category: "Keywords", improvement: "Include industry-specific terms" },
    { category: "Clarity", improvement: "Strengthen action verbs in descriptions" },
    { category: "Formatting", improvement: "Improve visual hierarchy" },
  ]

  return (
    <div className="space-y-6">
      {!uploaded ? (
        <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
          <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">Upload Your Resume</h3>
          <p className="text-muted-foreground mb-4">Drag and drop or click to select PDF / DOCX</p>
          <button
            onClick={() => setUploaded(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg transition-colors"
          >
            Upload PDF / DOCX
          </button>
        </div>
      ) : (
        <>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 text-center">
            <div className="text-5xl font-bold text-primary mb-2">78%</div>
            <p className="text-muted-foreground mb-4">Resume Match Score</p>
            <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-accent h-full w-3/4 transition-all duration-1000"></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Higher accuracy = better alignment with your target role.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">What to Improve</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((item, idx) => (
                <div key={idx} className="bg-secondary/30 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">{item.category}</p>
                      <p className="text-sm text-muted-foreground">{item.improvement}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setUploaded(false)}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground py-2 rounded-lg transition-colors"
          >
            Upload Another Resume
          </button>
        </>
      )}
    </div>
  )
}
