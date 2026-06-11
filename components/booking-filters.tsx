'use client'

import { Search, X } from 'lucide-react'
import { BookingStatus, PackageType } from '@/lib/booking-management-data'
import { useState } from 'react'

interface FilterState {
  status: BookingStatus | 'all'
  package: PackageType | 'all'
  dateFrom: string
  dateTo: string
  search: string
}

interface BookingFiltersProps {
  onFilterChange: (filters: FilterState) => void
}

const statuses: (BookingStatus | 'all')[] = ['all', 'pending', 'approved', 'rejected', 'completed', 'rescheduled']
const packages: (PackageType | 'all')[] = ['all', 'Bridal', 'Engagement', 'Arabic', 'Festival', 'Group Event']

export function BookingFilters({ onFilterChange }: BookingFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    package: 'all',
    dateFrom: '',
    dateTo: '',
    search: '',
  })

  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFilterChange(updated)
  }

  const handleReset = () => {
    const reset: FilterState = {
      status: 'all',
      package: 'all',
      dateFrom: '',
      dateTo: '',
      search: '',
    }
    setFilters(reset)
    onFilterChange(reset)
  }

  const hasActiveFilters =
    filters.status !== 'all' || filters.package !== 'all' || filters.dateFrom || filters.dateTo || filters.search

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search customer name, email, phone..."
            value={filters.search}
            onChange={(e) => handleFilterChange({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors font-medium"
        >
          Filters
        </button>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-lg border border-border bg-muted/30">
          {/* Status Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange({ status: e.target.value as FilterState['status'] })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors text-sm"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Package Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">Package</label>
            <select
              value={filters.package}
              onChange={(e) => handleFilterChange({ package: e.target.value as FilterState['package'] })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors text-sm"
            >
              {packages.map((p) => (
                <option key={p} value={p}>
                  {p === 'all' ? 'All Packages' : p}
                </option>
              ))}
            </select>
          </div>

          {/* Date From */}
          <div>
            <label className="block text-sm font-semibold mb-2">From Date</label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange({ dateFrom: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors text-sm"
            />
          </div>

          {/* Date To */}
          <div>
            <label className="block text-sm font-semibold mb-2">To Date</label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange({ dateTo: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors text-sm"
            />
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 items-center">
          {filters.search && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Search: {filters.search}
              <button onClick={() => handleFilterChange({ search: '' })} className="hover:opacity-70">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.status !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
              Status: {filters.status}
              <button onClick={() => handleFilterChange({ status: 'all' })} className="hover:opacity-70">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.package !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
              {filters.package}
              <button onClick={() => handleFilterChange({ package: 'all' })} className="hover:opacity-70">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {(filters.dateFrom || filters.dateTo) && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-medium">
              Date Range
              <button
                onClick={() => handleFilterChange({ dateFrom: '', dateTo: '' })}
                className="hover:opacity-70"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={handleReset}
            className="px-3 py-1 rounded-full text-sm font-medium border border-border hover:bg-muted transition-colors"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  )
}
