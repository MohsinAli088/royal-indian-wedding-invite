import { useEffect, useRef, useState } from 'react'
import { ProgressiveImage } from './Skeleton'

export function GallerySection({ moments, onOpenLightbox }) {
  const reelRef = useRef(null)
  const dragStateRef = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })
  const [activeIndex, setActiveIndex] = useState(0)
  const [isGrabbing, setIsGrabbing] = useState(false)

  useEffect(() => {
    const reel = reelRef.current
    if (!reel) return

    const updateActive = () => {
      const children = Array.from(reel.children)
      if (!children.length) return
      const center = reel.scrollLeft + reel.clientWidth / 2
      let bestIdx = 0
      let bestDist = Infinity
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2
        const dist = Math.abs(childCenter - center)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = idx
        }
      })
      setActiveIndex(bestIdx)
    }

    updateActive()
    reel.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      reel.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [moments.photos.length])

  const scrollToSlide = (idx) => {
    const reel = reelRef.current
    if (!reel) return
    const target = reel.children[idx]
    if (!target) return
    const left = target.offsetLeft - (reel.clientWidth - target.offsetWidth) / 2
    reel.scrollTo({ left, behavior: 'smooth' })
  }

  const handleMouseDown = (e) => {
    if (e.button !== 0) return
    const reel = reelRef.current
    if (!reel) return
    dragStateRef.current = {
      down: true,
      startX: e.pageX,
      scrollLeft: reel.scrollLeft,
      moved: false,
    }
    setIsGrabbing(true)
  }

  const handleMouseMove = (e) => {
    const st = dragStateRef.current
    if (!st.down) return
    const reel = reelRef.current
    if (!reel) return
    const dx = e.pageX - st.startX
    if (Math.abs(dx) > 5) {
      st.moved = true
    }
    reel.scrollLeft = st.scrollLeft - dx
  }

  const endDrag = () => {
    dragStateRef.current.down = false
    setIsGrabbing(false)
    setTimeout(() => {
      dragStateRef.current.moved = false
    }, 60)
  }

  const handlePhotoClick = (idx) => {
    if (dragStateRef.current.moved) return
    onOpenLightbox(idx)
  }

  return (
    <section className="gallery lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center">
      <svg className="divider h-[28px] w-[180px] max-w-full text-gold" aria-hidden="true">
        <use href="#div" />
      </svg>

      <h2 className="font-display text-[1.35rem] tracking-[0.12em] text-gold uppercase">
        {moments.heading}
      </h2>

      <p className="lead text-[1.1rem] italic">{moments.lead}</p>

      <div
        ref={reelRef}
        id="reel"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className={`reel -mx-[14px] flex w-[calc(100%+28px)] min-w-0 snap-x snap-mandatory gap-[18px] overflow-x-auto px-[14%] pt-[18px] pb-[26px] min-[380px]:-mx-[18px] min-[380px]:w-[calc(100%+36px)] ${
          isGrabbing ? 'grabbing' : ''
        }`}
      >
        {moments.photos.map((photo, idx) => (
          <figure
            key={photo.caption}
            className="m-0 grid shrink-0 grow-0 basis-[72%] snap-center justify-items-center gap-[10px]"
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={`Open photo ${idx + 1}: ${photo.caption}`}
              onClick={() => handlePhotoClick(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenLightbox(idx)
                }
              }}
              className="frame-arch relative aspect-[3/4.2] w-full cursor-zoom-in overflow-hidden border-2 border-gold bg-maroon"
            >
              <ProgressiveImage
                loading="lazy"
                src={photo.src}
                alt={photo.alt}
                width={1000}
                height={667}
                draggable={false}
                style={{ objectPosition: photo.objectPosition }}
                className="block h-full w-full object-cover"
              />
            </div>
            <figcaption className="whitespace-pre-line font-script text-[1.7rem] leading-none text-gold-soft">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="dots flex justify-center gap-2" id="dots">
        {moments.photos.map((photo, idx) => (
          <button
            key={photo.caption}
            type="button"
            aria-label={`Show photo ${idx + 1}`}
            aria-current={activeIndex === idx ? 'true' : 'false'}
            onClick={() => scrollToSlide(idx)}
            className={`h-[9px] w-[9px] rotate-45 cursor-pointer rounded-[1px] border border-gold p-0 transition-colors ${
              activeIndex === idx ? 'bg-gold' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
