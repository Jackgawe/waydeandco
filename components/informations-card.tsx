import { TrendingUp, Users, Clock, DollarSign } from "lucide-react"

export function InformationsCard() {
  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-lg p-6 border border-white/10 hover:border-white/20 transition-all shadow-xl">
      <h3 className="text-white/70 text-sm font-medium mb-6">Informations</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-white/50">Growth Rate</p>
              <p className="text-sm font-semibold text-white">+12.5%</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-white/50">Active Users</p>
              <p className="text-sm font-semibold text-white">2,847</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-white/50">Avg. Session</p>
              <p className="text-sm font-semibold text-white">24m 32s</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-white/50">Revenue</p>
              <p className="text-sm font-semibold text-white">$45.2K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
