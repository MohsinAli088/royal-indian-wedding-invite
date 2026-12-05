import { useEffect } from 'react'
import { ProgressiveImage } from './Skeleton'

export function Lightbox({ photos, activeIndex, onClose, onPrev, onNext }) {
  const isOpen = activeIndex !== null && photos[activeIndex]

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose, onNext, onPrev])

  if (!isOpen) return null

  const photo = photos[activeIndex]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${activeIndex + 1} of ${photos.length}: ${photo.caption}`}
      onClick={onClose}
      className="lightbox show fixed inset-0 z-[60] grid place-items-center bg-[rgba(20,3,7,0.94)] p-4 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[82vh] max-w-full items-center justify-center overflow-hidden rounded-[6px]"
      >
        <ProgressiveImage
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={1000}
          height={667}
          loading="eager"
          fetchPriority="high"
          className="max-h-[82vh] max-w-full rounded-[6px] border-2 border-gold object-contain"
        />
      </div>

      <button
        type="button"
        aria-label="Close lightbox"
        onClick={onClose}
        className="lb-close absolute top-3 right-3 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-gold bg-maroon text-[1.2rem] text-gold-soft sm:top-4 sm:right-4 sm:h-11 sm:w-11"
      >
        ×
      </button>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        className="lb-prev absolute top-1/2 left-2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gold bg-maroon text-[1.2rem] text-gold-soft sm:left-3 sm:h-11 sm:w-11"
      >
        ‹
      </button>

      <button
        type="button"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        className="lb-next absolute top-1/2 right-2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gold bg-maroon text-[1.2rem] text-gold-soft sm:right-3 sm:h-11 sm:w-11"
      >
        ›
      </button>
    </div>
  )
}
