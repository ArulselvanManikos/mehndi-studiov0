'use client'

import { ChevronUp, ChevronDown, MoreHorizontal, Check, X, Calendar, CheckCircle2 } from 'lucide-react'
import { Booking, BookingStatus } from '@/lib/booking-management-data'
import { useState } from 'react'

interface BookingTableProps {
  bookings: Booking[]
  onApprove: (booking: Booking) => void
  onReject: (booking: Booking) => void
  onReschedule: (booking: Booking) => void
  onComplete: (booking: Booking) => void
}

const statusConfig = {
  pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
  approved: { color: 'bg-blue-100 text-blue-800', label: 'Approved' },
  rejected: { color: 'bg-red-100 text-red-800', label: 'Rejected' },
  completed: { color: 'bg-green-100 text-green-800', label: 'Completed' },
  rescheduled: { color: 'bg-purple-100 text-purple-800', label: 'Rescheduled' },
}

export function BookingTable({
  bookings,
  onApprove,
  onReject,
  onReschedule,
  onComplete,
}: BookingTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'date' | 'customer' | 'status'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const sortedBookings = [...bookings].sort((a, b) => {
    let compareA = a[sortBy as keyof Booking]
    let compareB = b[sortBy as keyof Booking]

    if (sortBy === 'date') {
      compareA = new Date(a.date).getTime()
      compareB = new Date(b.date).getTime()
    }

    const result = compareA < compareB ? -1 : compareA > compareB ? 1 : 0
    return sortOrder === 'asc' ? result : -result
  })

  const renderSortIcon = (column: 'date' | 'customer' | 'status') => {
    if (sortBy !== column) return null
    return sortOrder === 'asc' ? (
      <ChevronUp className="w-4 h-4 inline ml-1" />
    ) : (
      <ChevronDown className="w-4 h-4 inline ml-1" />
    )
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                <button
                  onClick={() => {
                    setSortBy('customer')
                    setSortOrder(sortBy === 'customer' && sortOrder === 'desc' ? 'asc' : 'desc')
                  }}
                  className="flex items-center hover:text-primary"
                >
                  Customer {renderSortIcon('customer')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Package</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                <button
                  onClick={() => {
                    setSortBy('date')
                    setSortOrder(sortBy === 'date' && sortOrder === 'desc' ? 'asc' : 'desc')
                  }}
                  className="flex items-center hover:text-primary"
                >
                  Date/Time {renderSortIcon('date')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Location</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                <button
                  onClick={() => {
                    setSortBy('status')
                    setSortOrder(sortBy === 'status' && sortOrder === 'desc' ? 'asc' : 'desc')
                  }}
                  className="flex items-center hover:text-primary"
                >
                  Status {renderSortIcon('status')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedBookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold">{booking.customerName}</p>
                    <p className="text-sm text-muted-foreground">{booking.customerEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{booking.package}</td>
                <td className="px-6 py-4 text-sm">
                  <div>
                    <p>{booking.date}</p>
                    <p className="text-muted-foreground">{booking.time}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{booking.location}</td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusConfig[booking.status].color}`}>
                    {statusConfig[booking.status].label}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <ActionButtons booking={booking} onApprove={onApprove} onReject={onReject} onReschedule={onReschedule} onComplete={onComplete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {sortedBookings.map((booking) => (
          <div key={booking.id} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
              className="w-full p-4 text-left bg-card hover:bg-muted transition-colors"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <p className="font-semibold">{booking.customerName}</p>
                  <p className="text-sm text-muted-foreground">{booking.package}</p>
                </div>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${statusConfig[booking.status].color}`}>
                  {statusConfig[booking.status].label}
                </span>
              </div>
            </button>

            {expandedId === booking.id && (
              <div className="border-t border-border p-4 bg-muted/30 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Email</p>
                  <p className="text-sm">{booking.customerEmail}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Date & Time</p>
                  <p className="text-sm">{booking.date} at {booking.time}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Location</p>
                  <p className="text-sm">{booking.location}</p>
                </div>
                {booking.notes && (
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold">Notes</p>
                    <p className="text-sm">{booking.notes}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <ActionButtons booking={booking} onApprove={onApprove} onReject={onReject} onReschedule={onReschedule} onComplete={onComplete} compact />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

interface ActionButtonsProps {
  booking: Booking
  onApprove: (booking: Booking) => void
  onReject: (booking: Booking) => void
  onReschedule: (booking: Booking) => void
  onComplete: (booking: Booking) => void
  compact?: boolean
}

function ActionButtons({
  booking,
  onApprove,
  onReject,
  onReschedule,
  onComplete,
  compact = false,
}: ActionButtonsProps) {
  const isCompleted = booking.status === 'completed'
  const isRejected = booking.status === 'rejected'

  if (compact) {
    return (
      <>
        {booking.status === 'pending' && (
          <>
            <button
              onClick={() => onApprove(booking)}
              className="w-full flex items-center justify-center gap-1 px-2 py-1 text-xs bg-green-100 text-green-800 hover:bg-green-200 rounded transition-colors"
            >
              <Check className="w-3 h-3" /> Approve
            </button>
            <button
              onClick={() => onReject(booking)}
              className="w-full flex items-center justify-center gap-1 px-2 py-1 text-xs bg-red-100 text-red-800 hover:bg-red-200 rounded transition-colors"
            >
              <X className="w-3 h-3" /> Reject
            </button>
          </>
        )}
        {booking.status === 'approved' && (
          <>
            <button
              onClick={() => onReschedule(booking)}
              className="w-full flex items-center justify-center gap-1 px-2 py-1 text-xs bg-orange-100 text-orange-800 hover:bg-orange-200 rounded transition-colors"
            >
              <Calendar className="w-3 h-3" /> Reschedule
            </button>
            <button
              onClick={() => onComplete(booking)}
              className="w-full flex items-center justify-center gap-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 hover:bg-blue-200 rounded transition-colors"
            >
              <CheckCircle2 className="w-3 h-3" /> Complete
            </button>
          </>
        )}
      </>
    )
  }

  return (
    <div className="flex gap-2">
      {booking.status === 'pending' && (
        <>
          <button
            onClick={() => onApprove(booking)}
            className="p-1.5 text-green-600 hover:bg-green-100 rounded transition-colors"
            title="Approve"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={() => onReject(booking)}
            className="p-1.5 text-red-600 hover:bg-red-100 rounded transition-colors"
            title="Reject"
          >
            <X className="w-4 h-4" />
          </button>
        </>
      )}
      {booking.status === 'approved' && (
        <>
          <button
            onClick={() => onReschedule(booking)}
            className="p-1.5 text-orange-600 hover:bg-orange-100 rounded transition-colors"
            title="Reschedule"
          >
            <Calendar className="w-4 h-4" />
          </button>
          <button
            onClick={() => onComplete(booking)}
            className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition-colors"
            title="Complete"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  )
}
