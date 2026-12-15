import { Sparkle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SeaParticles } from './sea-particles'

export type GatePhase = 'closed' | 'opening' | 'radiant'

const WAVE = 'M0 50 Q150 6 300 50 T600 50 T900 50 T1200 50 V100 H0Z'

function Wave({ fill, bottom, dur, delay = 0 }: { fill: string; bottom: string; dur: number; delay?: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 h-[20%] overflow-hidden" style={{ bottom }}>
      <svg
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        className="wave-run h-full w-[200%]"
        style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
      >
        <path d={WAVE} fill={fill} />
      </svg>
    </div>
  )
}

export function ShutterGate({ phase }: { phase: GatePhase }) {
  const isOpen = phase !== 'closed'

  return (
    <div className="absolute inset-0 animate-in fade-in duration-1000">
      {/* dawn sky over the whole stage */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 transition-all duration-[2600ms]',
          isOpen
            ? 'bg-[linear-gradient(180deg,#ffe9b8_0%,#ffd2a1_30%,#bfe9ea_65%,#f7eedb_100%)]'
            : 'bg-[linear-gradient(180deg,#e9f8f8_0%,#cfeef0_55%,#f7eedb_100%)]',
        )}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(10_58_74/0.28)_100%)]" />

      <div
        aria-hidden="true"
        className={cn(
          'absolute left-1/2 top-1/2 size-[220vmax] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-[2400ms]',
          isOpen ? 'opacity-100' : 'opacity-20',
        )}
      >
        <div className="light-rays animate-rays size-full" />
      </div>

      {[0, 1, 2].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 60 20"
          fill="none"
          stroke="#0A3A4A"
          strokeWidth="1.5"
          className="animate-gull absolute w-12 opacity-70"
          style={{ top: `${12 + i * 9}%`, left: 0, animationDelay: `${-i * 7}s`, animationDuration: `${20 + i * 5}s` }}
        >
          <path d="M2 12q10-12 20 0q8-10 18-2M34 6q8-8 14 0q5-5 10-1" />
        </svg>
      ))}

      <SeaParticles intense={isOpen} />

      <div className="relative flex h-full flex-col items-center justify-center gap-6 px-6 pb-[6vh]">
        <p
          className={cn(
            'font-script gold-text text-4xl transition-all duration-1000 md:text-5xl',
            isOpen ? '-translate-y-2 opacity-0' : 'opacity-100',
          )}
        >
          Welcome to our shore
        </p>

        <div className="relative aspect-[5/8] h-[min(66vh,600px)] max-w-[86vw]">
          <div className="gold-surface absolute inset-0 rounded-t-full p-[10px] shadow-[0_40px_80px_-30px_rgb(10_58_74/0.65)]">
            <div className="absolute inset-[4px] rounded-t-full border border-white/60" />
            <div className="relative h-full w-full overflow-hidden rounded-t-full [perspective:1600px]">
              {/* the horizon scene behind the shutters */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffe3a8_0%,#ffc58f_38%,#fbe8c8_62%)]" />
              <div
                aria-hidden="true"
                className={cn(
                  'absolute left-1/2 bottom-[26%] size-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fff_0%,#fff2c2_45%,#ffc86b_100%)] shadow-[0_0_80px_30px_rgb(255_214_120/0.85)] transition-transform duration-[3200ms] ease-out',
                  isOpen ? '-translate-y-[60%]' : 'translate-y-[90%]',
                )}
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-lagoon to-[#0f6f7c]" />
              <div aria-hidden="true" className="sun-glitter absolute bottom-0 left-1/2 h-[30%] w-20 -translate-x-1/2" />
              <Wave fill="#9fdfe2" bottom="24%" dur={14} />
              <Wave fill="#3fb4bd" bottom="15%" dur={11} delay={-3} />
              <Wave fill="#1c8c99" bottom="7%" dur={8} delay={-5} />
              <Wave fill="#0f6f7c" bottom="-2%" dur={6} delay={-1} />

              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 bg-white transition-opacity duration-[2400ms]',
                  phase === 'radiant' ? 'opacity-60' : 'opacity-0',
                )}
              />
              <ShutterPanel side="left" open={isOpen} />
              <ShutterPanel side="right" open={isOpen} />
            </div>
          </div>

          <div className="gold-surface absolute -top-4 left-1/2 flex size-9 -translate-x-1/2 rotate-45 items-center justify-center shadow-md">
            <Sparkle aria-hidden="true" className="size-4 -rotate-45 fill-white text-white" />
          </div>
          <div className="gold-surface absolute -bottom-3 left-1/2 h-3 w-[118%] -translate-x-1/2 rounded-sm shadow-md" />
        </div>
      </div>

      {/* sand and foam line */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[9vh] bg-gradient-to-t from-sand-deep to-sand">
        <div className="absolute inset-x-0 -top-2 h-2 bg-gradient-to-b from-transparent to-white/80" />
      </div>

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,#fff_0%,#fff3cf_40%,#ffe2a0_100%)] transition-opacity duration-[1100ms] ease-in',
          phase === 'radiant' ? 'opacity-100' : 'opacity-0',
        )}
      />
      <p className="sr-only" aria-live="polite">
        {isOpen ? 'The shutters are opening onto the sunrise' : 'Beach hut shutters appear'}
      </p>
    </div>
  )
}

function ShutterPanel({ side, open }: { side: 'left' | 'right'; open: boolean }) {
  const isLeft = side === 'left'
  return (
    <div
      className={cn(
        'door-panel shutter absolute inset-y-0 w-1/2',
        isLeft ? 'left-0 origin-left border-r-2 border-white/40' : 'right-0 origin-right border-l-2 border-white/40',
        open && 'brightness-110',
      )}
      style={{ transform: open ? `rotateY(${isLeft ? 98 : -98}deg)` : 'rotateY(0deg)' }}
    >
      <div className="absolute inset-x-[10%] top-[8%] h-[3%] rounded-full bg-white/25" />
      <div className="absolute inset-x-[10%] bottom-[8%] h-[3%] rounded-full bg-white/25" />
      {/* hinges */}
      {['top-[16%]', 'top-[48%]', 'top-[80%]'].map((t) => (
        <div
          key={t}
          className={cn('gold-surface absolute h-[3.5%] w-[14%] rounded-sm shadow-sm', t, isLeft ? 'left-0' : 'right-0')}
        />
      ))}
      {/* shell handle */}
      <div
        className={cn(
          'gold-surface absolute top-[50%] h-[8%] w-[7%] rounded-full shadow-sm',
          isLeft ? 'right-[8%]' : 'left-[8%]',
        )}
      />
    </div>
  )
}