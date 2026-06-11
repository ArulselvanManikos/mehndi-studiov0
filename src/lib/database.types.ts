export type UUID = string

export interface User {
  id: UUID
  email: string
  full_name?: string
  phone?: string
  role?: 'admin' | 'customer' | string
  metadata?: Record<string, any>
  created_at?: string
}

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed'

export interface Booking {
  id: UUID
  user_id?: UUID | null
  status: BookingStatus
  scheduled_for: string // date
  slot: string
  slot_start?: string | null
  slot_end?: string | null
  distance_km?: number | null
  travel_time_seconds?: number | null
  price?: number | null
  notes?: string | null
  created_at?: string
  updated_at?: string
}

export interface GalleryImage {
  id: UUID
  filename: string
  url: string
  alt_text?: string
  category?: string
  featured?: boolean
  uploaded_by?: UUID | null
  metadata?: Record<string, any>
  uploaded_at?: string
}

export interface Post {
  id: UUID
  title: string
  slug: string
  content?: string
  excerpt?: string
  meta_title?: string
  meta_description?: string
  og_image?: string
  published?: boolean
  published_at?: string | null
  author_id?: UUID | null
  created_at?: string
  updated_at?: string
}

export interface Testimonial {
  id: UUID
  name: string
  content: string
  rating?: number
  published?: boolean
  created_at?: string
}
