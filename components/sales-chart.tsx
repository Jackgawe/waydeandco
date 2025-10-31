"use client"

import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { format, eachDayOfInterval } from "date-fns"

interface SalesChartProps {
  startDate: Date
  endDate: Date
}

function generateSalesData(startDate: Date, endDate: Date) {
  const days = eachDayOfInterval({ start: startDate, end: endDate })
  return days.map((date, index) => ({
    date: format(date, "MMM d"),
    fullDate: date,
    sales: Math.floor(Math.random() * 1000) + 500 + (index * 20), // Random sales data
  }))
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl border border-purple-500/30 rounded-lg px-4 py-3 shadow-2xl">
        <div className="flex flex-col gap-1">
          <p className="text-purple-200 text-xs font-medium uppercase tracking-wide">{payload[0].payload.date}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-white text-lg font-bold">{`$${payload[0].value.toLocaleString()}`}</p>
            <span className="text-purple-300 text-xs font-medium">Sales</span>
          </div>
        </div>
      </div>
    )
  }
  return null
}

export function SalesChart({ startDate, endDate }: SalesChartProps) {
  const data = generateSalesData(startDate, endDate)

  return (
    <div style={{ width: '100%', height: '128px', minWidth: 0, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: 5, bottom: 20 }}>
        <defs>
          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis 
          dataKey="date"
          stroke="#ffffff40"
          tick={{ fill: '#ffffff80', fontSize: 10 }}
          axisLine={{ stroke: '#ffffff20' }}
          tickLine={{ stroke: '#ffffff20' }}
          angle={-45}
          textAnchor="end"
          height={50}
        />
        <YAxis 
          stroke="#ffffff40"
          tick={{ fill: '#ffffff80', fontSize: 10 }}
          axisLine={{ stroke: '#ffffff20' }}
          tickLine={{ stroke: '#ffffff20' }}
          domain={['dataMin - 50', 'dataMax + 50']}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#a78bfa"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
          fill="url(#colorSales)"
        />
      </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
