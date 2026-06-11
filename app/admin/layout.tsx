import React from 'react'
import AdminSidebar from '@/components/admin-sidebar'
import AdminTopbar from '@/components/admin-topbar'
import './admin.css'

export const metadata = {
  title: 'Admin - Mehndi Studio'
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-root flex min-h-screen bg-background text-foreground">
      <AdminSidebar />
      <div className="flex-1">
        <AdminTopbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
