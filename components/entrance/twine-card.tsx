'use client'

import { useRef, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'
import { TwineKnot } from './twine-knot'

type TwineCardProps = {
  untied: boolean
  leaving: boolean
  onUntie: () => void
}

const bandTransition = 'transition-all duration-[1100ms] ease-[cubic-bezier(0.6,0.05,0.3,1)]'

export function TwineCard({ untied, leaving, onUntie }: TwineCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current
    if (!el || untied) return
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5
    const y = (e.clientY - b.top) / b.height - 0.5
    el.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const onLeave = () => {
    const el = tiltRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-8 px-6">
      <div
        aria-hidden="true"
        className="animate-glow pointer-events-none absolute left-1/2 top-1/2 size-[min(120vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_226_160/0.55)_0%,rgb(127_211_216/0.25)_35%,transparent_65%)]"
      />

      <div ref={tiltRef} onPointerMove={onMove} onPointerLeave={onLeave} className="tilt relative z-10">
        <button
          type="button"
          onClick={onUntie}
          disabled={untied}
          aria-label="Untie the twine to open the invitation"
          className={cn(
            'group relative block aspect-[5/7] w-[min(84vw,380px)] cursor-pointer rounded-md bg-[#fbf5e6] outline-offset-8 transition-all duration-[900ms] ease-out disabled:cursor-default',
            untied && 'shadow-[0_0_90px_rgb(255_226_160/0.8)]',
            leaving && 'scale-110 opacity-0 blur-sm',
          )}
        >
          <FoldedCover />

          {/* Vertical twine bands */}
          <span
            aria-hidden="true"
            className={cn(
              'rope-v pointer-events-none absolute left-1/2 top-0 z-10 h-1/2 w-3 -translate-x-1/2 bg-[#b58d52]',
              bandTransition,
              untied && '-translate-y-[130%] opacity-0',
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'rope-v pointer-events-none absolute bottom-0 left-1/2 z-10 h-1/2 w-3 -translate-x-1/2 bg-[#b58d52]',
              bandTransition,
              untied && 'translate-y-[130%] opacity-0',
            )}
          />

          {/* Horizontal twine bands */}
          <span
            aria-hidden="true"
            className={cn(
              'rope-h pointer-events-none absolute left-0 top-1/2 z-10 h-3 w-1/2 -translate-y-1/2 bg-[#b58d52]',
              bandTransition,
              untied && '-translate-x-[130%] opacity-0',
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'rope-h pointer-events-none absolute right-0 top-1/2 z-10 h-3 w-1/2 -translate-y-1/2 bg-[#b58d52]',
              bandTransition,
              untied && 'translate-x-[130%] opacity-0',
            )}
          />

          {/* Center starfish knot */}
          <div className="relative z-20">
            <TwineKnot untied={untied} />
          </div>
        </button>
      </div>

      <p
        className={cn(
          'relative z-10 text-center text-sm tracking-[0.35em] text-ocean uppercase transition-opacity duration-500',
          untied ? 'opacity-0' : 'animate-pulse',
        )}
      >
        Touch the starfish to untie
      </p>
    </div>
  )
}

function FoldedCover() {
  return (
    <div className="paper absolute inset-0 overflow-hidden rounded-md bg-[#fbf5e6] shadow-[0_30px_60px_-20px_rgb(10_58_74/0.55)]">
      {/* Outer & inner borders */}
      <div className="absolute inset-3 rounded-[3px] border border-gold/70" />
      <div className="absolute inset-5 rounded-[3px] border border-lagoon/40" />

      {/* Folded envelope flaps & crease shadows */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="flapTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e6d3b3" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="flapBottom" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ead9b0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Bottom folded flap */}
        <polygon points="0,420 150,205 300,420" fill="url(#flapBottom)" />
        {/* Top folded flap */}
        <polygon points="0,0 150,215 300,0" fill="url(#flapTop)" />

        {/* Gold-embossed fold seams */}
        <path d="M0 0 L150 215 L300 0" fill="none" stroke="#c9a24b" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M0 420 L150 205 L300 420" fill="none" stroke="#c9a24b" strokeOpacity="0.45" strokeWidth="1" />
      </svg>

      {(['left-4 top-4', 'right-4 top-4 rotate-90', 'right-4 bottom-4 rotate-180', 'left-4 bottom-4 -rotate-90'] as const).map(
        (position) => (
          <WaveCorner key={position} className={position} />
        ),
      )}

      {/* Minimal sealed cover text — no wedding details shown until opened */}
      <div className="relative flex h-full flex-col items-center justify-between px-8 py-12 text-center font-serif-beach">
        <p className="text-[0.65rem] tracking-[0.45em] text-abyss/60 uppercase">Wedding Invitation</p>
        <p className="font-script gold-text translate-y-16 text-4xl tracking-wide">S &amp; S</p>
      </div>

      <div aria-hidden="true" className="glare pointer-events-none absolute inset-0" />
    </div>
  )
}

function WaveCorner({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={cn('absolute size-8 text-gold', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M2 38 V12 Q2 2 12 2 H38" />
      <path d="M8 38 V16 Q8 8 16 8 H38" opacity="0.55" />
      <path d="M12 22 q3-5 6 0 t6 0" stroke="#3fb4bd" />
      <circle cx="11" cy="11" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}