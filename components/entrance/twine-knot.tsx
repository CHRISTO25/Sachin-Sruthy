import { cn } from '@/lib/utils'

const partTransition =
  'transition-all duration-[1000ms] ease-[cubic-bezier(0.6,0.05,0.3,1)] [transform-box:fill-box]'

const starPoints = (cx: number, cy: number, R: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 ? r : R
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`
  }).join(' ')

const STAR = starPoints(100, 74, 25, 11)
const DOTS = Array.from({ length: 5 }, (_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
  return { x: 100 + Math.cos(a) * 15, y: 74 + Math.sin(a) * 15 }
})

function Rope({ d, width = 9 }: { d: string; width?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="url(#rope)" strokeWidth={width} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke="#6e5424"
        strokeOpacity="0.35"
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray="2 5"
      />
    </>
  )
}

export function TwineKnot({ untied }: { untied: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 150"
      className={cn(
        'absolute left-1/2 top-1/2 w-[190px] overflow-visible drop-shadow-[0_8px_10px_rgb(90_65_20/0.4)]',
        untied ? '-translate-x-1/2 -translate-y-1/2' : 'animate-twine',
      )}
    >
      <defs>
        <linearGradient id="rope" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9c8048" />
          <stop offset="45%" stopColor="#ecdcae" />
          <stop offset="100%" stopColor="#b79a63" />
        </linearGradient>
        <radialGradient id="starfish" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0%" stopColor="#ffc3a4" />
          <stop offset="100%" stopColor="#e2674a" />
        </radialGradient>
      </defs>

      {/* tails */}
      <g
        className={cn(partTransition, '[transform-origin:right_top]', untied && 'opacity-0')}
        style={untied ? { transform: 'translate(-60px, 60px) rotate(-60deg)' } : undefined}
      >
        <Rope d="M96 80 C84 108 66 126 54 144" width={8} />
      </g>
      <g
        className={cn(partTransition, '[transform-origin:left_top]', untied && 'opacity-0')}
        style={untied ? { transform: 'translate(60px, 60px) rotate(60deg)' } : undefined}
      >
        <Rope d="M104 80 C116 108 134 126 146 144" width={8} />
      </g>

      {/* loops */}
      <g
        className={cn(partTransition, '[transform-origin:right_center]', untied && 'opacity-0')}
        style={untied ? { transform: 'translate(-80px, -30px) rotate(-55deg) scale(0.7)' } : undefined}
      >
        <Rope d="M100 74 C70 18 12 24 22 64 C28 96 74 92 100 74" />
      </g>
      <g
        className={cn(partTransition, '[transform-origin:left_center]', untied && 'opacity-0')}
        style={untied ? { transform: 'translate(80px, -30px) rotate(55deg) scale(0.7)' } : undefined}
      >
        <Rope d="M100 74 C130 18 188 24 178 64 C172 96 126 92 100 74" />
      </g>

      {/* starfish knot */}
      <g
        className={cn(partTransition, '[transform-origin:center]', untied && 'opacity-0')}
        style={untied ? { transform: 'scale(0) rotate(144deg)' } : undefined}
      >
        <polygon
          points={STAR}
          fill="url(#starfish)"
          stroke="#e2674a"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="1.8" fill="#fff3e0" fillOpacity="0.9" />
        ))}
        <circle cx="100" cy="74" r="3.2" fill="#fff3e0" />
      </g>
    </svg>
  )
}