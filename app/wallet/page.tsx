"use client"

import React from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

const transactions = [
  { date: "2024-06-01", desc: "Withdrawal to bank", amount: "-5,000.00$", status: "Completed" },
  { date: "2024-05-20", desc: "Payment from ClientX", amount: "+8,200.00$", status: "Completed" },
  { date: "2024-05-10", desc: "Withdrawal to bank", amount: "-2,000.00$", status: "Completed" },
  { date: "2024-05-01", desc: "Revenue Share", amount: "+2,300.00$", status: "Completed" },
  { date: "2024-04-25", desc: "Withdrawal to bank", amount: "-3,100.00$", status: "Processing" },
]

export default function WalletPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-black via-slate-950 via-black to-purple-950/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-indigo-900/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.15),transparent_50%)]"></div>
        <div className="relative z-10 h-screen">
          <Sidebar />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden relative z-10">
          <Header />
          <main className="flex-1 overflow-auto">
            <div className="p-8 flex flex-col items-center">
              <div className="w-full max-w-2xl space-y-8">
        <div className="bg-black/20 backdrop-blur-xl rounded-lg p-8 border border-white/10 shadow-xl mb-6 flex flex-col items-center gap-2">
          <h1 className="text-3xl font-bold text-white mb-2">Wallet</h1>
          <p className="text-white/60 text-sm mb-1">Wayde Corp Balance</p>
          <div className="text-4xl font-bold text-white mb-4">$230,493.54</div>
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-2 rounded-lg shadow-md transition-all">Withdraw</button>
        </div>
        <div className="bg-black/20 backdrop-blur-xl rounded-lg p-6 border border-white/10 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-4">Previous Transactions</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2 text-left">
              <thead>
                <tr className="text-white/80 text-sm">
                  <th className="pb-2 pr-6">Date</th>
                  <th className="pb-2 pr-6">Description</th>
                  <th className="pb-2 pr-6">Amount</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, i) => (
                  <tr key={i} className="text-white/90 text-sm">
                    <td className="py-1 pr-6">{tx.date}</td>
                    <td className="py-1 pr-6">{tx.desc}</td>
                    <td className={`py-1 pr-6 font-mono ${tx.amount.startsWith("+") ? "text-green-400" : ""} ${tx.amount.startsWith("-") ? "text-red-400" : ""}`}>{tx.amount}</td>
                    <td className="py-1">{tx.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
