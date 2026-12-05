import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { HeroSection } from './components/HeroSection'
import { MusicToggle } from './components/MusicToggle'
import { OpenerDoors } from './components/OpenerDoors'
import { PetalsCanvas } from './components/PetalsCanvas'
import {
  CelebrationsSkeleton,
  FamiliesSkeleton,
  FooterSkeleton,
  GallerySkeleton,
  SaveTheDateSkeleton,
  StorySkeleton,
  VenueSkeleton,
} from './components/Skeleton'
import { SvgDefs } from './components/SvgDefs'
import { WEDDING_DATA } from './data/weddingData'

const loadSaveTheDate = () => import('./components/SaveTheDateSection')
const loadFamilies = () => import('./components/FamiliesSection')
const loadStory = () => import('./components/StorySection')
const loadGallery = () => import('./components/GallerySection')
const loadCelebrations = () => import('./components/CelebrationsSection')
const loadVenue = () => import('./components/VenueSection')
const loadCompliments = () => import('./components/ComplimentsSection')
const loadClosing = () => import('./components/ClosingSection')
const loadLightbox = () => import('./components/Lightbox')

const SaveTheDateSection = lazy(() =>
  loadSaveTheDate().then((m) => ({ default: m.SaveTheDateSection })),
)
const FamiliesSection = lazy(() =>
  loadFamilies().then((m) => ({ default: m.FamiliesSection })),
)
const StorySection = lazy(() =>
  loadStory().then((m) => ({ default: m.StorySection })),
)
const GallerySection = lazy(() =>
  loadGallery().then((m) => ({ default: m.GallerySection })),
)
const CelebrationsSection = lazy(() =>
  loadCelebrations().then((m) => ({ default: m.CelebrationsSection })),
)
const VenueSection = lazy(() =>
  loadVenue().then((m) => ({ default: m.VenueSection })),
)
const ComplimentsSection = lazy(() =>
  loadCompliments().then((m) => ({ default: m.ComplimentsSection })),
)
const ClosingSection = lazy(() =>
  loadClosing().then((m) => ({ default: m.ClosingSection })),
)
const Lightbox = lazy(() =>
  loadLightbox().then((m) => ({ default: m.Lightbox })),
)

function prefetchInvitationChunks() {
  loadSaveTheDate()
  loadFamilies()
  loadStory()
  loadGallery()
  loadCelebrations()
  loadVenue()
  loadCompliments()
  loadClosing()
  loadLightbox()
}

export function App() {
  const [doorState, setDoorState] = useState('closed') // 'closed' | 'opening' | 'removed'
  const [heroPlay, setHeroPlay] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const audioRef = useRef(null)
  const petalsRef = useRef(null)

  // Warm below-the-fold route chunks during browser idle time after initial door paint
  useEffect(() => {
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetchInvitationChunks, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = window.setTimeout(prefetchInvitationChunks, 600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlay = () => setMusicPlaying(true)
    const onPause = () => setMusicPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  const tryPlayAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    const p = audio.play()
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        setMusicPlaying(false)
      })
    }
    setMusicPlaying(true)
  }, [])

  const handleOpenDoors = useCallback(() => {
    if (doorState !== 'closed') return
    prefetchInvitationChunks()
    setDoorState('opening')
    setHeroPlay(true)
    petalsRef.current?.burstDoorOpen()
    tryPlayAudio()
    window.setTimeout(() => {
      setDoorState('removed')
    }, 1450)
  }, [doorState, tryPlayAudio])

  const handleScratchRevealBurst = useCallback((cx, cy) => {
    petalsRef.current?.burstAt(cx, cy)
  }, [])

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) {
      setMusicPlaying((prev) => !prev)
      return
    }
    if (musicPlaying) {
      audio.pause()
      setMusicPlaying(false)
    } else {
      tryPlayAudio()
    }
  }, [musicPlaying, tryPlayAudio])

  const totalPhotos = WEDDING_DATA.moments.photos.length
  const handlePrevPhoto = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? 0 : (idx - 1 + totalPhotos) % totalPhotos))
  }, [totalPhotos])

  const handleNextPhoto = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? 0 : (idx + 1) % totalPhotos))
  }, [totalPhotos])

  return (
    <>
      <SvgDefs />

      <audio ref={audioRef} src="/music.wav" loop preload="none" />

      {doorState !== 'removed' && (
        <OpenerDoors
          opener={WEDDING_DATA.opener}
          isOpening={doorState === 'opening'}
          isGone={doorState === 'opening'}
          onOpen={handleOpenDoors}
        />
      )}

      <PetalsCanvas ref={petalsRef} />

      <main className="card mx-auto grid w-full max-w-[560px] grid-cols-[minmax(0,1fr)] gap-[56px] px-[14px] pt-[18px] pb-[60px] min-[380px]:px-[18px]">
        <HeroSection hero={WEDDING_DATA.hero} play={heroPlay} />

        <Suspense fallback={<SaveTheDateSkeleton />}>
          <SaveTheDateSection
            saveTheDate={WEDDING_DATA.saveTheDate}
            targetIso={WEDDING_DATA.targetIso}
            onRevealBurst={handleScratchRevealBurst}
          />
        </Suspense>

        <Suspense fallback={<FamiliesSkeleton />}>
          <FamiliesSection families={WEDDING_DATA.families} />
        </Suspense>

        <Suspense fallback={<StorySkeleton />}>
          <StorySection
            story={WEDDING_DATA.story}
            onOpenLightbox={(idx) => setLightboxIdx(idx)}
          />
        </Suspense>

        <Suspense fallback={<GallerySkeleton />}>
          <GallerySection
            moments={WEDDING_DATA.moments}
            onOpenLightbox={(idx) => setLightboxIdx(idx)}
          />
        </Suspense>

        <Suspense fallback={<CelebrationsSkeleton />}>
          <CelebrationsSection celebrations={WEDDING_DATA.celebrations} />
        </Suspense>

        <Suspense fallback={<VenueSkeleton />}>
          <VenueSection venue={WEDDING_DATA.venue} />
        </Suspense>

        <Suspense fallback={<FooterSkeleton />}>
          <ComplimentsSection compliments={WEDDING_DATA.compliments} />
          <ClosingSection closing={WEDDING_DATA.closing} />
        </Suspense>
      </main>

      <MusicToggle isPlaying={musicPlaying} onToggle={handleToggleMusic} />

      {lightboxIdx !== null && (
        <Suspense fallback={null}>
          <Lightbox
            photos={WEDDING_DATA.moments.photos}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onPrev={handlePrevPhoto}
            onNext={handleNextPhoto}
          />
        </Suspense>
      )}
    </>
  )
}

export default App
