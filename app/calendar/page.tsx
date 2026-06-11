'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MonthlyCalendar } from '@/components/monthly-calendar'
import { WeeklyCalendar } from '@/components/weekly-calendar'
import { generateCalendarData, slotStatusStyles, timeSlotPeriods } from '@/lib/calendar-data'
import { Calendar, Clock, AlertCircle } from 'lucide-react'

type ViewType = 'monthly' | 'weekly'

export default function BookingCalendarPage() {
  const [view, setView] = useState<ViewType>('monthly')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  // Generate calendar data
  const calendarSlots = useMemo(() => generateCalendarData(), [])

  // Get slots for selected date
  const selectedDateSlots = useMemo(() => {
    if (!selectedDate) return []
    return calendarSlots.filter((slot) => slot.date.toDateString() === selectedDate.toDateString())
  }, [selectedDate, calendarSlots])

  // Upcoming bookings (next 5 booked/pending slots)
  const upcomingBookings = useMemo(() => {
    const today = new Date()
    return calendarSlots
      .filter((slot) => slot.date >= today && slot.status !== 'available')
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 5)
  }, [calendarSlots])

  // Statistics
  const stats = useMemo(() => {
    const nextMonth = calendarSlots.filter(
      (slot) => slot.date.getMonth() === currentDate.getMonth() && slot.date.getFullYear() === currentDate.getFullYear()
    )
    return {
      available: nextMonth.filter((s) => s.status === 'available').length,
      booked: nextMonth.filter((s) => s.status === 'booked').length,
      pending: nextMonth.filter((s) => s.status === 'pending').length,
    }
  }, [calendarSlots, currentDate])

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() - 7)
    setCurrentDate(newDate)
  }

  const handleNextWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + 7)
    setCurrentDate(newDate)
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">APPOINTMENT CALENDAR</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-4">Booking Calendar</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View available slots, check booking status, and plan your mehndi appointment.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* View Toggle */}
            <div className="flex gap-2 bg-muted p-1 rounded-lg">
              <button
                onClick={() => setView('monthly')}
                className={`px-4 py-2 rounded-md transition-colors font-medium text-sm ${
                  view === 'monthly'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted/50'
                }`}
              >
                Monthly View
              </button>
              <button
                onClick={() => setView('weekly')}
                className={`px-4 py-2 rounded-md transition-colors font-medium text-sm ${
                  view === 'weekly'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted/50'
                }`}
              >
                Weekly View
              </button>
            </div>

            {/* Today Button */}
            <button
              onClick={handleToday}
              className="px-4 py-2 border border-border hover:bg-muted text-foreground rounded-lg transition-colors font-medium text-sm"
            >
              Today
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-2">
              {view === 'monthly' ? (
                <MonthlyCalendar
                  slots={calendarSlots}
                  currentDate={currentDate}
                  onPrevMonth={handlePrevMonth}
                  onNextMonth={handleNextMonth}
                  onDateSelect={setSelectedDate}
                />
              ) : (
                <WeeklyCalendar
                  slots={calendarSlots}
                  currentDate={currentDate}
                  onPrevWeek={handlePrevWeek}
                  onNextWeek={handleNextWeek}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Legend */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Status Legend
                </h3>
                <div className="space-y-4">
                  {(['available', 'pending', 'booked'] as const).map((status) => (
                    <div key={status} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${slotStatusStyles[status].dot}`}></div>
                      <div>
                        <p className="text-sm font-semibold capitalize">{status}</p>
                        <p className="text-xs text-muted-foreground">
                          {status === 'available' && 'Slot is open for booking'}
                          {status === 'pending' && 'Booking is pending confirmation'}
                          {status === 'booked' && 'Slot is fully booked'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistics */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Current Month Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Available Slots</span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.available}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Pending Bookings</span>
                    <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Booked Slots</span>
                    <span className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.booked}</span>
                  </div>
                </div>
              </div>

              {/* Time Slots Info */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Time Slots
                </h3>
                <div className="space-y-3">
                  {Object.entries(timeSlotPeriods).map(([key, period]) => (
                    <div key={key} className="text-sm">
                      <p className="font-semibold">{period.label}</p>
                      <p className="text-muted-foreground">{period.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Date Details */}
              {selectedDate && selectedDateSlots.length > 0 && (
                <div className="rounded-2xl border border-border bg-primary/5 border-primary/20 p-6">
                  <h3 className="font-bold text-lg mb-4">
                    {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </h3>
                  <div className="space-y-3">
                    {selectedDateSlots.map((slot) => {
                      const period = timeSlotPeriods[slot.period]
                      const statusStyle = slotStatusStyles[slot.status]
                      return (
                        <div key={slot.id} className="text-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`}></span>
                            <p className="font-semibold">{period.label}</p>
                            <span className={`ml-auto px-2 py-0.5 rounded text-xs font-medium ${statusStyle.badge}`}>
                              {slot.status}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground ml-4">{period.time}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Upcoming Bookings */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-bold text-lg mb-6">Upcoming Bookings</h3>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingBookings.map((booking) => {
                      const period = timeSlotPeriods[booking.period]
                      const statusStyle = slotStatusStyles[booking.status]
                      return (
                        <div key={booking.id} className={`p-3 rounded-lg border ${statusStyle.card}`}>
                          <p className="text-xs font-semibold">
                            {booking.date.toLocaleDateString('default', { month: 'short', day: 'numeric' })}
                          </p>
                          <p className="text-sm font-medium">{period.label}</p>
                          <span className={`inline-block mt-2 px-2 py-0.5 rounded text-xs font-medium ${statusStyle.badge}`}>
                            {booking.status}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No upcoming bookings</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
