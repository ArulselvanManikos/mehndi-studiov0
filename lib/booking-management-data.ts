export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed' | 'rescheduled'
export type PackageType = 'Bridal' | 'Engagement' | 'Arabic' | 'Festival' | 'Group Event'

export interface Booking {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  package: PackageType
  date: string
  time: string
  location: string
  status: BookingStatus
  notes?: string
  createdAt: string
  bookedSlots: number
}

const packages: PackageType[] = ['Bridal', 'Engagement', 'Arabic', 'Festival', 'Group Event']
const statuses: BookingStatus[] = ['pending', 'approved', 'rejected', 'completed', 'rescheduled']

const customerNames = [
  'Sarah Johnson', 'Aisha Khan', 'Fatima Ali', 'Zahra Ahmed', 'Noor Hassan',
  'Leila Mohamed', 'Hana Ibrahim', 'Amira Salem', 'Dina Malik', 'Yasmin Omar'
]

export function generateBookings(): Booking[] {
  const bookings: Booking[] = []
  const now = new Date()

  for (let i = 0; i < 32; i++) {
    const date = new Date(now)
    date.setDate(date.getDate() + (i - 5))

    bookings.push({
      id: `booking-${i + 1}`,
      customerName: customerNames[i % customerNames.length],
      customerEmail: `customer${i + 1}@example.com`,
      customerPhone: `+1 (${200 + i}) ${123 + i}-${4567 + i}`,
      package: packages[i % packages.length],
      date: date.toISOString().split('T')[0],
      time: ['09:00', '12:00', '17:00'][i % 3],
      location: ['Downtown Studio', 'Midtown Venue', 'Uptown Loft', 'Beach Resort'][i % 4],
      status: statuses[i % statuses.length],
      notes: i % 3 === 0 ? 'Custom design preferred' : undefined,
      createdAt: new Date(date.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      bookedSlots: Math.ceil(Math.random() * 3),
    })
  }

  return bookings.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export const BOOKINGS = generateBookings()
