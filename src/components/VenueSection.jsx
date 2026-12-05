export function VenueSection({ venue }) {
  return (
    <section className="venue lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-2 rounded-[14px] border border-[rgba(212,171,85,0.5)] bg-[rgba(125,20,38,0.35)] p-[18px] text-center min-[380px]:p-[22px]">
      <p className="eyebrow m-0 font-display text-[0.72rem] tracking-[0.32em] text-gold uppercase">
        {venue.eyebrow}
      </p>

      <div className="place font-display text-[1.15rem] tracking-[0.06em] text-gold-soft">
        {venue.place}
      </div>

      <p>{venue.address}</p>

      <p className="note text-[0.85rem] italic text-[rgba(248,239,220,0.6)]">
        {venue.note}
      </p>

      <a
        id="venueLink"
        href={venue.mapHref}
        target="_blank"
        rel="noopener noreferrer"
        className="btn ghost inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-gold bg-transparent px-[14px] py-[9px] font-display text-[0.68rem] tracking-[0.14em] text-gold-soft uppercase no-underline transition-colors hover:bg-gold hover:text-maroon-deep"
      >
        {venue.ctaLabel}
      </a>
    </section>
  )
}
