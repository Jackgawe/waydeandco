import { Info } from "lucide-react"

export function WalletCard() {
  return (
    <div className="bg-black/20 backdrop-blur-xl rounded-lg p-6 border border-white/10 hover:border-white/20 transition-all shadow-xl mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white/70 text-sm font-medium">Wallet</h3>
        <button className="text-white/50 hover:text-white/80 transition-colors">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <p className="text-4xl font-bold text-white mb-2">230,493.54$</p>
      <p className="text-white/60 text-sm mb-6">
        You have earned this much money on Wayde Corp Thank you for choosing Wayde Corp
      </p>

      <div className="flex items-center gap-4">
        <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium px-6 py-2 rounded-lg transition-all">
          Withdraw
        </button>
        <button className="text-white/70 hover:text-white font-medium text-sm transition-colors">Request debit card</button>
      </div>
    </div>
  )
}
