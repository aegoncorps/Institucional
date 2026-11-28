import { useEffect, useRef } from 'react'
import { LOGO_PATHS } from './Logo'

type Dot = { x: number; y: number }

export function ParticleLogo() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: -10000, y: -10000, pulseX: -10000, pulseY: -10000, pulseAt: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let dots: Dot[] = []
    let frame = 0
    let width = 0
    let height = 0
    const mask = document.createElement('canvas')
    const maskContext = mask.getContext('2d', { willReadFrequently: true })!
    const drawMask = () => {
      const bounds = canvas.getBoundingClientRect()
      width = Math.max(1, Math.round(bounds.width))
      height = Math.max(1, Math.round(bounds.height))
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      mask.width = width
      mask.height = height
      const scale = Math.min(width / 198, height / 62) * .96
      const offsetX = (width - 198 * scale) / 2 - 36 * scale
      const offsetY = (height - 62 * scale) / 2 - 22 * scale
      maskContext.setTransform(scale, 0, 0, scale, offsetX, offsetY)
      maskContext.fillStyle = '#fff'
      for (const path of [LOGO_PATHS.a, LOGO_PATHS.e, LOGO_PATHS.g, LOGO_PATHS.o, LOGO_PATHS.n]) maskContext.fill(new Path2D(path), 'evenodd')
      const pixels = maskContext.getImageData(0, 0, width, height).data
      dots = []
      const step = Math.max(6, Math.round(width / 165))
      for (let y = 0; y < height; y += step) for (let x = 0; x < width; x += step) if (pixels[(y * width + x) * 4 + 3] > 128) dots.push({ x, y })
      render(performance.now())
    }
    const render = (time: number) => {
      context.clearRect(0, 0, width, height)
      const p = pointer.current
      const elapsed = (time - p.pulseAt) / 1000
      const radius = elapsed * 420
      for (const dot of dots) {
        const dx = dot.x - p.x, dy = dot.y - p.y, distance = Math.hypot(dx, dy)
        const influence = reduce.matches ? 0 : Math.max(0, 1 - distance / 115)
        const rippleDistance = Math.hypot(dot.x - p.pulseX, dot.y - p.pulseY)
        const wave = !reduce.matches && elapsed < 1.8 ? Math.max(0, 1 - Math.abs(rippleDistance - radius) / 55) * (1 - elapsed / 1.8) : 0
        const shift = influence * 18 + wave * 12
        const length = distance || 1
        context.beginPath()
        context.fillStyle = `rgba(255,255,255,${Math.min(1, .24 + influence * .7 + wave * .7)})`
        context.arc(dot.x + dx / length * shift, dot.y + dy / length * shift, 1.6 + influence * .55 + wave * .45, 0, Math.PI * 2)
        context.fill()
      }
    }
    const tick = (time: number) => { render(time); frame = requestAnimationFrame(tick) }
    const observer = new ResizeObserver(drawMask)
    observer.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      frame = 0
      if (entry.isIntersecting && !reduce.matches) frame = requestAnimationFrame(tick)
    })
    visibility.observe(canvas)
    return () => { observer.disconnect(); visibility.disconnect(); cancelAnimationFrame(frame) }
  }, [])

  return <button className="particle-logo" type="button" aria-label="Animar a marca Aegon" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); pointer.current.x = event.clientX - rect.left; pointer.current.y = event.clientY - rect.top }} onPointerLeave={() => { pointer.current.x = -10000; pointer.current.y = -10000 }} onClick={(event) => { const rect = event.currentTarget.getBoundingClientRect(); pointer.current.pulseX = event.detail ? event.clientX - rect.left : rect.width / 2; pointer.current.pulseY = event.detail ? event.clientY - rect.top : rect.height / 2; pointer.current.pulseAt = performance.now() }}><canvas ref={canvasRef} aria-hidden="true" /><span className="sr-only">Aegon</span></button>
}
