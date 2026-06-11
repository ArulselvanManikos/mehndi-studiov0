'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Lightbox } from '@/components/lightbox'
import { SearchInput } from '@/components/search-input'
import { GALLERY_ITEMS, type GalleryItem } from '@/lib/gallery-data'

const CATEGORIES = ['All', 'Bridal', 'Arabic', 'Traditional', 'Engagement', 'Festival', 'Minimal'] as const
const ITEMS_PER_PAGE = 12

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [displayedItems, setDisplayedItems] = useState<GalleryItem[]>([])
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE)
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null)
  const observerTarget = useRef<HTMLDivElement>(null)

  // Filter items based on category and search
  const filteredItems = useCallback(() => {
    let items = GALLERY_ITEMS

    // Filter by category
    if (selectedCategory !== 'All') {
      items = items.filter((item) => item.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery) ||
          item.description.toLowerCase().includes(searchQuery) ||
          item.tags.some((tag) => tag.toLowerCase().includes(searchQuery)),
      )
    }

    return items
  }, [selectedCategory, searchQuery])

  // Update displayed items when filters change or displayCount changes
  useEffect(() => {
    const filtered = filteredItems()
    setDisplayedItems(filtered.slice(0, displayCount))
  }, [displayCount, filteredItems])

  // Reset display count when filters change
  useEffect(() => {
    setDisplayCount(ITEMS_PER_PAGE)
  }, [selectedCategory, searchQuery])

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && displayCount < filteredItems().length) {
          setDisplayCount((prev) => prev + ITEMS_PER_PAGE)
        }
      },
      { threshold: 0.1 },
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current)
      }
    }
  }, [displayCount, filteredItems])

  const totalFiltered = filteredItems().length
  const hasMore = displayCount < totalFiltered

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">PORTFOLIO</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-4">Design Gallery</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of stunning mehndi designs across various styles and occasions.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <SearchInput onSearchChange={setSearchQuery} placeholder="Search designs by name, tags..." />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 text-sm ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80 border border-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {displayedItems.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {displayedItems.length} of {totalFiltered} designs
              </div>

              {/* Masonry Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
                {displayedItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedImage(item)}
                    className="group cursor-pointer h-80 rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-gradient-to-br hover:-translate-y-1"
                    style={{
                      backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                    }}
                  >
                    <div
                      className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${item.color} transition-all duration-300 group-hover:scale-105`}
                    >
                      <div className="text-center">
                        <div className="text-7xl mb-4">{item.image}</div>
                        <h3 className="text-white font-semibold text-lg text-balance px-4">{item.title}</h3>
                      </div>
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-full">
                        <p className="text-white text-sm mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span key={tag} className="inline-block px-2 py-1 bg-white/20 backdrop-blur text-white text-xs rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Infinite Scroll Trigger */}
              <div ref={observerTarget} className="mt-12 flex justify-center">
                {hasMore ? (
                  <div className="inline-flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <span className="text-sm">Loading more designs...</span>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    <p>All designs loaded</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold mb-2">No Designs Found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or category filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        isOpen={selectedImage !== null}
        image={selectedImage?.image || ''}
        title={selectedImage?.title || ''}
        onClose={() => setSelectedImage(null)}
      />

      <Footer />
    </main>
  )
}
