import { useEffect, useImperativeHandle, useRef } from 'react'

const PETAL_COLORS = ['#d9234d', '#e4572e', '#f29a1e', '#f7c531', '#f8de8c']
const SPARK_COLORS = ['#f0d898', '#ffd978', '#d4ab55']

export function PetalsCanvas({ ref: externalRef }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const rafRef = useRef(0)
  const loopFnRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const step = () => {
      const list = particlesRef.current
      ctx.clearRect(0, 0, width, height)

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i]
        p.age += 1
        p.phase += p.swaySpeed
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx + Math.sin(p.phase) * p.swayAmp
        p.y += p.vy
        p.rot += p.vRot

        let alpha = p.alpha
        if (p.maxAge && p.age > p.maxAge * 0.72) {
          const t = (p.age - p.maxAge * 0.72) / (p.maxAge * 0.28)
          alpha *= Math.max(0, 1 - t)
        }

        if (
          alpha <= 0.01 ||
          p.y > height + 40 ||
          p.x < -50 ||
          p.x > width + 50 ||
          (p.maxAge && p.age >= p.maxAge)
        ) {
          list.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        if (p.kind === 'spark') {
          ctx.globalAlpha = alpha * (0.65 + 0.35 * Math.sin(p.phase * 2))
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(0, 0, p.rx, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.scale(1, 0.55 + 0.45 * Math.cos(p.phase * 1.4))
          ctx.globalAlpha = alpha
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = 0
        ctx.clearRect(0, 0, width, height)
      }
    }

    loopFnRef.current = () => {
      if (!rafRef.current && particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(step)
      }
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
      loopFnRef.current = null
    }
  }, [])

  useImperativeHandle(
    externalRef,
    () => ({
      burstDoorOpen() {
        const prefersReduced = window.matchMedia?.(
          '(prefers-reduced-motion: reduce)',
        )?.matches
        if (prefersReduced) return

        const w = window.innerWidth
        const h = window.innerHeight
        const list = particlesRef.current

        // Subtle gold sparks along the opening center seam (0-1.4s)
        for (let i = 0; i < 16; i++) {
          list.push({
            kind: 'spark',
            x: w / 2 + (Math.random() - 0.5) * 140,
            y: h * (0.2 + Math.random() * 0.58),
            rx: 1.1 + Math.random() * 1.3,
            ry: 1.1,
            vx: (Math.random() - 0.5) * 1.1,
            vy: -0.35 - Math.random() * 0.65,
            gravity: 0.012,
            drag: 0.99,
            swayAmp: 0.2,
            swaySpeed: 0.05,
            phase: Math.random() * Math.PI * 2,
            rot: 0,
            vRot: 0,
            alpha: 0.85,
            age: 0,
            maxAge: 75 + Math.floor(Math.random() * 35),
            color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          })
        }

        // Celebratory petal shower drifting across Hero (settles off-screen ~5.5s)
        const count = w < 640 ? 34 : 48
        for (let i = 0; i < count; i++) {
          list.push({
            kind: 'petal',
            x: w * (0.05 + Math.random() * 0.9),
            y: -20 - Math.random() * (h * 0.45),
            rx: 5.5 + Math.random() * 3.5,
            ry: 3.1 + Math.random() * 1.8,
            vx: (Math.random() - 0.5) * 1.1,
            vy: 1.5 + Math.random() * 1.9,
            gravity: 0.022,
            drag: 0.996,
            swayAmp: 0.45 + Math.random() * 0.85,
            swaySpeed: 0.02 + Math.random() * 0.025,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.07,
            alpha: 0.86 + Math.random() * 0.14,
            age: 0,
            maxAge: 280 + Math.floor(Math.random() * 60),
            color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          })
        }

        loopFnRef.current?.()
      },

      burstAt(cx, cy) {
        const prefersReduced = window.matchMedia?.(
          '(prefers-reduced-motion: reduce)',
        )?.matches
        if (prefersReduced) return

        const list = particlesRef.current
        const count = 40

        // Radial fountain burst centered on #scratch card
        for (let i = 0; i < count; i++) {
          const spread = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.55
          const speed = 3.2 + Math.random() * 7.2
          list.push({
            kind: 'petal',
            x: cx + (Math.random() - 0.5) * 32,
            y: cy + (Math.random() - 0.5) * 20,
            rx: 5.5 + Math.random() * 3.8,
            ry: 3.2 + Math.random() * 2.1,
            vx: Math.cos(spread) * speed,
            vy: Math.sin(spread) * speed - 2.2,
            gravity: 0.16,
            drag: 0.985,
            swayAmp: 0.35 + Math.random() * 0.6,
            swaySpeed: 0.03 + Math.random() * 0.03,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.14,
            alpha: 0.9 + Math.random() * 0.1,
            age: 0,
            maxAge: 170 + Math.floor(Math.random() * 50),
            color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          })
        }

        loopFnRef.current?.()
      },
    }),
    [],
  )

  return (
    <canvas
      ref={canvasRef}
      id="petals"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  )
}
