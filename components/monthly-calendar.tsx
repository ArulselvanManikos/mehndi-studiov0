'use client'

import { TimeSlot, timeSlotPeriods, slotStatusStyles } from '@/lib/calendar-data'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface MonthlyCalendarProps {
  slots: TimeSlot[]
  currentDate: Date
  onPrevMonth: () => void
  onNextMonth: () => void
  onDateSelect?: (date: Date) => void
}

export function MonthlyCalendar({ slots, currentDate, onPrevMonth, onNextMonth, onDateSelect }: MonthlyCalendarProps) {
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Get slots for each date
  const getSlotsByDate = (date: number) => {
    const dateStr = new Date(year, month, date).toDateString()
    return slots.filter((slot) => slot.date.toDateString() === dateStr)
  }

  const monthName = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' })

  const days = Array.from({ length: 7 }, (_, i) =>
    new Date(2024, 0, i + 1).toLocaleString('default', { weekday: 'short' })
  )

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">{monthName}</h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNextMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {days.map((day) => (
          <div key={day} className="text-center text-sm font-semibold py-3 text-muted-foreground">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells before month starts */}
        {Array.from({ length: firstDay === 0 ? 6 : firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square rounded-lg bg-muted/30"></div>
        ))}

        {/* Days of month */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1
          const daySlots = getSlotsByDate(date)
          const hasBookings = daySlots.some((slot) => slot.status !== 'available')

          return (
            <button
              key={date}
              onClick={() => onDateSelect?.(new Date(year, month, date))}
              className="aspect-square rounded-lg border border-border hover:border-primary/50 bg-background hover:bg-muted transition-all flex flex-col items-center justify-center gap-1 p-2 group"
            >
              <span className="text-sm font-semibold group-hover:text-primary transition-colors">{date}</span>

              {/* Status dots */}
              <div className="flex gap-1">
                {daySlots.slice(0, 3).map((slot) => (
                  <div
                    key={slot.id}
                    className={`w-1.5 h-1.5 rounded-full ${slotStatusStyles[slot.status].dot}`}
                    title={`${slot.period}: ${slot.status}`}
                  ></div>
                ))}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
