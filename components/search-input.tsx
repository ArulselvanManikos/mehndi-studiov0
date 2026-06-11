'use client'

import { useState, useCallback, useMemo } from 'react'
import { Search } from 'lucide-react'

interface SearchProps {
  onSearchChange: (query: string) => void
  placeholder?: string
}

export function SearchInput({ onSearchChange, placeholder = 'Search designs...' }: SearchProps) {
  const [searchQuery, setSearchQuery] = useState('')

  // Debounce the search
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setSearchQuery(value)

      // Debounce with setTimeout
      const timer = setTimeout(() => {
        onSearchChange(value.toLowerCase())
      }, 300)

      return () => clearTimeout(timer)
    },
    [onSearchChange],
  )

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
      <input
        type="text"
        value={searchQuery}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
      />
    </div>
  )
}
