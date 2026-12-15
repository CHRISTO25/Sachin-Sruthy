'use client'

import { useEffect, useRef } from 'react'

type Kind = 'bubble' | 'glint' | 'spray'
type Particle = {
  kind: Kind
  x: number
  y: number
  vx: number
  vy: number
  r: number
  age: number
  max: number
  phase: number
}

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export function SeaParticles({ intense }: { intense: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const boost = useRef(intense)

  useEffect(() => {
    boost.current = intense
  }, [intense])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const parts: Particle[] = []
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()

    const spawn = (kind: Kind, initial = false): Particle => {
      if (kind === 'bubble') {
        const r = rand(2, 7)
        return { kind, x: rand(0, w), y: initial ? rand(0, h) : h + r, vx: 0, vy: -rand(22, 64), r, age: 0, max: 99, phase: rand(0, 6.28) }
      }
      if (kind === 'glint') {
        return { kind, x: rand(0, w), y: rand(h * 0.45, h), vx: 0, vy: 0, r: rand(4, 11), age: initial ? rand(0, 2) : 0, max: rand(1.4, 3.2), phase: 0 }
      }
      return { kind, x: rand(0, w), y: h * rand(0.7, 0.95), vx: rand(-40, 40), vy: -rand(140, 280), r: rand(1, 2.6), age: 0, max: rand(0.9, 1.6), phase: 0 }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const count = (kind: Kind) => parts.reduce((n, p) => n + (p.kind === kind ? 1 : 0), 0)

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06

      const k = boost.current ? 1.7 : 1
      const target = { bubble: Math.round(34 * k), glint: Math.round(24 * k), spray: boost.current ? 16 : 3 }
      ;(Object.keys(target) as Kind[]).forEach((kind) => {
        let c = count(kind)
        while (c < target[kind] && !still) {
          parts.push(spawn(kind))
          c++
        }
      })

      ctx.clearRect(0, 0, w, h)

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.age += dt
        const px = p.x + mouse.x * p.r * 6
        const py = p.y + mouse.y * p.r * 3

        if (p.kind === 'bubble') {
          p.phase += dt * 2
          p.x += Math.sin(p.phase) * 10 * dt
          p.y += p.vy * dt
          if (p.y < -12) { parts.splice(i, 1); continue }
          ctx.globalAlpha = 0.65
          ctx.strokeStyle = '#ffffff'
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(px, py, p.r, 0, 6.283)
          ctx.stroke()
          ctx.globalAlpha = 0.18
          ctx.fillStyle = '#bfe9ea'
          ctx.fill()
          ctx.globalAlpha = 0.9
          ctx.fillStyle = '#fff'
          ctx.fillRect(px - p.r * 0.45, py - p.r * 0.5, p.r * 0.35, p.r * 0.35)
        } else if (p.kind === 'glint') {
          if (p.age > p.max) { parts.splice(i, 1); continue }
          const a = Math.sin((p.age / p.max) * Math.PI)
          ctx.globalAlpha = a
          ctx.strokeStyle = '#fff6d6'
          ctx.lineWidth = 1.4
          ctx.shadowColor = '#f3dc9b'
          ctx.shadowBlur = 8
          ctx.beginPath()
          ctx.moveTo(px - p.r, py)
          ctx.lineTo(px + p.r, py)
          ctx.moveTo(px, py - p.r)
          ctx.lineTo(px, py + p.r)
          ctx.stroke()
          ctx.shadowBlur = 0
        } else {
          p.vy += 360 * dt
          p.x += p.vx * dt
          p.y += p.vy * dt
          if (p.age > p.max) { parts.splice(i, 1); continue }
          ctx.globalAlpha = 1 - p.age / p.max
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(px, py, p.r, 0, 6.283)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      if (!still) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5
      mouse.ty = e.clientY / window.innerHeight - 0.5
    }
    const onVisible = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !still) {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    }
    const onResize = () => {
      resize()
      if (still) draw(performance.now())
    }

    resize()
    for (let i = 0; i < 34; i++) parts.push(spawn('bubble', true))
    for (let i = 0; i < 24; i++) parts.push(spawn('glint', true))
    raf = requestAnimationFrame(draw)

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}