export function ClosingSection({ closing }) {
  return (
    <section className="closing lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center">
      <svg className="divider h-[28px] w-[180px] max-w-full text-gold" aria-hidden="true">
        <use href="#div" />
      </svg>

      <div className="script font-script text-[2.6rem] leading-[1.1] text-gold-soft">
        {closing.script}
      </div>

      <p>{closing.contact}</p>

      <p className="note text-[0.85rem] italic text-[rgba(248,239,220,0.6)]">
        {closing.note}
      </p>
    </section>
  )
}
