"use client"

import React from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

export default function SettingsPage() {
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
            <div className="p-8 flex items-center justify-center min-h-full">
              <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl p-12">
                <h1 className="text-4xl font-bold text-white">Project Settings</h1>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
