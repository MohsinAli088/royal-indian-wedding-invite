import { useCallback, useState } from 'react'

export function SkeletonBox({ className = '', ivory = false }) {
  return (
    <div
      aria-hidden="true"
      className={`${ivory ? 'skeleton-ivory' : 'skeleton-shimmer'} ${className}`}
    />
  )
}

export function ProgressiveImage({
  src,
  alt,
  width,
  height,
  className = '',
  skeletonClassName = '',
  style,
  loading = 'lazy',
  fetchPriority,
  draggable = true,
  onClick,
}) {
  const [loaded, setLoaded] = useState(false)

  const imgRef = useCallback((node) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [])

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`skeleton-shimmer pointer-events-none absolute inset-0 ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        draggable={draggable}
        style={style}
        onClick={onClick}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  )
}

export function OpenerArtWithSkeleton({ src, className = '' }) {
  const [loaded, setLoaded] = useState(false)

  const imgRef = useCallback((node) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [])

  return (
    <div className={`pointer-events-none relative aspect-[600/936] select-none ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-x-[12%] top-[8%] bottom-[4%] rounded-t-[50%_24%] rounded-b-xl border border-[rgba(212,171,85,0.28)]"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt=""
        width={600}
        height={936}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`door-art block h-full w-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export function SaveTheDateSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading save the date"
      className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center"
    >
      <SkeletonBox className="h-[20px] w-[min(70%,180px)] rounded-full" />
      <SkeletonBox className="h-[14px] w-[124px] rounded-full" />
      <div className="scratch relative h-[172px] w-full max-w-[320px] overflow-hidden rounded-[16px] min-[360px]:h-[190px]">
        <SkeletonBox className="h-full w-full rounded-[16px]" />
      </div>
      <SkeletonBox className="h-[14px] w-[min(75%,190px)] rounded-full" />
      <div className="mt-[18px] grid w-full max-w-[380px] grid-cols-4 gap-[6px] min-[360px]:gap-[10px]">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonBox
            key={i}
            className="h-[68px] w-full rounded-[10px] border border-[rgba(212,171,85,0.3)]"
          />
        ))}
      </div>
    </section>
  )
}

export function FamiliesSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading family invitation"
      className="page relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[18px] rounded-[6px] bg-ivory px-4 pt-10 pb-9 min-[380px]:px-[26px] min-[380px]:pt-[44px] min-[380px]:pb-[40px]"
    >
      <SkeletonBox ivory className="h-[70px] w-[70px] rounded-full" />
      <SkeletonBox ivory className="h-[22px] w-[min(70%,180px)] rounded-full" />
      <SkeletonBox ivory className="h-[46px] w-[min(85%,320px)] rounded-md" />
      <SkeletonBox ivory className="h-[44px] w-[min(75%,170px)] rounded-full" />
      <SkeletonBox ivory className="h-[18px] w-[min(88%,240px)] rounded-full" />
      <SkeletonBox ivory className="h-[24px] w-[150px] rounded-full" />
      <SkeletonBox ivory className="h-[44px] w-[min(75%,170px)] rounded-full" />
      <SkeletonBox ivory className="h-[18px] w-[min(88%,240px)] rounded-full" />
      <SkeletonBox ivory className="h-[22px] w-[min(70%,180px)] rounded-full" />
    </section>
  )
}

export function StorySkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading our story"
      className="story grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] rounded-[14px] border border-[rgba(212,171,85,0.35)] bg-[rgba(125,20,38,0.22)] px-[16px] py-[24px] min-[380px]:px-[22px] min-[380px]:py-[26px]"
    >
      <div className="-mt-[60px] grid w-full justify-items-center">
        <div className="frame-arch relative aspect-[3/4] w-[62%] max-w-[230px] overflow-hidden border-2 border-[rgba(212,171,85,0.45)] bg-maroon">
          <SkeletonBox className="h-full w-full" />
        </div>
      </div>
      <SkeletonBox className="h-[26px] w-[160px] rounded-full" />
      <SkeletonBox className="h-[96px] w-full max-w-[36ch] rounded-lg" />
    </section>
  )
}

export function GallerySkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading gallery"
      className="gallery grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px]"
    >
      <SkeletonBox className="h-[20px] w-[min(70%,180px)] rounded-full" />
      <SkeletonBox className="h-[26px] w-[min(75%,170px)] rounded-full" />
      <SkeletonBox className="h-[18px] w-[min(88%,260px)] rounded-full" />
      <div className="-mx-[14px] flex w-[calc(100%+28px)] min-w-0 justify-center gap-[18px] overflow-hidden px-[14%] pt-[18px] pb-[26px] min-[380px]:-mx-[18px] min-[380px]:w-[calc(100%+36px)]">
        <div className="grid shrink-0 grow-0 basis-[72%] justify-items-center gap-[10px]">
          <div className="frame-arch relative aspect-[3/4.2] w-full overflow-hidden border-2 border-[rgba(212,171,85,0.45)] bg-maroon">
            <SkeletonBox className="h-full w-full" />
          </div>
          <SkeletonBox className="h-[22px] w-[130px] rounded-full" />
        </div>
      </div>
      <div className="flex justify-center gap-2">
        {Array.from({ length: 3 }).map((_, idx) => (
          <SkeletonBox key={idx} className="h-[9px] w-[9px] rotate-45 rounded-[1px]" />
        ))}
      </div>
    </section>
  )
}

export function CelebrationsSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading celebrations schedule"
      className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px]"
    >
      <SkeletonBox className="h-[20px] w-[min(70%,180px)] rounded-full" />
      <SkeletonBox className="h-[26px] w-[min(82%,220px)] rounded-full" />
      <SkeletonBox className="h-[18px] w-[min(88%,260px)] rounded-full" />
      <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[46px] pt-[10px]">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="grid w-full max-w-[380px] justify-items-center gap-4 rounded-t-[180px] border border-[rgba(212,171,85,0.3)] bg-[rgba(42,6,14,0.45)] px-6 pt-24 pb-12 sm:px-8"
          >
            <SkeletonBox className="h-[58px] w-[58px] rounded-full" />
            <SkeletonBox className="h-[12px] w-[120px] rounded-full" />
            <SkeletonBox className="h-[34px] w-[min(82%,190px)] rounded-full" />
            <SkeletonBox className="h-[16px] w-[80px] rounded-full" />
            <SkeletonBox className="h-[16px] w-[min(85%,210px)] rounded-full" />
            <SkeletonBox className="h-[34px] w-[120px] rounded-full" />
          </div>
        ))}
      </div>
    </section>
  )
}

export function VenueSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading venue details"
      className="venue grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-3 rounded-[14px] border border-[rgba(212,171,85,0.35)] bg-[rgba(125,20,38,0.22)] p-[18px] min-[380px]:p-[22px]"
    >
      <SkeletonBox className="h-[12px] w-[70px] rounded-full" />
      <SkeletonBox className="h-[22px] w-[min(85%,240px)] rounded-full" />
      <SkeletonBox className="h-[18px] w-[min(92%,280px)] rounded-full" />
      <SkeletonBox className="h-[34px] w-[min(75%,170px)] rounded-full" />
    </section>
  )
}

export function FooterSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading closing notes"
      className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-3"
    >
      <SkeletonBox className="h-[12px] w-[min(78%,190px)] rounded-full" />
      <SkeletonBox className="h-[80px] w-[min(88%,250px)] rounded-lg" />
      <SkeletonBox className="h-[36px] w-[min(92%,270px)] rounded-full" />
    </section>
  )
}
