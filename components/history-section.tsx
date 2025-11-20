"use client"

import { Eye } from "lucide-react"

export default function HistorySection() {
  const history = [
    {
      id: 1,
      tool: "AI Resume Analyzer",
      title: "Senior Developer Role Analysis",
      date: "Nov 19, 2025",
      status: "Completed",
    },
    {
      id: 2,
      tool: "Career Roadmap Generator",
      title: "Full Stack Development Path",
      date: "Nov 15, 2025",
      status: "Completed",
    },
    {
      id: 3,
      tool: "Cover Letter Generator",
      title: "TechCorp Engineering Position",
      date: "Nov 12, 2025",
      status: "Completed",
    },
    {
      id: 4,
      tool: "AI Mock Interview",
      title: "System Design Practice",
      date: "Nov 10, 2025",
      status: "Completed",
    },
  ]

  return (
    <div className="mt-16">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1">Previous History</h2>
        <p className="text-muted-foreground">What you previously worked on, you can find here.</p>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary/30 border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-card-foreground">Tool Used</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-card-foreground">Title/Description</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-card-foreground">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-card-foreground">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-card-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr
                key={item.id}
                className="border-b border-border hover:bg-secondary/10 transition-colors last:border-b-0"
              >
                <td className="px-6 py-4 text-sm text-card-foreground font-medium">{item.tool}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{item.title}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{item.date}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
