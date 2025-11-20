"use client"

import { Briefcase, Zap, History, CreditCard, User, Bot } from "lucide-react"

export default function Sidebar() {
  const navItems = [
    { icon: Briefcase, label: "Workspace", active: true },
    { icon: Zap, label: "AI Tools" },
    { icon: History, label: "My History" },
    { icon: CreditCard, label: "Billing" },
    { icon: User, label: "Profile" },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border fixed h-screen flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-sidebar-foreground">AI CAREER</span>
        </div>
        <p className="text-xs text-sidebar-accent-foreground ml-10">Career Coach Agent</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, idx) => {
          const Icon = item.icon
          return (
            <button
              key={idx}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                item.active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-accent-foreground text-center">Copyright © Tubeguruji</p>
      </div>
    </aside>
  )
}
