import type React from "react"
import { Info } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string
  change: string
  chart: React.ReactNode
}

export function MetricCard({ title, value, change, chart }: MetricCardProps) {
  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-lg p-6 border border-white/10 hover:border-white/20 transition-all shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white/70 text-sm font-medium">{title}</h3>
        <button className="text-white/50 hover:text-white/80 transition-colors">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-4">
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-sm text-white/60 mt-1">{change}</p>
      </div>

      <div className="h-32 -mx-6 px-6 min-h-[128px] w-full" style={{ minWidth: 0 }}>
        {chart}
      </div>
    </div>
  )
}
