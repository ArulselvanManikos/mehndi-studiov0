'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Booking } from '@/lib/booking-management-data'
import { useState } from 'react'

interface BookingCalendarViewProps {
  bookings: Booking[]
  onDateSelect?: (date: string) => void
}

export function BookingCalendarView({ bookings, onDateSelect }: BookingCalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()

  const bookingsByDate: Record<string, Booking[]> = {}
  bookings.forEach((booking) => {
    if (!bookingsByDate[booking.date]) {
      bookingsByDate[booking.date] = []
    }
    bookingsByDate[booking.date].push(booking)
  })

  const days = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const getStatusCounts = (date: string) => {
    const dayBookings = bookingsByDate[date] || []
    return {
      pending: dayBookings.filter((b) => b.status === 'pending').length,
      approved: dayBookings.filter((b) => b.status === 'approved').length,
      completed: dayBookings.filter((b) => b.status === 'completed').length,
      rejected: dayBookings.filter((b) => b.status === 'rejected').length,
    }
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const dateStr = (day: number) => {
    return new Date(year, month, day).toISOString().split('T')[0]
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">
          {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center font-semibold text-sm text-muted-foreground">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />
          }

          const date = dateStr(day)
          const counts = getStatusCounts(date)
          const totalBookings = Object.values(counts).reduce((a, b) => a + b, 0)
          const isSelected = selectedDate === date

          return (
            <button
              key={day}
              onClick={() => {
                setSelectedDate(date)
                onDateSelect?.(date)
              }}
              className={`aspect-square p-2 rounded-lg border-2 transition-all flex flex-col items-center justify-center text-sm ${
                isSelected
                  ? 'border-primary bg-primary/10'
                  : totalBookings > 0
                    ? 'border-border hover:border-primary/50 bg-muted/50'
                    : 'border-border hover:border-primary/30'
              }`}
            >
              <span className="font-semibold text-base">{day}</span>
              {totalBookings > 0 && (
                <div className="flex gap-0.5 mt-1">
                  {counts.pending > 0 && <div className="w-1 h-1 rounded-full bg-yellow-500" />}
                  {counts.approved > 0 && <div className="w-1 h-1 rounded-full bg-blue-500" />}
                  {counts.completed > 0 && <div className="w-1 h-1 rounded-full bg-green-500" />}
                  {counts.rejected > 0 && <div className="w-1 h-1 rounded-full bg-red-500" />}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <span className="text-xs font-medium">Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-xs font-medium">Approved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs font-medium">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-xs font-medium">Rejected</span>
        </div>
      </div>
    </div>
  )
}
