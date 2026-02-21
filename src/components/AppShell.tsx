import React from 'react'
import { Link, Outlet } from '@tanstack/react-router'

export default function AppShell() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b bg-gray-50">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <div className="font-bold">Sentinel UI</div>
          <nav className="flex gap-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/about" className="hover:underline">About</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
