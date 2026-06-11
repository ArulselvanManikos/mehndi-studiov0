'use client'

import { AdminLayout } from '@/components/admin-layout'
import { Calendar, Users, BookOpen, Star, TrendingUp, Clock } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Bookings',
      value: '24',
      change: '+12%',
      icon: BookOpen,
      color: 'bg-blue-500/10 text-blue-500',
    },
    {
      title: 'Customers',
      value: '18',
      change: '+5%',
      icon: Users,
      color: 'bg-purple-500/10 text-purple-500',
    },
    {
      title: 'Revenue',
      value: '$2,840',
      change: '+23%',
      icon: TrendingUp,
      color: 'bg-green-500/10 text-green-500',
    },
    {
      title: 'Avg Rating',
      value: '4.8',
      change: '+0.2',
      icon: Star,
      color: 'bg-yellow-500/10 text-yellow-500',
    },
  ]

  const recentBookings = [
    {
      id: 1,
      customer: 'Sarah Johnson',
      package: 'Bridal',
      date: 'Dec 25, 2024',
      time: '2:00 PM',
      status: 'Confirmed',
    },
    {
      id: 2,
      customer: 'Fatima Khan',
      package: 'Engagement',
      date: 'Dec 24, 2024',
      time: '10:00 AM',
      status: 'Completed',
    },
    {
      id: 3,
      customer: 'Aisha Patel',
      package: 'Arabic',
      date: 'Dec 23, 2024',
      time: '4:00 PM',
      status: 'Pending',
    },
    {
      id: 4,
      customer: 'Zahra Ahmed',
      package: 'Festival',
      date: 'Dec 22, 2024',
      time: '6:00 PM',
      status: 'Completed',
    },
    {
      id: 5,
      customer: 'Mona Hassan',
      package: 'Group Event',
      date: 'Dec 21, 2024',
      time: '3:00 PM',
      status: 'Confirmed',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-500/10 text-green-700 dark:text-green-400'
      case 'Completed':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
      case 'Pending':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400'
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400'
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.title} className="bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">{stat.change} from last month</p>
              </div>
            )
          })}
        </div>

        {/* Recent Bookings & Calendar */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Bookings Table */}
          <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-bold">Recent Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Customer</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Package</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Date & Time</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium">{booking.customer}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{booking.package}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-muted-foreground" />
                          <span>{booking.date} at {booking.time}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calendar Preview */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-6">
              <Calendar size={20} className="text-primary" />
              <h3 className="text-lg font-bold">Quick Calendar</h3>
            </div>

            {/* Mini Calendar */}
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm font-semibold mb-3">December 2024</p>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                    <div key={day} className="text-xs font-semibold text-muted-foreground h-8 flex items-center justify-center">
                      {day}
                    </div>
                  ))}
                  {[...Array(31)].map((_, i) => {
                    const date = i + 1
                    const isToday = date === 20
                    const hasBooking = [21, 22, 23, 24, 25].includes(date)
                    return (
                      <div
                        key={date}
                        className={`h-8 flex items-center justify-center rounded text-xs font-medium cursor-pointer transition-colors ${
                          isToday
                            ? 'bg-primary text-primary-foreground'
                            : hasBooking
                              ? 'bg-primary/20 text-primary'
                              : 'hover:bg-muted'
                        }`}
                      >
                        {date}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="border-t border-border pt-4">
                <h4 className="text-sm font-semibold mb-3">Upcoming Events</h4>
                <div className="space-y-2">
                  {[
                    { date: 'Dec 21', time: '3:00 PM', customer: 'Mona Hassan' },
                    { date: 'Dec 22', time: '6:00 PM', customer: 'Zahra Ahmed' },
                    { date: 'Dec 23', time: '4:00 PM', customer: 'Aisha Patel' },
                  ].map((event, i) => (
                    <div key={i} className="p-2 bg-muted/50 rounded text-xs">
                      <p className="font-medium">{event.date} at {event.time}</p>
                      <p className="text-muted-foreground">{event.customer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="text-xl font-bold mb-6">Booking Trends</h3>
          <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp size={48} className="text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">Chart visualization</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
