"use client"

import { Settings, PieChart, Wallet, Target, Cog, Code } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: PieChart, label: "Dashboard", href: "/" },
  { icon: Settings, label: "Analytics", href: "/analytics" },
  { icon: Wallet, label: "Wallet", href: "/wallet" },
  { icon: Target, label: "Goals", href: "/goals" },
  { icon: Cog, label: "Project Settings", href: "/settings" },
  { icon: Code, label: "API", href: "/api" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 h-screen bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">W</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-semibold text-sm">Wayde Corp</span>
            <span className="text-white/50 text-xs">Dashboard</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all backdrop-blur-sm ${
                    isActive 
                      ? 'text-white bg-white/15 border border-white/20' 
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Account Settings */}
      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 w-full px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all backdrop-blur-sm">
          <Cog className="w-5 h-5" />
          <span className="text-sm">Account Settings</span>
        </button>
      </div>
    </aside>
  )
}
