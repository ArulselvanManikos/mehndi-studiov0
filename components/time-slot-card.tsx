'use client'

import { SlotStatus, timeSlotPeriods, slotStatusStyles } from '@/lib/calendar-data'

interface TimeSlotCardProps {
  period: 'morning' | 'afternoon' | 'night'
  status: SlotStatus
  date: Date
  bookedCount?: number
  totalCapacity?: number
  onClick?: () => void
}

export function TimeSlotCard({ period, status, date, bookedCount = 0, totalCapacity = 3, onClick }: TimeSlotCardProps) {
  const periodInfo = timeSlotPeriods[period]
  const styles = slotStatusStyles[status]
  const isDisabled = status === 'booked'

  const getStatusLabel = () => {
    if (status === 'available') return 'Available'
    if (status === 'booked') return `Fully Booked`
    return 'Pending'
  }

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`w-full p-4 rounded-lg border-2 transition-all text-left ${styles.card} ${
        isDisabled ? 'cursor-not-allowed' : 'hover:shadow-md cursor-pointer'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-2xl mb-2">{periodInfo.icon}</div>
          <h4 className="font-semibold text-sm">{periodInfo.label}</h4>
          <p className="text-xs text-muted-foreground">{periodInfo.time}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${styles.badge}`}>
          {getStatusLabel()}
        </span>
      </div>

      {status !== 'available' && (
        <div className="text-xs text-muted-foreground">
          {status === 'booked' && `${totalCapacity}/${totalCapacity} booked`}
          {status === 'pending' && `${bookedCount}/${totalCapacity} tentative`}
        </div>
      )}

      {status === 'available' && (
        <div className="text-xs text-green-700 dark:text-green-400 font-medium">Click to book</div>
      )}
    </button>
  )
}
