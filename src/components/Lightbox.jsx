
import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, index, setIndex, onClose }) {
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        setIndex(i => (i + 1) % items.length)
      }
      if (e.key === 'ArrowLeft') {
        setIndex(i => (i - 1 + items.length) % items.length)
      }
    }

    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [items.length, onClose, setIndex])

  const item = items[index]

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      onClick={onClose}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close"
      >
        <X />
      </button>

      <button
        className="lightbox-arrow prev"
        onClick={e => {
          e.stopPropagation()
          setIndex(i => (i - 1 + items.length) % items.length)
        }}
        aria-label="Previous"
      >
        <ChevronLeft />
      </button>

      <div
        className="lightbox-content"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.caption}
          onError={e => console.error('Image failed:', item.src)}
        />

        <p className="mono">
          {item.date} / {item.category}
        </p>

        <h3>{item.caption}</h3>
      </div>

      <button
        className="lightbox-arrow next"
        onClick={e => {
          e.stopPropagation()
          setIndex(i => (i + 1) % items.length)
        }}
        aria-label="Next"
      >
        <ChevronRight />
      </button>
    </div>
  )
}
