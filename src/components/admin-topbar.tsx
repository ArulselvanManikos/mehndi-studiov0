'use client'

import { useState } from 'react'
import ThemeToggle from './theme-toggle'

export default function AdminTopbar() {
  const [q, setQ] = useState('')

  return (
    <header className="flex items-center justify-between border-b border-border bg-background p-4">
      <div className="flex items-center gap-4">
        <input
          aria-label="Global search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search bookings, posts, users..."
          className="rounded-md border px-3 py-2"
        />
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button aria-label="Notifications" className="rounded-md p-2 hover:bg-muted">
          Notifications
        </button>
        <div className="rounded-md p-2">Profile</div>
      </div>
    </header>
  )
}
