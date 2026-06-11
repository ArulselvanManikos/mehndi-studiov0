'use client'

import { TimeSlot, timeSlotPeriods } from '@/lib/calendar-data'
import { TimeSlotCard } from './time-slot-card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface WeeklyCalendarProps {
  slots: TimeSlot[]
  currentDate: Date
  onPrevWeek: () => void
  onNextWeek: () => void
}

export function WeeklyCalendar({ slots, currentDate, onPrevWeek, onNextWeek }: WeeklyCalendarProps) {
  // Get start of week (Monday)
  const getWeekStart = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    return new Date(d.setDate(diff))
  }

  const weekStart = getWeekStart(new Date(currentDate))
  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(weekStart)
    date.setDate(date.getDate() + i)
    return date
  })

  // Filter out Sundays
  const workingDays = weekDays.filter((d) => d.getDay() !== 0)

  const getSlotsByDateAndPeriod = (date: Date, period: string) => {
    return slots.find(
      (slot) =>
        slot.date.toDateString() === date.toDateString() &&
        slot.period === period
    )
  }

  const formatDateRange = () => {
    const start = workingDays[0]
    const end = workingDays[workingDays.length - 1]
    return `${start.toLocaleDateString('default', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('default', { month: 'short', day: 'numeric' })}`
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">{formatDateRange()}</h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevWeek}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Previous week"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNextWeek}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Next week"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Weekly grid */}
      <div className="grid md:grid-cols-5 gap-4 overflow-x-auto">
        {workingDays.map((date) => (
          <div key={date.toDateString()} className="flex-shrink-0 md:flex-shrink">
            {/* Day header */}
            <div className="mb-4 p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-sm font-semibold">{date.toLocaleDateString('default', { weekday: 'short' })}</p>
              <p className="text-xl font-bold text-primary">{date.getDate()}</p>
              <p className="text-xs text-muted-foreground">{date.toLocaleDateString('default', { month: 'short' })}</p>
            </div>

            {/* Time slots */}
            <div className="space-y-3 min-w-max md:min-w-0">
              {(['morning', 'afternoon', 'night'] as const).map((period) => {
                const slot = getSlotsByDateAndPeriod(date, period)
                return (
                  <TimeSlotCard
                    key={`${date.toDateString()}-${period}`}
                    period={period}
                    status={slot?.status || 'available'}
                    date={date}
                    bookedCount={slot?.bookedCount}
                    totalCapacity={slot?.totalCapacity}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
