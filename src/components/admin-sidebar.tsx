'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function AdminSidebar() {
  const pathname = usePathname()
  const items = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Bookings', href: '/admin/bookings' },
    { label: 'Gallery', href: '/admin/gallery' },
    { label: 'Pricing', href: '/admin/pricing' },
    { label: 'Blog', href: '/admin/blog' },
    { label: 'Testimonials', href: '/admin/testimonials' },
    { label: 'Settings', href: '/admin/settings' },
  ]

  return (
    <aside className="w-64 border-r border-border bg-card p-4">
      <div className="mb-6 text-lg font-semibold">Admin</div>
      <nav className="flex flex-col gap-2">
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className={`block rounded-md px-3 py-2 hover:bg-muted ${pathname === it.href ? 'bg-muted' : ''}`}
          >
            {it.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
