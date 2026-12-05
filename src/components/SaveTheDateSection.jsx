import { useCallback, useEffect, useRef, useState } from 'react'

function getTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
  const totalSec = Math.floor(diff / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const mins = Math.floor((totalSec % 3600) / 60)
  const secs = totalSec % 60
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  }
}

export function SaveTheDateSection({ saveTheDate, targetIso, onRevealBurst }) {
  const cardRef = useRef(null)
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const checkCounterRef = useRef(0)
  const [revealed, setRevealed] = useState(false)
  const [foilRemoved, setFoilRemoved] = useState(false)
  const [countdown, setCountdown] = useState(() => getTimeRemaining(targetIso))

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getTimeRemaining(targetIso))
    }, 1000)
    return () => clearInterval(id)
  }, [targetIso])

  const triggerReveal = useCallback(() => {
    if (revealed) return
    setRevealed(true)
    const rect = cardRef.current?.getBoundingClientRect()
    if (rect && onRevealBurst) {
      onRevealBurst(rect.left + rect.width / 2, rect.top + rect.height / 2)
    }
    window.setTimeout(() => {
      setFoilRemoved(true)
    }, 720)
  }, [onRevealBurst, revealed])

  useEffect(() => {
    if (revealed || foilRemoved) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const drawFoil = () => {
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(280, Math.round(rect.width || 320))
      const h = Math.max(160, Math.round(rect.height || 190))
      canvas.width = w
      canvas.height = h

      // Metallic gold brushed foil gradient matching reference
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#be9138')
      grad.addColorStop(0.24, '#e9cd82')
      grad.addColorStop(0.48, '#b88b34')
      grad.addColorStop(0.74, '#f2dc9f')
      grad.addColorStop(1, '#bd9038')
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      // Fine foil shimmer grain
      for (let i = 0; i < 480; i++) {
        const x = Math.random() * w
        const y = Math.random() * h
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(255, 250, 225, 0.085)' : 'rgba(90, 58, 12, 0.07)'
        ctx.fillRect(x, y, 2, 1)
      }

      // Dashed inner foil border
      ctx.save()
      ctx.strokeStyle = 'rgba(74, 13, 24, 0.45)'
      ctx.lineWidth = 1
      ctx.setLineDash([3, 4])
      ctx.strokeRect(10, 10, w - 20, h - 20)
      ctx.restore()

      // Foil typography
      ctx.fillStyle = '#3a1a12'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const scale = w / 320
      ctx.font = `400 ${Math.round(30 * scale)}px "Great Vibes", cursive`
      ctx.fillText(saveTheDate.scratchTitle, w / 2, h / 2 - 20 * scale)

      ctx.font = `500 ${Math.round(12 * scale)}px "Cinzel", serif`
      ctx.fillText(
        saveTheDate.scratchSubtitle.split('').join(' '),
        w / 2,
        h / 2 + 16 * scale,
      )

      // 4-point sparkle star beneath THE DATE
      const sx = w / 2
      const sy = h / 2 + 44 * scale
      const outer = 5.2 * scale
      const inner = 1.6 * scale
      ctx.save()
      ctx.fillStyle = '#4a0d18'
      ctx.beginPath()
      ctx.moveTo(sx, sy - outer)
      ctx.quadraticCurveTo(sx + inner * 0.4, sy - inner * 0.4, sx + outer, sy)
      ctx.quadraticCurveTo(sx + inner * 0.4, sy + inner * 0.4, sx, sy + outer)
      ctx.quadraticCurveTo(sx - inner * 0.4, sy + inner * 0.4, sx - outer, sy)
      ctx.quadraticCurveTo(sx - inner * 0.4, sy - inner * 0.4, sx, sy - outer)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    drawFoil()
    document.fonts?.ready?.then(() => {
      if (!revealed) drawFoil()
    })
  }, [foilRemoved, revealed, saveTheDate.scratchSubtitle, saveTheDate.scratchTitle])

  const getLocalPos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  const scratchAt = (pos) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    if (lastPointRef.current) {
      ctx.lineWidth = 40
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else {
      ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2)
      ctx.fill()
    }
    lastPointRef.current = pos

    checkCounterRef.current += 1
    if (checkCounterRef.current % 6 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let cleared = 0
      const step = 16
      const totalSampled = Math.ceil(data.length / (4 * step))
      for (let i = 3; i < data.length; i += 4 * step) {
        if (data[i] < 64) cleared += 1
      }
      if (cleared / totalSampled > 0.42) {
        triggerReveal()
      }
    }
  }

  const handlePointerDown = (e) => {
    if (revealed) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    isDrawingRef.current = true
    lastPointRef.current = null
    scratchAt(getLocalPos(e))
  }

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return
    scratchAt(getLocalPos(e))
  }

  const handlePointerUp = () => {
    isDrawingRef.current = false
    lastPointRef.current = null
  }

  return (
    <section className="lazy-section grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] text-center">
      <svg className="divider h-[28px] w-[180px] max-w-full text-gold" aria-hidden="true">
        <use href="#div" />
      </svg>

      <p className="eyebrow m-0 font-display text-[0.72rem] tracking-[0.32em] text-gold uppercase">
        {saveTheDate.eyebrow}
      </p>

      <div
        ref={cardRef}
        className="scratch relative h-[172px] w-full min-w-0 max-w-[320px] select-none overflow-hidden rounded-[16px] min-[360px]:h-[190px]"
        id="scratch"
      >
        <div
          className="date-reveal absolute inset-0 grid select-none content-center justify-items-center gap-1"
          aria-live="polite"
        >
          <span className="weekday italic">{saveTheDate.weekday}</span>
          <span className="day font-display text-[3rem] leading-none text-gold-soft min-[360px]:text-[3.4rem]">
            {saveTheDate.day}
          </span>
          <span className="month font-display text-[0.88rem] tracking-[0.22em] text-gold min-[360px]:text-base min-[360px]:tracking-[0.3em]">
            {saveTheDate.monthYear}
          </span>
        </div>

        {!foilRemoved && (
          <canvas
            ref={canvasRef}
            id="foil"
            aria-label="Scratch foil to reveal the wedding date"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`absolute inset-0 h-full w-full cursor-grab ${
              revealed ? 'done' : ''
            }`}
          />
        )}
      </div>

      <button
        type="button"
        id="revealAll"
        hidden={revealed}
        onClick={triggerReveal}
        className="reveal-link cursor-pointer border-0 bg-transparent font-body text-[0.9rem] italic text-[rgba(248,239,220,0.6)] underline"
      >
        {saveTheDate.fallbackLabel}
      </button>

      <div
        className="countdown mt-[18px] grid w-full min-w-0 max-w-[380px] grid-cols-4 gap-[6px] min-[360px]:gap-[10px]"
        aria-label="Countdown to the wedding"
      >
        {[
          { value: countdown.days, label: 'Days' },
          { value: countdown.hours, label: 'Hours' },
          { value: countdown.mins, label: 'Mins' },
          { value: countdown.secs, label: 'Secs' },
        ].map((unit) => (
          <div
            key={unit.label}
            className="min-w-0 rounded-[10px] border border-[rgba(212,171,85,0.45)] bg-[rgba(42,6,14,0.6)] px-0.5 py-2 min-[360px]:px-1 min-[360px]:py-[10px]"
          >
            <b className="block font-display text-[1.24rem] font-medium tabular-nums text-gold-soft min-[360px]:text-[1.5rem]">
              {unit.value}
            </b>
            <span className="font-display text-[0.58rem] tracking-[0.1em] text-gold uppercase min-[360px]:text-[0.7rem] min-[360px]:tracking-[0.18em]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
