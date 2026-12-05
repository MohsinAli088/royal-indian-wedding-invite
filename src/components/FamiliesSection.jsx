export function FamiliesSection({ families }) {
  return (
    <section className="page lazy-section relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] rounded-[6px] bg-ivory px-4 pt-10 pb-9 text-center text-ink min-[380px]:px-[26px] min-[380px]:pt-[44px] min-[380px]:pb-[40px]">
      <svg
        className="corner tl pointer-events-none absolute top-[6px] left-[6px] h-[48px] w-[48px] text-crimson opacity-75 min-[380px]:top-[8px] min-[380px]:left-[8px] min-[380px]:h-[64px] min-[380px]:w-[64px]"
        aria-hidden="true"
      >
        <use href="#paisley" />
      </svg>
      <svg
        className="corner tr pointer-events-none absolute top-[6px] right-[6px] h-[48px] w-[48px] -scale-x-100 text-crimson opacity-75 min-[380px]:top-[8px] min-[380px]:right-[8px] min-[380px]:h-[64px] min-[380px]:w-[64px]"
        aria-hidden="true"
      >
        <use href="#paisley" />
      </svg>
      <svg
        className="corner bl pointer-events-none absolute bottom-[6px] left-[6px] h-[48px] w-[48px] -scale-y-100 text-crimson opacity-75 min-[380px]:bottom-[8px] min-[380px]:left-[8px] min-[380px]:h-[64px] min-[380px]:w-[64px]"
        aria-hidden="true"
      >
        <use href="#paisley" />
      </svg>
      <svg
        className="corner br pointer-events-none absolute right-[6px] bottom-[6px] h-[48px] w-[48px] -scale-100 text-crimson opacity-75 min-[380px]:right-[8px] min-[380px]:bottom-[8px] min-[380px]:h-[64px] min-[380px]:w-[64px]"
        aria-hidden="true"
      >
        <use href="#paisley" />
      </svg>

      <svg className="mandala h-[70px] w-[70px] text-crimson" aria-hidden="true">
        <use href="#mandala" />
      </svg>

      <svg className="divider h-[28px] w-[180px] text-[#b07f2a]" aria-hidden="true">
        <use href="#div" />
      </svg>

      <p className="lead text-[1.1rem] italic text-ink">{families.lead}</p>

      <div className="person grid justify-items-center gap-[2px]">
        <div className="who font-script text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.1] text-crimson">
          {families.bride.name}
        </div>
        <div className="rel text-[1rem] italic text-[#7a3b22]">
          {families.bride.relation}
        </div>
        <div className="parents font-display text-[0.92rem] tracking-[0.05em] text-ink">
          {families.bride.parents}
        </div>
      </div>

      <div className="weds flex items-center gap-[12px] text-[#b07f2a]" aria-hidden="true">
        <svg className="h-[14px] w-[70px]" viewBox="0 0 70 14">
          <path
            d="M0 7 H58 M62 7 L66 3 L70 7 L66 11 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-script text-[2rem] text-[#b07f2a]">
          {families.connector}
        </span>
        <svg className="h-[14px] w-[70px] -scale-x-100" viewBox="0 0 70 14">
          <path
            d="M0 7 H58 M62 7 L66 3 L70 7 L66 11 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="person grid justify-items-center gap-[2px]">
        <div className="who font-script text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.1] text-crimson">
          {families.groom.name}
        </div>
        <div className="rel text-[1rem] italic text-[#7a3b22]">
          {families.groom.relation}
        </div>
        <div className="parents font-display text-[0.92rem] tracking-[0.05em] text-ink">
          {families.groom.parents}
        </div>
      </div>

      <svg className="divider h-[28px] w-[180px] text-[#b07f2a]" aria-hidden="true">
        <use href="#div" />
      </svg>
    </section>
  )
}
