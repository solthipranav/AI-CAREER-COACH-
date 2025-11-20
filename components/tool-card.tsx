"use client"

import type { LucideIcon } from "lucide-react"

interface ToolCardProps {
  icon: LucideIcon
  title: string
  description: string
  buttonLabel: string
  onClick: () => void
}

export default function ToolCard({ icon: Icon, title, description, buttonLabel, onClick }: ToolCardProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1 group">
      <div className="mb-4 p-3 bg-secondary/20 rounded-lg w-fit group-hover:bg-primary/10 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>

      <h3 className="text-lg font-semibold text-card-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{description}</p>

      <button
        onClick={onClick}
        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium py-2 rounded-lg transition-all"
      >
        {buttonLabel}
      </button>
    </div>
  )
}
