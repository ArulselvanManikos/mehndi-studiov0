'use client'

import { useState, useEffect } from 'react'
import { X, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LightboxProps {
  isOpen: boolean
  image: string
  title: string
  onClose: () => void
}

export function Lightbox({ isOpen, image, title, onClose }: LightboxProps) {
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = 'unset'
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleZoom = (direction: 'in' | 'out') => {
    setZoom((prev) => {
      const newZoom = direction === 'in' ? prev + 0.5 : prev - 0.5
      return Math.max(1, Math.min(3, newZoom))
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X size={24} />
        </button>

        {/* Image Container */}
        <div className="relative flex items-center justify-center max-w-4xl max-h-screen overflow-auto">
          <div
            className="relative w-96 h-96 rounded-lg overflow-hidden transition-transform duration-200 flex items-center justify-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <div className="text-8xl text-center">{image}</div>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-full">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleZoom('out')}
            disabled={zoom <= 1}
            className="text-white hover:bg-white/20"
          >
            <ZoomOut size={20} />
          </Button>

          <span className="text-white text-center min-w-[40px] flex items-center justify-center">
            {Math.round(zoom * 100)}%
          </span>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleZoom('in')}
            disabled={zoom >= 3}
            className="text-white hover:bg-white/20"
          >
            <ZoomIn size={20} />
          </Button>
        </div>

        {/* Title */}
        <div className="absolute top-4 left-4 text-white max-w-md">
          <h2 className="text-xl font-semibold text-balance">{title}</h2>
        </div>
      </div>
    </div>
  )
}
