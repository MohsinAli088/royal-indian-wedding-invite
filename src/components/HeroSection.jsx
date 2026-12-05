const MARIGOLD_STRINGS = [
  {
    x: 112,
    bottomY: 246,
    delay: '1.34s',
    colors: ['#f29a1e', '#f7c531', '#e4572e'],
    count: 10,
  },
  {
    x: 122,
    bottomY: 220,
    delay: '1.37s',
    colors: ['#f7c531', '#e4572e', '#f29a1e'],
    count: 7,
  },
  {
    x: 132,
    bottomY: 200,
    delay: '1.40s',
    colors: ['#e4572e', '#f29a1e', '#f7c531'],
    count: 5,
  },
  {
    x: 268,
    bottomY: 200,
    delay: '1.43s',
    colors: ['#f29a1e', '#f7c531', '#e4572e'],
    count: 5,
  },
  {
    x: 278,
    bottomY: 220,
    delay: '1.46s',
    colors: ['#f7c531', '#e4572e', '#f29a1e'],
    count: 7,
  },
  {
    x: 288,
    bottomY: 246,
    delay: '1.49s',
    colors: ['#e4572e', '#f29a1e', '#f7c531'],
    count: 10,
  },
]

export function HeroSection({ hero, play }) {
  return (
    <section
      id="hero"
      aria-label={`${hero.bride} and ${hero.groom}`}
      className={`hero relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[6px] pt-2 text-center touch-manipulation ${
        play ? 'play' : ''
      }`}
    >
      <div className="invocation max-w-full font-display text-[0.65rem] tracking-[0.22em] text-gold uppercase min-[380px]:text-[0.72rem] min-[380px]:tracking-[0.32em]">
        {hero.invocation}
      </div>

      <svg
        className="palace draw block h-auto w-full min-w-0 max-w-[460px] overflow-visible"
        id="palace"
        viewBox="0 0 400 360"
        aria-hidden="true"
      >
        {/* Swaying flanking trees */}
        <g className="treeF">
          <g className="sway">
            <use href="#treeSym" x="-14" y="142" width="108" height="152" />
          </g>
        </g>
        <g className="treeF">
          <g className="sway b">
            <use href="#treeSym" x="306" y="142" width="108" height="152" />
          </g>
        </g>

        {/* Tree base mounds */}
        <path
          d="M26 306 C24 296 30 290 40 290 C50 290 56 296 54 306 Z"
          pathLength="1"
          style={{ '--d': '0.30s' }}
        />
        <path
          d="M346 306 C344 296 350 290 360 290 C370 290 376 296 374 306 Z"
          pathLength="1"
          style={{ '--d': '0.33s' }}
        />

        {/* Central onion dome + kalash finial */}
        <path
          d="M128 128 C128 82 174 72 200 38 C226 72 272 82 272 128"
          pathLength="1"
          style={{ '--d': '0.36s' }}
        />
        <path
          d="M156 128 C156 94 184 82 200 58 C216 82 244 94 244 128"
          pathLength="1"
          style={{ '--d': '0.39s' }}
        />
        <path
          d="M180 128 C180 104 192 94 200 80 C208 94 220 104 220 128"
          pathLength="1"
          style={{ '--d': '0.42s' }}
        />
        <path d="M200 38 V26" pathLength="1" style={{ '--d': '0.45s' }} />
        <path d="M193 26 Q200 18 207 26 Z" pathLength="1" style={{ '--d': '0.48s' }} />
        <circle cx="200" cy="13" r="4" pathLength="1" style={{ '--d': '0.51s' }} />
        <path d="M196 9 Q200 0 204 9" pathLength="1" style={{ '--d': '0.54s' }} />

        {/* Flanking side domes */}
        <path
          d="M76 128 C76 110 88 106 95 94 C102 106 114 110 114 128"
          pathLength="1"
          style={{ '--d': '0.57s' }}
        />
        <path d="M95 94 V86" pathLength="1" style={{ '--d': '0.61s' }} />
        <circle cx="95" cy="82" r="2.6" pathLength="1" style={{ '--d': '0.64s' }} />

        <path
          d="M286 128 C286 110 298 106 305 94 C312 106 324 110 324 128"
          pathLength="1"
          style={{ '--d': '0.67s' }}
        />
        <path d="M305 94 V86" pathLength="1" style={{ '--d': '0.70s' }} />
        <circle cx="305" cy="82" r="2.6" pathLength="1" style={{ '--d': '0.73s' }} />

        {/* Cornice beam & scalloped valance */}
        <path d="M70 128 H330 V142 H70 Z" pathLength="1" style={{ '--d': '0.76s' }} />
        <path d="M74 135 H326" pathLength="1" style={{ '--d': '0.79s' }} />
        <path
          id="valance"
          d="M106 142 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0"
          pathLength="1"
          style={{ '--d': '0.82s' }}
        />

        {/* Front pillars */}
        <path d="M89 150 V292 M101 150 V292" pathLength="1" style={{ '--d': '0.85s' }} />
        <path d="M84 142 H106 L102 150 H88 Z" pathLength="1" style={{ '--d': '0.88s' }} />
        <path d="M84 306 V292 H106 V306" pathLength="1" style={{ '--d': '0.91s' }} />
        <path
          d="M89 190 H101 M89 196 H101 M89 246 H101 M89 252 H101"
          pathLength="1"
          style={{ '--d': '0.94s' }}
        />

        <path d="M299 150 V292 M311 150 V292" pathLength="1" style={{ '--d': '0.97s' }} />
        <path d="M294 142 H316 L312 150 H298 Z" pathLength="1" style={{ '--d': '1.00s' }} />
        <path d="M294 306 V292 H316 V306" pathLength="1" style={{ '--d': '1.03s' }} />
        <path
          d="M299 190 H311 M299 196 H311 M299 246 H311 M299 252 H311"
          pathLength="1"
          style={{ '--d': '1.06s' }}
        />

        {/* Rear pillars */}
        <path d="M140 160 V300 M146 160 V300" pathLength="1" style={{ '--d': '1.09s' }} />
        <path d="M254 160 V300 M260 160 V300" pathLength="1" style={{ '--d': '1.12s' }} />

        {/* Crimson fabric drapes */}
        <path className="drape" d="M101 152 Q150 206 200 154 Q150 186 101 152Z" />
        <path className="drape" d="M299 152 Q250 206 200 154 Q250 186 299 152Z" />
        <path
          d="M101 152 Q150 206 200 154 Q250 206 299 152"
          pathLength="1"
          style={{ '--d': '1.15s' }}
        />
        <path
          d="M101 152 Q150 186 200 154 Q250 186 299 152"
          pathLength="1"
          style={{ '--d': '1.18s' }}
        />
        <path d="M101 154 C124 200 116 240 103 272" pathLength="1" style={{ '--d': '1.22s' }} />
        <path d="M299 154 C276 200 284 240 297 272" pathLength="1" style={{ '--d': '1.25s' }} />
        <circle cx="108" cy="232" r="3" pathLength="1" style={{ '--d': '1.28s' }} />
        <circle cx="292" cy="232" r="3" pathLength="1" style={{ '--d': '1.31s' }} />

        {/* Marigold garland strings */}
        <g id="strings">
          {MARIGOLD_STRINGS.map((str) => (
            <g key={str.x}>
              <path
                d={`M${str.x} 150 V${str.bottomY}`}
                pathLength="1"
                style={{ '--d': str.delay }}
              />
              {Array.from({ length: str.count }).map((_, i) => (
                <circle
                  key={i}
                  cx={str.x}
                  cy={158 + i * 9}
                  r="3.2"
                  className="marigold"
                  fill={str.colors[i % str.colors.length]}
                  style={{ '--d2': `${(1.9 + i * 0.05).toFixed(2)}s` }}
                />
              ))}
            </g>
          ))}
        </g>

        {/* Sacred havan kund & flames */}
        <path d="M168 306 H232 V296 H168 Z" pathLength="1" style={{ '--d': '1.52s' }} />
        <path d="M176 296 H224 V288 H176 Z" pathLength="1" style={{ '--d': '1.55s' }} />
        <path
          className="flame"
          d="M200 288 C188 274 195 260 200 244 C205 260 212 274 200 288Z"
        />
        <path
          className="flame core"
          d="M200 288 C194 280 197 272 200 264 C203 272 206 280 200 288Z"
        />
        <path
          className="flame"
          d="M189 288 C183 280 187 272 189 264 C191 272 195 280 189 288Z"
        />
        <path
          className="flame"
          d="M211 288 C205 280 209 272 211 264 C213 272 217 280 211 288Z"
        />

        {/* Twin kalash pots */}
        <path
          d="M140 306 C135 296 140 288 150 286 C160 288 165 296 160 306 Z"
          pathLength="1"
          style={{ '--d': '1.58s' }}
        />
        <path d="M146 286 V281 H154 V286" pathLength="1" style={{ '--d': '1.61s' }} />
        <circle cx="150" cy="275" r="5" pathLength="1" style={{ '--d': '1.64s' }} />
        <path
          d="M145 280 Q139 271 134 274 M155 280 Q161 271 166 274"
          pathLength="1"
          style={{ '--d': '1.67s' }}
        />

        <path
          d="M240 306 C235 296 240 288 250 286 C260 288 265 296 260 306 Z"
          pathLength="1"
          style={{ '--d': '1.70s' }}
        />
        <path d="M246 286 V281 H254 V286" pathLength="1" style={{ '--d': '1.73s' }} />
        <circle cx="250" cy="275" r="5" pathLength="1" style={{ '--d': '1.76s' }} />
        <path
          d="M245 280 Q239 271 234 274 M255 280 Q261 271 266 274"
          pathLength="1"
          style={{ '--d': '1.79s' }}
        />

        {/* Stepped plinth */}
        <path d="M70 306 H330 V318 H70 Z" pathLength="1" style={{ '--d': '1.83s' }} />
        <path d="M56 318 H344 V330 H56 Z" pathLength="1" style={{ '--d': '1.86s' }} />

        {/* Outer oil diyas */}
        <path
          d="M50 314 Q60 326 70 314 Z"
          transform="translate(-28 -8)"
          pathLength="1"
          style={{ '--d': '1.89s' }}
        />
        <path
          className="flame"
          d="M32 304 C27 298 30 292 32 286 C34 292 37 298 32 304Z"
        />
        <path
          d="M330 314 Q340 326 350 314 Z"
          transform="translate(28 -8)"
          pathLength="1"
          style={{ '--d': '1.92s' }}
        />
        <path
          className="flame"
          d="M368 304 C363 298 366 292 368 286 C370 292 373 298 368 304Z"
        />

        {/* Rangoli base oval */}
        <ellipse cx="200" cy="344" rx="70" ry="10" pathLength="1" style={{ '--d': '1.95s' }} />
        <ellipse cx="200" cy="344" rx="46" ry="6" pathLength="1" style={{ '--d': '1.98s' }} />
        <path d="M130 344 H112 M270 344 H288" pathLength="1" style={{ '--d': '2.01s' }} />
        <circle cx="106" cy="344" r="2.5" pathLength="1" style={{ '--d': '2.04s' }} />
        <circle cx="294" cy="344" r="2.5" pathLength="1" style={{ '--d': '2.07s' }} />
      </svg>

      <h1 className="names mt-1 grid max-w-full justify-items-center gap-[0.08em] font-script text-[clamp(3rem,14vw,5rem)] leading-[1.35] text-gold-soft">
        <span className="w w1">{hero.bride}</span>
        <span className="amp font-display text-[0.42em] text-gold">&amp;</span>
        <span className="w w2">{hero.groom}</span>
      </h1>

      <p className="lead tagline italic text-[1.1rem]">{hero.tagline}</p>

      <div className="cue mt-[10px] grid justify-items-center gap-1 font-display text-[0.68rem] tracking-[0.3em] text-gold uppercase">
        <span>{hero.cue}</span>
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M6 9 L12 15 L18 9" />
        </svg>
      </div>
    </section>
  )
}
