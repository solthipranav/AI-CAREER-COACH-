"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import HeroBanner from "@/components/hero-banner"
import ToolsGrid from "@/components/tools-grid"
import HistorySection from "@/components/history-section"
import ToolModal from "@/components/tool-modal"

type ToolType = "qna" | "resume" | "roadmap" | "cover-letter" | "mock-interview" | null

export default function Home() {
  const [activeTool, setActiveTool] = useState<ToolType>(null)

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="w-full">
          <HeroBanner />
          <div className="px-6 md:px-8 py-8">
            <ToolsGrid onToolClick={setActiveTool} />
            <HistorySection />
          </div>
        </div>
      </main>

      {activeTool && <ToolModal tool={activeTool} onClose={() => setActiveTool(null)} />}
    </div>
  )
}
