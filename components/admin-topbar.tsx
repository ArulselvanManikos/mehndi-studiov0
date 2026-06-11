'use client'

import { useState } from 'react'
import { Search, Bell, User, LogOut } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function AdminTopbar() {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notificationCount = 3

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-card border-b border-border z-30">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Search Bar */}
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
          <Search size={18} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search bookings, gallery..."
            className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Mobile Search Toggle */}
          <button className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors">
            <Search size={20} />
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen)
                setProfileOpen(false)
              }}
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Bell size={20} />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg p-4">
                <h3 className="font-semibold mb-4">Notifications</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {[
                    { title: 'New Booking', desc: 'Sarah has booked for tomorrow at 2 PM', time: '5 mins ago' },
                    { title: 'Pending Review', desc: 'New testimonial awaiting approval', time: '2 hours ago' },
                    { title: 'Gallery Updated', desc: 'New mehndi design photos added', time: '1 day ago' },
                  ].map((notif, i) => (
                    <div
                      key={i}
                      className="p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    >
                      <p className="font-medium text-sm">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">{notif.desc}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen(!profileOpen)
                setNotificationsOpen(false)
              }}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <User size={20} />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 border-b border-border">
                  <p className="font-semibold">Admin User</p>
                  <p className="text-sm text-muted-foreground">admin@mehndistudio.com</p>
                </div>
                <div className="p-2 space-y-1">
                  <button className="w-full text-left px-4 py-2 hover:bg-muted rounded transition-colors text-sm">
                    Profile Settings
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-muted rounded transition-colors text-sm">
                    Account Settings
                  </button>
                  <button className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-500/10 rounded transition-colors text-sm flex items-center gap-2">
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
