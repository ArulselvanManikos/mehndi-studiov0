'use client'

import { AdminLayout } from '@/components/admin-layout'
import { DollarSign } from 'lucide-react'

export default function PricingPage() {
  return (
    <AdminLayout>
      <div>
        <div className="flex items-center gap-2 mb-8">
          <DollarSign size={32} className="text-primary" />
          <h1 className="text-4xl font-bold">Pricing Management</h1>
        </div>
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted-foreground mb-4">Manage your service packages</p>
          <p className="text-sm text-muted-foreground">Update prices, descriptions, and package details</p>
        </div>
      </div>
    </AdminLayout>
  )
}
