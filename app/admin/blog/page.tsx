'use client'

import { AdminLayout } from '@/components/admin-layout'
import { BookMarked } from 'lucide-react'

export default function BlogPage() {
  return (
    <AdminLayout>
      <div>
        <div className="flex items-center gap-2 mb-8">
          <BookMarked size={32} className="text-primary" />
          <h1 className="text-4xl font-bold">Blog Management</h1>
        </div>
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted-foreground mb-4">Manage your blog posts</p>
          <p className="text-sm text-muted-foreground">Create, edit, and publish articles about mehndi and design tips</p>
        </div>
      </div>
    </AdminLayout>
  )
}
