import { useEffect } from 'react'
import { OpenerArtWithSkeleton } from './Skeleton'

export function OpenerDoors({ opener, isOpening, isGone, onOpen }) {
  useEffect(() => {
    if (!isGone) {
      document.body.classList.add('locked')
    } else {
      document.body.classList.remove('locked')
    }
    return () => {
      document.body.classList.remove('locked')
    }
  }, [isGone])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen()
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${opener.heading} - ${opener.prompt}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      className={`doors fixed inset-0 z-50 flex cursor-pointer ${isOpening ? 'open' : ''} ${
        isGone ? 'gone' : ''
      }`}
    >
      {/* Left Door */}
      <div className="door l relative grid flex-1 items-end justify-items-center overflow-hidden">
        <OpenerArtWithSkeleton
          src={opener.artSrc}
          className="absolute right-[7%] bottom-[17%] w-[min(82%,285px)] max-h-[48vh] min-[420px]:max-h-[54vh]"
        />
        <span
          aria-hidden="true"
          className="handle absolute top-1/2 right-[10px] -mt-[11px] h-[22px] w-[22px] rounded-full border-[3px] border-gold min-[420px]:right-[14px] min-[420px]:-mt-[13px] min-[420px]:h-[26px] min-[420px]:w-[26px]"
        />
      </div>

      {/* Right Door */}
      <div className="door r relative grid flex-1 items-end justify-items-center overflow-hidden">
        <OpenerArtWithSkeleton
          src={opener.artSrc}
          className="absolute left-[7%] bottom-[17%] w-[min(82%,285px)] max-h-[48vh] -scale-x-100 min-[420px]:max-h-[54vh]"
        />
        <span
          aria-hidden="true"
          className="handle absolute top-1/2 left-[10px] -mt-[11px] h-[22px] w-[22px] rounded-full border-[3px] border-gold min-[420px]:left-[14px] min-[420px]:-mt-[13px] min-[420px]:h-[26px] min-[420px]:w-[26px]"
        />
      </div>

      {/* Center Medallion Seal */}
      <div className="door-seal pointer-events-none absolute top-[20%] left-1/2 grid h-[126px] w-[126px] -translate-x-1/2 -translate-y-1/2 place-content-center gap-[2px] rounded-full text-center min-[420px]:top-[24%] min-[420px]:h-[150px] min-[420px]:w-[150px]">
        <span className="sh font-display text-[0.68rem] leading-[1.2] tracking-[0.26em] text-gold-soft min-[420px]:text-[0.8rem] min-[420px]:tracking-[0.28em]">
          {opener.heading}
        </span>
        <span className="in font-script text-[1.28rem] text-gold min-[420px]:text-[1.5rem]">
          {opener.subheading}
        </span>
      </div>

      {/* Bottom Tap Prompt */}
      <div className="tap pointer-events-none absolute inset-x-0 bottom-[10%] text-center font-display text-[0.72rem] tracking-[0.28em] text-gold-soft uppercase min-[420px]:bottom-[12%] min-[420px]:text-[0.78rem] min-[420px]:tracking-[0.3em]">
        {opener.prompt}
      </div>
    </div>
  )
}
