import { MetricCard } from "./metric-card"
import { SalesChart } from "./sales-chart"
import { TrafficChart } from "./traffic-chart"

interface MetricsGridProps {
  startDate: Date
  endDate: Date
}

export function MetricsGrid({ startDate, endDate }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-6 mb-6">
      <MetricCard title="Sales" value="1439" change="+5.9%" chart={<SalesChart startDate={startDate} endDate={endDate} />} infoText="This chart shows daily sales performance." />
      <MetricCard title="Traffic" value="17,389+" change="+15.6%" chart={<TrafficChart startDate={startDate} endDate={endDate} />} />
    </div>
  )
}
