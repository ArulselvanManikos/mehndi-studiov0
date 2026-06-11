'use client'

import { AdminLayout } from '@/components/admin-layout'
import { Image } from 'lucide-react'

export default function GalleryPage() {
  return (
    <AdminLayout>
      <div>
        <div className="flex items-center gap-2 mb-8">
          <Image size={32} className="text-primary" />
          <h1 className="text-4xl font-bold">Gallery Management</h1>
        </div>
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted-foreground mb-4">Manage your design gallery</p>
          <p className="text-sm text-muted-foreground">Upload, organize, and showcase your mehndi designs</p>
        </div>
      </div>
    </AdminLayout>
  )
}
