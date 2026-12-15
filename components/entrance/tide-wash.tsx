'use client'

import { cn } from '@/lib/utils'

const WAVE = 'M0 50 Q150 0 300 50 T600 50 T900 50 T1200 50 V100 H0Z'

function Layer({
  fill,
  delay,
  active,
}: {
  fill: string
  delay: string
  active: boolean
}) {
  return (
    <div
      className={cn(
        'absolute inset-0 transition-transform duration-[1500ms] ease-[cubic-bezier(0.45,0,0.2,1)]',
        active ? '-translate-y-[4%]' : 'translate-y-[calc(100%+120px)]',
      )}
      style={{ transitionDelay: delay }}
    >
      <div className="absolute inset-x-0 -top-[99px] h-[100px] overflow-hidden">
        <svg
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          className="wave-run h-full w-[200%]"
          style={{ animationDuration: '4s' }}
        >
          <path d={WAVE} fill={fill} />
        </svg>
      </div>
      <div className="absolute inset-0" style={{ background: fill }} />
    </div>
  )
}

export function TideWash({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-[60] overflow-hidden',
        !active && 'invisible',
      )}
    >
      <Layer fill="#7FD3D8" delay="0s" active={active} />
      <Layer fill="#BFE9EA" delay="0.18s" active={active} />
      <Layer fill="#ffffff" delay="0.36s" active={active} />
    </div>
  )
}