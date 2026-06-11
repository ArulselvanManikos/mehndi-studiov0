'use client'

import { useState } from 'react'
import { AdminLayout } from '@/components/admin-layout'
import { BookingTable } from '@/components/booking-table'
import { BookingFilters } from '@/components/booking-filters'
import { BookingCalendarView } from '@/components/booking-calendar-view'
import { BOOKINGS, Booking, BookingStatus, PackageType } from '@/lib/booking-management-data'
import { Calendar, List, AlertCircle, CheckCircle2, XCircle, Clock } from 'lucide-react'

interface FilterState {
  status: BookingStatus | 'all'
  package: PackageType | 'all'
  dateFrom: string
  dateTo: string
  search: string
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState(BOOKINGS)
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    package: 'all',
    dateFrom: '',
    dateTo: '',
    search: '',
  })
  const [viewMode, setViewMode] = useState<'table' | 'calendar'>('table')
  const [selectedAction, setSelectedAction] = useState<{ type: string; booking: Booking } | null>(null)

  const filteredBookings = bookings.filter((booking) => {
    if (filters.status !== 'all' && booking.status !== filters.status) return false
    if (filters.package !== 'all' && booking.package !== filters.package) return false
    if (filters.dateFrom && booking.date < filters.dateFrom) return false
    if (filters.dateTo && booking.date > filters.dateTo) return false
    if (filters.search) {
      const search = filters.search.toLowerCase()
      return (
        booking.customerName.toLowerCase().includes(search) ||
        booking.customerEmail.toLowerCase().includes(search) ||
        booking.customerPhone.includes(search)
      )
    }
    return true
  })

  const handleApprove = (booking: Booking) => {
    setSelectedAction({ type: 'approve', booking })
  }

  const handleReject = (booking: Booking) => {
    setSelectedAction({ type: 'reject', booking })
  }

  const handleReschedule = (booking: Booking) => {
    setSelectedAction({ type: 'reschedule', booking })
  }

  const handleComplete = (booking: Booking) => {
    setSelectedAction({ type: 'complete', booking })
  }

  const confirmAction = (newStatus: BookingStatus, newDate?: string) => {
    if (!selectedAction) return

    setBookings(
      bookings.map((b) =>
        b.id === selectedAction.booking.id ? { ...b, status: newStatus, date: newDate || b.date } : b,
      ),
    )
    setSelectedAction(null)
  }

  // Stats
  const stats = {
    pending: bookings.filter((b) => b.status === 'pending').length,
    approved: bookings.filter((b) => b.status === 'approved').length,
    completed: bookings.filter((b) => b.status === 'completed').length,
    rejected: bookings.filter((b) => b.status === 'rejected').length,
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Bookings Management</h1>
          <p className="text-muted-foreground">Manage and track all customer bookings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Clock, label: 'Pending', count: stats.pending, color: 'bg-yellow-100 text-yellow-700' },
            { icon: AlertCircle, label: 'Approved', count: stats.approved, color: 'bg-blue-100 text-blue-700' },
            { icon: CheckCircle2, label: 'Completed', count: stats.completed, color: 'bg-green-100 text-green-700' },
            { icon: XCircle, label: 'Rejected', count: stats.rejected, color: 'bg-red-100 text-red-700' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-lg p-4 ${stat.color}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium opacity-75">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.count}</p>
                </div>
                <stat.icon className="w-8 h-8 opacity-50" />
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <BookingFilters onFilterChange={setFilters} />

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border hover:bg-muted'
            }`}
          >
            <List className="w-4 h-4" />
            Table View
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'calendar'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border hover:bg-muted'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Calendar View
          </button>
        </div>

        {/* Content */}
        {viewMode === 'table' ? (
          <div className="bg-card rounded-lg border border-border">
            <BookingTable
              bookings={filteredBookings}
              onApprove={handleApprove}
              onReject={handleReject}
              onReschedule={handleReschedule}
              onComplete={handleComplete}
            />
          </div>
        ) : (
          <BookingCalendarView bookings={bookings} />
        )}

        {/* Action Modal */}
        {selectedAction && (
          <ActionModal
            action={selectedAction}
            onConfirm={confirmAction}
            onCancel={() => setSelectedAction(null)}
          />
        )}
      </div>
    </AdminLayout>
  )
}

interface ActionModalProps {
  action: { type: string; booking: Booking }
  onConfirm: (status: BookingStatus, newDate?: string) => void
  onCancel: () => void
}

function ActionModal({ action, onConfirm, onCancel }: ActionModalProps) {
  const [newDate, setNewDate] = useState(action.booking.date)

  const getModalContent = () => {
    switch (action.type) {
      case 'approve':
        return {
          title: 'Approve Booking',
          message: `Are you sure you want to approve the booking for ${action.booking.customerName}?`,
          color: 'bg-green-100 text-green-800',
          action: 'Approve',
        }
      case 'reject':
        return {
          title: 'Reject Booking',
          message: `Are you sure you want to reject the booking for ${action.booking.customerName}?`,
          color: 'bg-red-100 text-red-800',
          action: 'Reject',
        }
      case 'complete':
        return {
          title: 'Mark as Complete',
          message: `Mark the booking for ${action.booking.customerName} as completed?`,
          color: 'bg-blue-100 text-blue-800',
          action: 'Complete',
        }
      case 'reschedule':
        return {
          title: 'Reschedule Booking',
          message: `Reschedule the booking for ${action.booking.customerName}?`,
          color: 'bg-orange-100 text-orange-800',
          action: 'Reschedule',
          showDatePicker: true,
        }
      default:
        return null
    }
  }

  const content = getModalContent()
  if (!content) return null

  const handleConfirm = () => {
    const statusMap = {
      approve: 'approved' as BookingStatus,
      reject: 'rejected' as BookingStatus,
      complete: 'completed' as BookingStatus,
      reschedule: 'rescheduled' as BookingStatus,
    }
    onConfirm(statusMap[action.type as keyof typeof statusMap], newDate)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full mx-4">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${content.color} mb-4`}>
          {action.type === 'approve' && <CheckCircle2 className="w-6 h-6" />}
          {action.type === 'reject' && <XCircle className="w-6 h-6" />}
          {action.type === 'complete' && <CheckCircle2 className="w-6 h-6" />}
          {action.type === 'reschedule' && <Calendar className="w-6 h-6" />}
        </div>

        <h3 className="text-lg font-bold mb-3">{content.title}</h3>
        <p className="text-muted-foreground mb-6">{content.message}</p>

        {content.showDatePicker && (
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">New Date</label>
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none"
            />
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-colors font-medium"
          >
            {content.action}
          </button>
        </div>
      </div>
    </div>
  )
}

