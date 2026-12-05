import { ProgressiveImage } from './Skeleton'

export function StorySection({ story, onOpenLightbox }) {
  return (
    <section className="story lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] rounded-[14px] border border-[rgba(212,171,85,0.5)] bg-[rgba(125,20,38,0.3)] px-[16px] py-[24px] text-center min-[380px]:px-[22px] min-[380px]:py-[26px]">
      <div className="story-top -mt-[60px] grid w-full justify-items-center">
        <figure
          id="storyPhoto"
          onClick={() => onOpenLightbox(0)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpenLightbox(0)
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`View larger photo: ${story.photo.alt}`}
          className="frame-arch relative m-0 mb-[6px] aspect-[3/4] w-[62%] max-w-[230px] cursor-zoom-in overflow-hidden border-2 border-gold bg-maroon"
        >
          <ProgressiveImage
            src={story.photo.src}
            alt={story.photo.alt}
            width={1000}
            height={667}
            loading="lazy"
            style={{ objectPosition: story.photo.objectPosition }}
            className="block h-full w-full object-cover"
          />
        </figure>
      </div>

      <h2 className="font-display text-[1.35rem] tracking-[0.12em] text-gold uppercase">
        {story.heading}
      </h2>

      <p>{story.body}</p>
    </section>
  )
}
