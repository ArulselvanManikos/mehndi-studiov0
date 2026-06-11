'use client'

export type SlotStatus = 'available' | 'booked' | 'pending'

export interface TimeSlot {
  id: string
  date: Date
  period: 'morning' | 'afternoon' | 'night'
  status: SlotStatus
  bookedCount?: number
  totalCapacity?: number
}

export const timeSlotPeriods = {
  morning: { label: 'Morning', time: '9 AM - 12 PM', icon: '🌅' },
  afternoon: { label: 'Afternoon', time: '12 PM - 5 PM', icon: '☀️' },
  night: { label: 'Night', time: '5 PM - 9 PM', icon: '🌙' },
}

// Generate 90 days of booking data
export function generateCalendarData(): TimeSlot[] {
  const slots: TimeSlot[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < 90; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() + i)

    // Skip Sundays (index 0)
    if (date.getDay() === 0) continue

    const periods: ('morning' | 'afternoon' | 'night')[] = ['morning', 'afternoon', 'night']

    periods.forEach((period) => {
      const rand = Math.random()
      let status: SlotStatus
      let bookedCount = 0

      if (rand < 0.4) {
        status = 'available'
      } else if (rand < 0.7) {
        status = 'booked'
        bookedCount = Math.floor(Math.random() * 2) + 2
      } else {
        status = 'pending'
        bookedCount = 1
      }

      slots.push({
        id: `${date.toISOString()}-${period}`,
        date: new Date(date),
        period,
        status,
        bookedCount,
        totalCapacity: 3,
      })
    })
  }

  return slots
}

export const slotStatusStyles = {
  available: {
    badge: 'bg-green-500/20 text-green-700 dark:text-green-400',
    dot: 'bg-green-500',
    card: 'border-green-200 dark:border-green-900/30 hover:border-green-400',
    text: 'text-green-700 dark:text-green-400',
  },
  booked: {
    badge: 'bg-red-500/20 text-red-700 dark:text-red-400',
    dot: 'bg-red-500',
    card: 'border-red-200 dark:border-red-900/30 opacity-60',
    text: 'text-red-700 dark:text-red-400',
  },
  pending: {
    badge: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
    dot: 'bg-yellow-500',
    card: 'border-yellow-200 dark:border-yellow-900/30 hover:border-yellow-400',
    text: 'text-yellow-700 dark:text-yellow-400',
  },
}
