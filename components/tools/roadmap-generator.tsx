"use client"

import type React from "react"

import { useState } from "react"
import { BookOpen, Clock } from "lucide-react"

interface FormData {
  targetRole: string
  experienceLevel: string
  techStack: string
}

export default function RoadmapGenerator() {
  const [formData, setFormData] = useState<FormData>({
    targetRole: "",
    experienceLevel: "Intermediate",
    techStack: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const roadmapSteps = [
    {
      step: 1,
      title: "Master Fundamentals",
      description: "Build a strong foundation in core concepts",
      skills: ["Python", "SQL", "Communication"],
      courses: [
        { name: "Python Basics Bootcamp", duration: "4 weeks" },
        { name: "Database Fundamentals", duration: "3 weeks" },
      ],
    },
    {
      step: 2,
      title: "Advanced Development",
      description: "Learn advanced patterns and best practices",
      skills: ["System Design", "Architecture", "DevOps"],
      courses: [
        { name: "System Design Interview", duration: "6 weeks" },
        { name: "Cloud Architecture Basics", duration: "5 weeks" },
      ],
    },
    {
      step: 3,
      title: "Real-world Projects",
      description: "Apply knowledge to production systems",
      skills: ["Leadership", "Testing", "Performance"],
      courses: [
        { name: "Production Ready Code", duration: "4 weeks" },
        { name: "Performance Optimization", duration: "3 weeks" },
      ],
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Target Role</label>
            <input
              type="text"
              value={formData.targetRole}
              onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
              placeholder="e.g., Senior Software Engineer"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Experience Level</label>
            <select
              value={formData.experienceLevel}
              onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Preferred Tech Stack</label>
            <input
              type="text"
              value={formData.techStack}
              onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
              placeholder="e.g., React, Node.js, PostgreSQL"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium py-2 rounded-lg transition-all"
          >
            Generate Roadmap
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {roadmapSteps.map((roadmap) => (
              <div key={roadmap.step} className="bg-secondary/10 border border-border rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    {roadmap.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-1">{roadmap.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{roadmap.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {roadmap.skills.map((skill) => (
                        <span key={skill} className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {roadmap.courses.map((course, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm">
                      <BookOpen className="w-4 h-4 text-accent" />
                      <span className="text-foreground flex-1">{course.name}</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {course.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground py-2 rounded-lg transition-colors"
          >
            Create New Roadmap
          </button>
        </div>
      )}
    </div>
  )
}
