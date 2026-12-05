import { useEffect, useRef, useState } from 'react'

const DOME_RIBS = [
  { qx: 120, endX: 92, delay: '0.12s' },
  { qx: 135, endX: 114, delay: '0.14s' },
  { qx: 150, endX: 136, delay: '0.16s' },
  { qx: 165, endX: 158, delay: '0.18s' },
  { qx: 180, endX: 180, delay: '0.20s' },
  { qx: 195, endX: 202, delay: '0.21s' },
  { qx: 210, endX: 224, delay: '0.23s' },
  { qx: 225, endX: 246, delay: '0.25s' },
  { qx: 240, endX: 268, delay: '0.27s' },
]

const SCALLOPS = Array.from({ length: 16 }, (_, i) => ({
  x: 86 + i * 12,
  delay: `${(0.29 + i * 0.018).toFixed(2)}s`,
}))

const CORNICE_DOTS = Array.from({ length: 13 }, (_, i) => ({
  cx: 96 + i * 14,
  delay: `${(0.58 + i * 0.018).toFixed(2)}s`,
}))

const DIYAS = Array.from({ length: 13 }, (_, i) => ({
  x: 48 + i * 21,
  delay: `${(0.81 + i * 0.018).toFixed(2)}s`,
}))

function EventIcon({ type }) {
  switch (type) {
    case 'rings':
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="26" cy="40" r="13" pathLength="1" style={{ '--d': '0.05s' }} />
          <circle cx="40" cy="40" r="13" pathLength="1" style={{ '--d': '0.29s' }} />
          <path d="M40 27 L35 21 L40 14 L45 21 Z" pathLength="1" style={{ '--d': '0.53s' }} />
          <path d="M35 21 H45" pathLength="1" style={{ '--d': '0.77s' }} />
          <path
            d="M50 12 L54 8 M52 17 H57 M47 9 V4"
            pathLength="1"
            style={{ '--d': '1.01s' }}
          />
        </svg>
      )
    case 'mehendi':
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M44 8 L56 20 L26 46 L18 46 L18 38 Z" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M40 14 L50 24" pathLength="1" style={{ '--d': '0.20s' }} />
          <path d="M18 46 L12 52" pathLength="1" style={{ '--d': '0.35s' }} />
          <path
            d="M12 52 C6 58 14 63 20 58 C25 54 31 57 30 61"
            pathLength="1"
            style={{ '--d': '0.50s' }}
          />
          <circle cx="36" cy="57" r="1.5" pathLength="1" style={{ '--d': '0.65s' }} />
          <circle cx="42" cy="54" r="1.5" pathLength="1" style={{ '--d': '0.80s' }} />
          <path
            d="M8 20 C14 16 18 20 16 26 C12 26 8 24 8 20Z"
            pathLength="1"
            style={{ '--d': '0.95s' }}
          />
          <path d="M14 30 C18 30 20 34 18 38" pathLength="1" style={{ '--d': '1.10s' }} />
        </svg>
      )
    case 'haldi':
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M8 34 H56 C54 48 44 54 32 54 C20 54 10 48 8 34 Z"
            pathLength="1"
            style={{ '--d': '0.05s' }}
          />
          <path d="M24 54 L22 59 H42 L40 54" pathLength="1" style={{ '--d': '0.18s' }} />
          <path d="M16 34 C20 27 44 27 48 34" pathLength="1" style={{ '--d': '0.32s' }} />
          <circle cx="24" cy="22" r="5" pathLength="1" style={{ '--d': '0.45s' }} />
          <circle cx="24" cy="22" r="2" pathLength="1" style={{ '--d': '0.58s' }} />
          <circle cx="36" cy="18" r="6" pathLength="1" style={{ '--d': '0.72s' }} />
          <circle cx="36" cy="18" r="2.4" pathLength="1" style={{ '--d': '0.85s' }} />
          <circle cx="47" cy="25" r="4" pathLength="1" style={{ '--d': '0.98s' }} />
          <path d="M14 42 C20 46 26 46 32 44" pathLength="1" style={{ '--d': '1.12s' }} />
        </svg>
      )
    case 'sangeet':
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M14 28 V44 C14 52 46 52 46 44 V28"
            pathLength="1"
            style={{ '--d': '0.05s' }}
          />
          <ellipse cx="30" cy="28" rx="16" ry="5" pathLength="1" style={{ '--d': '0.18s' }} />
          <path
            d="M14 32 L22 48 L30 33 L38 48 L46 32"
            pathLength="1"
            style={{ '--d': '0.32s' }}
          />
          <path d="M53 8 V24" pathLength="1" style={{ '--d': '0.45s' }} />
          <circle cx="50" cy="24" r="3" pathLength="1" style={{ '--d': '0.58s' }} />
          <path d="M53 8 L59 11" pathLength="1" style={{ '--d': '0.72s' }} />
          <path d="M8 8 V17" pathLength="1" style={{ '--d': '0.85s' }} />
          <circle cx="6" cy="17" r="2.4" pathLength="1" style={{ '--d': '0.98s' }} />
          <path d="M8 8 L13 10" pathLength="1" style={{ '--d': '1.12s' }} />
        </svg>
      )
    case 'mandap':
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 58 V26 M50 58 V26" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M10 26 H54" pathLength="1" style={{ '--d': '0.22s' }} />
          <path
            d="M12 26 C12 14 26 10 32 4 C38 10 52 14 52 26"
            pathLength="1"
            style={{ '--d': '0.39s' }}
          />
          <path
            d="M14 31 Q23 39 32 31 Q41 39 50 31"
            pathLength="1"
            style={{ '--d': '0.56s' }}
          />
          <path d="M24 58 H40 L37 52 H27 Z" pathLength="1" style={{ '--d': '0.74s' }} />
          <path
            d="M32 51 C26 45 30 40 32 34 C34 40 38 45 32 51Z"
            pathLength="1"
            style={{ '--d': '0.91s' }}
          />
          <circle cx="32" cy="3" r="1.6" pathLength="1" style={{ '--d': '1.08s' }} />
        </svg>
      )
    case 'diya':
    default:
      return (
        <svg className="ico draw -mt-1 mb-[2px] h-[62px] w-[62px]" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 42 Q32 60 50 42 Z" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M28 51 L26 58 H38 L36 51" pathLength="1" style={{ '--d': '0.29s' }} />
          <path
            d="M32 40 C26 32 30 24 32 16 C34 24 38 32 32 40Z"
            pathLength="1"
            style={{ '--d': '0.53s' }}
          />
          <path
            d="M14 18 L10 14 M50 18 L54 14 M32 8 V3 M20 10 L18 6 M44 10 L46 6"
            pathLength="1"
            style={{ '--d': '0.77s' }}
          />
          <path
            d="M8 30 L12 30 M10 28 V32 M52 30 H56 M54 28 V32"
            pathLength="1"
            style={{ '--d': '1.01s' }}
          />
        </svg>
      )
  }
}

function Peacock({ transform, tailDur, headDur }) {
  return (
    <g className="f pkart" transform={transform}>
      <use
        href="#pkPath"
        fill="#2a060e"
        stroke="#2a060e"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <use href="#pkPath" clipPath="url(#pkMidClip)" />
      <g transform="translate(0 570)">
        <g>
          <animateTransform
            attributeName="transform"
            type="skewX"
            values="-2.4;2.4;-2.4"
            dur={tailDur}
            repeatCount="indefinite"
            calcMode="spline"
            keySplines=".45 0 .55 1;.45 0 .55 1"
          />
          <g transform="translate(0 -570)">
            <use href="#pkPath" clipPath="url(#pkTailClip)" />
          </g>
        </g>
      </g>
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 395 255;0 395 255;-7 395 255;3 395 255;0 395 255"
          keyTimes="0;.55;.7;.82;1"
          dur={headDur}
          repeatCount="indefinite"
        />
        <use href="#pkPath" clipPath="url(#pkHeadClip)" />
      </g>
    </g>
  )
}

function EventCard({ event }) {
  const cardRef = useRef(null)
  const [play, setPlay] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (play) return
    const el = cardRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPlay(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [play])

  return (
    <article
      ref={cardRef}
      style={{ '--ev': event.accent }}
      className={`ev relative grid w-full min-w-0 max-w-[380px] grid-cols-[minmax(0,1fr)] ${
        event.flip ? 'flip' : ''
      } ${play ? 'play' : ''}`}
    >
      {/* Top dome & peacock arch SVG */}
      <svg
        className="art draw pointer-events-none relative z-[2] block h-auto w-full overflow-visible"
        viewBox="0 -16 360 227"
        aria-hidden="true"
      >
        <path
          d="M180 -12 C176 4 174 18 176 30 H184 C186 18 184 4 180 -12 Z"
          pathLength="1"
          style={{ '--d': '0.05s' }}
        />
        <ellipse cx="180" cy="35" rx="8" ry="4" pathLength="1" style={{ '--d': '0.07s' }} />
        <path d="M169 41 H191" pathLength="1" style={{ '--d': '0.09s' }} />
        <path
          d="M84 120 C84 54 130 41 180 41 C230 41 276 54 276 120"
          pathLength="1"
          style={{ '--d': '0.10s' }}
        />

        {DOME_RIBS.map((rib, idx) => (
          <path
            key={idx}
            d={`M180 44 Q${rib.qx} 76 ${rib.endX} 113`}
            pathLength="1"
            style={{ '--d': rib.delay }}
          />
        ))}

        {SCALLOPS.map((sc, idx) => (
          <path
            key={idx}
            d={`M${sc.x} 122 Q${sc.x + 6} 109 ${sc.x + 12} 122`}
            pathLength="1"
            style={{ '--d': sc.delay }}
          />
        ))}

        {CORNICE_DOTS.map((dot, idx) => (
          <ellipse
            key={idx}
            cx={dot.cx}
            cy="128"
            rx="4.6"
            ry="2.4"
            pathLength="1"
            style={{ '--d': dot.delay }}
          />
        ))}

        {DIYAS.map((diya, idx) => (
          <g key={idx}>
            <path
              className="f diya"
              d={`M${diya.x} 150 Q${diya.x + 6} 159 ${diya.x + 12} 150 Z`}
            />
            <path
              d={`M${diya.x} 150 Q${diya.x + 6} 159 ${diya.x + 12} 150 Z M${diya.x + 6} 149 C${
                diya.x + 4
              } 146 ${diya.x + 6} 144 ${diya.x + 6} 142`}
              pathLength="1"
              style={{ '--d': diya.delay }}
            />
          </g>
        ))}

        <path d="M80 122 H280 V134 H80 Z" pathLength="1" style={{ '--d': '1.05s' }} />
        <path d="M82 134 H278 V142 H82 Z" pathLength="1" style={{ '--d': '1.07s' }} />
        <path d="M86 138 H274" pathLength="1" style={{ '--d': '1.09s' }} />
        <path
          d="M70 142 H290 L332 160 H28 Z"
          pathLength="1"
          style={{ '--d': '1.10s' }}
        />
        <path d="M28 160 H332 V168 H28 Z" pathLength="1" style={{ '--d': '1.12s' }} />
        <path
          d="M36 168 V176 H60 V168 M300 168 V176 H324 V168"
          pathLength="1"
          style={{ '--d': '1.14s' }}
        />
        <path
          d="M40 176 V211 M56 176 V211 M304 176 V211 M320 176 V211"
          pathLength="1"
          style={{ '--d': '1.16s' }}
        />
        <path
          d="M56 208 C56 188 68 176 98 168"
          pathLength="1"
          style={{ '--d': '1.18s' }}
        />
        <path
          d="M304 208 C304 188 292 176 262 168"
          pathLength="1"
          style={{ '--d': '1.20s' }}
        />
        <path
          d="M62 196 C64 184 74 177 90 172"
          pathLength="1"
          style={{ '--d': '1.21s' }}
        />
        <path
          d="M298 196 C296 184 286 177 270 172"
          pathLength="1"
          style={{ '--d': '1.23s' }}
        />

        {/* Animated perched peacocks */}
        <Peacock
          transform="translate(62 150) scale(-0.21 0.21) translate(-431 -556)"
          tailDur="4.8s"
          headDur="3.4s"
        />
        <Peacock
          transform="translate(238 57) scale(0.13 0.13) translate(-431 -556)"
          tailDur="6.2s"
          headDur="4.1s"
        />
      </svg>

      {/* Center content between twin pillars */}
      <div className="body relative z-[1] grid justify-items-center gap-[3px] text-center">
        <span className="pillar l" aria-hidden="true" />
        <span className="pillar r" aria-hidden="true" />

        <EventIcon type={event.icon} />

        <div className="info-date font-display text-[0.68rem] tracking-[0.2em] text-gold">
          {event.date}
        </div>

        <h3 className="mt-[2px] whitespace-pre-line font-script font-normal text-gold-soft">
          {event.title}
        </h3>

        <span
          className="rule mt-1 mb-[6px] h-px w-[46px] bg-[var(--ev)]"
          aria-hidden="true"
        />

        <div className="time whitespace-pre-line font-display text-[0.95rem] tracking-[0.06em]">
          {event.time}
        </div>

        <div className="place whitespace-pre-line text-[1rem] leading-[1.3]">
          {event.place}
        </div>

        <div className="dress mt-[2px] inline-flex items-center gap-2 text-[0.92rem] italic text-gold-soft">
          <i className="h-[10px] w-[10px] flex-none rounded-full bg-[var(--ev)]" />
          <span className="dtext whitespace-pre-line">{event.dress}</span>
        </div>

        <a
          className="btn ghost mt-[10px] inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-gold bg-transparent px-[14px] py-[9px] font-display text-[0.68rem] tracking-[0.14em] text-gold-soft uppercase no-underline transition-colors hover:bg-gold hover:text-maroon-deep"
          target="_blank"
          rel="noopener noreferrer"
          href={event.mapHref}
        >
          View on Map
        </a>
      </div>

      {/* Bottom pedestal, trees & bushes SVG */}
      <svg
        className="art draw pointer-events-none relative z-[2] block h-auto w-full overflow-visible"
        viewBox="0 0 360 120"
        aria-hidden="true"
      >
        <path
          d="M40 0 V96 M56 0 V96 M304 0 V96 M320 0 V96"
          pathLength="1"
          style={{ '--d': '0.05s' }}
        />
        <path
          d="M34 96 H62 V106 H34 Z M298 96 H326 V106 H298 Z"
          pathLength="1"
          style={{ '--d': '0.35s' }}
        />
        <path d="M6 114 H354" pathLength="1" style={{ '--d': '0.65s' }} />
        <path d="M40 118 H320" pathLength="1" style={{ '--d': '0.95s' }} />

        <g className="f">
          <g className="sway">
            <use href="#treeSym" x="-30" y="-58" width="118" height="167" />
          </g>
        </g>
        <g className="f">
          <use href="#bushSym" x="-2" y="56" width="104" height="61" />
        </g>

        <g transform="translate(360 0) scale(-1 1)">
          <g className="f">
            <g className="sway">
              <use href="#treeSym" x="-30" y="-58" width="118" height="167" />
            </g>
          </g>
          <g className="f">
            <use href="#bushSym" x="-2" y="56" width="104" height="61" />
          </g>
        </g>
      </svg>
    </article>
  )
}

export function CelebrationsSection({ celebrations }) {
  return (
    <section className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center">
      <svg className="divider h-[28px] w-[180px] max-w-full text-gold" aria-hidden="true">
        <use href="#div" />
      </svg>

      <h2 className="font-display text-[1.35rem] tracking-[0.12em] text-gold uppercase">
        {celebrations.heading}
      </h2>

      <p className="lead text-[1.1rem] italic">{celebrations.lead}</p>

      <div
        className="fns grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[46px] pt-[10px]"
        id="trail"
      >
        {celebrations.events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  )
}
