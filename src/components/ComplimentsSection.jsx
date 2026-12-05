export function ComplimentsSection({ compliments }) {
  return (
    <section className="lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center">
      <p className="eyebrow m-0 font-display text-[0.72rem] tracking-[0.32em] text-gold uppercase">
        {compliments.eyebrow}
      </p>

      <div className="compliments whitespace-pre-line text-[1.05rem] leading-[1.7]">
        {compliments.lines}
      </div>
    </section>
  )
}
