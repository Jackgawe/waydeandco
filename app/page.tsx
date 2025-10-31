"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { MetricsGrid } from "@/components/metrics-grid"
import { WalletCard } from "@/components/wallet-card"
import { InformationsCard } from "@/components/informations-card"
import { DateRangePicker } from "@/components/date-range-picker"
import { ProtectedRoute } from "@/components/protected-route"

export default function Page() {
  const today = new Date()
  const defaultStart = new Date(today)
  defaultStart.setDate(today.getDate() - 30) // 30 days ago

  const [startDate, setStartDate] = useState<Date>(defaultStart)
  const [endDate, setEndDate] = useState<Date>(today)

  const handleDateChange = (start: Date, end: Date) => {
    setStartDate(start)
    setEndDate(end)
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-black via-slate-950 via-black to-purple-950/30 relative overflow-hidden">
      {/* Animated gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-indigo-900/10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.15),transparent_50%)]"></div>
      <div className="relative z-10 h-screen">
      <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <div className="mb-8 flex items-center justify-between">
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onDateChange={handleDateChange}
              />
            </div>

            <MetricsGrid startDate={startDate} endDate={endDate} />
            <WalletCard />
            <InformationsCard />
          </div>
        </main>
      </div>
    </div>
    </ProtectedRoute>
  )
}
