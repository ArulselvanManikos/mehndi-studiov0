'use client'

import { AdminLayout } from '@/components/admin-layout'
import { MessageCircle } from 'lucide-react'

export default function TestimonialsPage() {
  return (
    <AdminLayout>
      <div>
        <div className="flex items-center gap-2 mb-8">
          <MessageCircle size={32} className="text-primary" />
          <h1 className="text-4xl font-bold">Testimonials Management</h1>
        </div>
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted-foreground mb-4">Manage customer testimonials</p>
          <p className="text-sm text-muted-foreground">Review, approve, and showcase customer reviews and ratings</p>
        </div>
      </div>
    </AdminLayout>
  )
}
