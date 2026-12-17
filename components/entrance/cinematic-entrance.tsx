'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import Image from 'next/image'

const isPhone = () => window.matchMedia('(pointer: coarse)').matches

type Stage = 'card' | 'untying' | 'opening' | 'fade'

const UNTYING_MS = 1300
const OPENING_MS = 2800
const FADE_MS = 800

type Props = {
  /** Fired once, on the first guest gesture, so audio and confetti are allowed to start. */
  onStart?: () => void
  /** Fired when the entrance has fully faded out to reveal the main page. */
  onComplete?: () => void
}

/* ---------- WebGL shoreline: translucent water, lace foam, wet sand, sun glitter ---------- */
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;
float h(vec2 u){return fract(sin(dot(u,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 u){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nz(u);u*=2.03;a*=.5;}return s;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  float phase=sin(t*.16*6.2831)*.5+.5;
  float edge=.14+.4*phase+(fbm(vec2(uv.x*asp*3.,t*.2))-.5)*.12;
  float dist=uv.y-edge;
  float water=smoothstep(0.,.012,dist);
  vec2 q=vec2(uv.x*asp*4.,uv.y*6.);
  vec2 fl=vec2(t*.15,-t*.3);
  float n=fbm(q+fl);
  float nx=fbm(q+fl+vec2(.03,0.)),ny=fbm(q+fl+vec2(0.,.03));
  float n2=fbm(q*2.+vec2(-t*.2,t*.25));
  vec3 col=mix(vec3(.38,.82,.8),vec3(.02,.34,.43),smoothstep(0.,.7,dist))+(n-.5)*.2;
  col+=(n-nx)*5.+(n-ny)*3.;
  col=mix(col,vec3(1.,.88,.7),(1.-smoothstep(0.,.3,dist))*.22);
  float spk=pow(smoothstep(.62,.95,n*n2*2.3),3.);
  col+=vec3(1.,.93,.72)*spk*exp(-pow((uv.x-.5)*asp*2.2,2.))*1.6;
  float aw=water*mix(.55,.85,smoothstep(0.,.7,dist));
  float foam=smoothstep(0.,.04,dist)*(1.-smoothstep(.03,.1,dist))*smoothstep(.35,.65,fbm(q*3.5+t*.4)+.2);
  float wet=smoothstep(.0,-.02,dist)*(1.-smoothstep(-.02,-.16,dist))*.28;
  vec3 rgb=col*aw+vec3(1.)*foam*.9+vec3(.1,.08,.05)*wet;
  gl_FragColor=vec4(rgb,min(1.,aw+foam*.9+wet));
}`

function Shore() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false })
    if (!gl) {
      canvas.style.display = 'none'
      return
    }
    const mk = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, isPhone() ? src.replace('i<4', 'i<3') : src)
      gl.compileShader(s)
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
    }
    const vs = mk(gl.VERTEX_SHADER, VERT)
    const fs = mk(gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()!
    if (!vs || !fs) {
      canvas.style.display = 'none'
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = 'none'
      return
    }
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    let raf = 0
    let drawn = 0

    const resize = () => {
      const dpr = isPhone() ? 0.6 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, canvas.offsetWidth * dpr)
      canvas.height = Math.max(1, canvas.offsetHeight * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const draw = () => {
      if (!still) raf = requestAnimationFrame(draw)
      const now = performance.now()
      if (isPhone() && now - drawn < 40) return
      drawn = now
      gl.uniform2f(uR, canvas.width, canvas.height)
      gl.uniform1f(uT, (performance.now() - t0) / 1000)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="ce-shore" />
}

/* ---------- sunlit dust drifting through the air ---------- */
function Dust() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx || isPhone()) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const P = Array.from({ length: 44 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), r: 1 + Math.random() * 3, ph: Math.random() * 6.28,
    }))
    let raf = 0
    let last = performance.now()
    let W = 0
    let H = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = c.width = c.offsetWidth * dpr
      H = c.height = c.offsetHeight * dpr
    }
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of P) {
        p.x += dt * (0.012 + 0.02 * p.z) * (1 + 0.6 * Math.sin(t * 0.3 + p.ph))
        p.y += dt * Math.sin(t * 0.5 + p.ph) * 0.006
        if (p.x > 1.05) p.x = -0.05
        if (p.y < -0.05) p.y = 1.05
        if (p.y > 1.05) p.y = -0.05
        const a = (0.12 + 0.38 * p.z) * (0.6 + 0.4 * Math.sin(t * 1.2 + p.ph))
        const rad = p.r * (0.6 + p.z) * (W / 900 + 0.6)
        const x = p.x * W
        const y = p.y * H
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad * 2)
        g.addColorStop(0, `rgba(255,244,214,${a})`)
        g.addColorStop(1, 'rgba(255,244,214,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, rad * 2, 0, 6.2832)
        ctx.fill()
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="ce-dust" />
}

/* ---------- natural-fibre rope: base strand, twist stripes, highlight ---------- */
function Rope({ d, w = 7 }: { d: string; w?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="#B99B67" strokeWidth={w} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#6F5530" strokeWidth={w} strokeDasharray="2 4.2" opacity=".55" />
      <path d={d} fill="none" stroke="#F0E0B4" strokeWidth={1.6} strokeDasharray="1.6 5" opacity=".7" transform="translate(-1.4 -1.6)" />
    </>
  )
}

export function CinematicEntrance({ onStart, onComplete }: Props) {
  const [stage, setStage] = useState<Stage>('card')
  const started = useRef(false)
  const completeRef = useRef(onComplete)
  const startRef = useRef(onStart)
  const root = useRef<HTMLDivElement>(null)
  const twine = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)

  useEffect(() => {
    completeRef.current = onComplete
    startRef.current = onStart
  }, [onComplete, onStart])

  /* lock page scroll while the entrance is up */
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  /* untying -> opening -> fade -> main page */
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.4 : 1
    const go = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms * calm)
      return () => window.clearTimeout(id)
    }
    if (stage === 'untying') return go(UNTYING_MS, () => setStage('opening'))
    if (stage === 'opening') return go(OPENING_MS, () => setStage('fade'))
    if (stage === 'fade') return go(FADE_MS, () => completeRef.current?.())
  }, [stage])

  /* the card tilts toward the pointer (or the phone's tilt) */
  useEffect(() => {
    const el = root.current
    if (!el || isPhone()) return
    const set = (x: number, y: number) => {
      el.style.setProperty('--tx', x.toFixed(3))
      el.style.setProperty('--ty', y.toFixed(3))
    }
    const move = (e: PointerEvent) => set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5)
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      set(Math.max(-0.5, Math.min(0.5, e.gamma / 45)), Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60)))
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('deviceorientation', tilt)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('deviceorientation', tilt)
    }
  }, [])

  const begin = useCallback(() => {
    if (started.current) return
    started.current = true
    startRef.current?.()
    navigator.vibrate?.(18)
  }, [])

  const untie = useCallback(() => {
    if (stage !== 'card') return
    begin()
    setStage('untying')
  }, [begin, stage])

  /* tap the knot, or pull it away from the card */
  const down = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, moved: false }
  }
  const move = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d) return
    const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y)
    if (dist > 6) d.moved = true
    twine.current?.style.setProperty('--pull', Math.min(1, dist / 110).toFixed(3))
  }
  const up = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y)
    if (!d.moved || dist > 70) untie()
    else twine.current?.style.setProperty('--pull', '0')
  }

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation of Sachin and Sruthy"
      data-stage={stage}
      className="ce"
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap');
        .ce{--tx:0;--ty:0;position:fixed;inset:0;z-index:100;overflow:hidden;background:linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99);font-family:'Cormorant Garamond',serif;color:#3a2b10;transition:opacity ease-out}
        .ce[data-stage=fade]{opacity:0;pointer-events:none}
        .ce-photo{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;animation:ce-kb 26s ease-in-out infinite alternate}
        @keyframes ce-kb{from{transform:scale(1)}to{transform:scale(1.08) translate(-1.5%,-1%)}}
        .ce-tone{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(6,36,46,.55),rgba(6,36,46,.15) 45%,rgba(6,36,46,.6))}
        .ce-sun{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;background:radial-gradient(circle at 78% 10%,rgba(255,226,160,.55),transparent 42%);animation:ce-sun 9s ease-in-out infinite alternate}
        @keyframes ce-sun{to{opacity:.65}}
        .ce-vig{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 200px rgba(0,0,0,.5)}
        .ce-dust,.ce-shore{position:absolute;pointer-events:none}
        .ce-dust{inset:0;width:100%;height:100%}
        .ce-shore{left:0;right:0;bottom:0;width:100%;height:32svh}

        .ce-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6rem;padding:1rem 1rem 6svh;perspective:1500px}
        .ce-tilt{--w:min(84vw,25rem,52svh);position:relative;width:var(--w);height:calc(var(--w)*1.3);transform-style:preserve-3d;transform:rotateX(calc(var(--ty)*-10deg)) rotateY(calc(var(--tx)*14deg));transition:transform .25s linear;animation:ce-settle 1.6s cubic-bezier(.2,.8,.2,1) both}
        @keyframes ce-settle{from{opacity:0;filter:blur(10px);margin-top:3rem}}
        .ce-book{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 1.2s cubic-bezier(.5,0,.2,1);animation:ce-bob 6s ease-in-out infinite}
        @keyframes ce-bob{50%{translate:0 -6px}}
        .ce[data-stage=opening] .ce-book,.ce[data-stage=fade] .ce-book{transform:translateY(8%) scale(1.04)}
        .ce-shadow{position:absolute;left:6%;right:6%;bottom:-5%;height:9%;background:radial-gradient(ellipse at center,rgba(0,0,0,.55),transparent 70%);filter:blur(14px);transform:translateX(calc(var(--tx)*-34px))}

        .paper{position:relative;background:#FBF6E8;box-shadow:0 2px 0 rgba(255,255,255,.7) inset,0 40px 60px -30px rgba(0,0,0,.55),0 10px 20px -8px rgba(0,0,0,.3)}
        .paper::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.4;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' seed='3' result='n'/><feDiffuseLighting in='n' lighting-color='%23fff' surfaceScale='1.6'><feDistantLight azimuth='45' elevation='60'/></feDiffuseLighting></filter><rect width='100%' height='100%' filter='url(%23p)'/></svg>")}
        .paper>*{position:relative}
        .face{position:absolute;inset:0;border-radius:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
        .cover{position:absolute;inset:0;transform-origin:50% 0;transform-style:preserve-3d;transition:transform 1.6s cubic-bezier(.55,.05,.2,1),opacity .6s ease 1.1s}
        .ce[data-stage=opening] .cover,.ce[data-stage=fade] .cover{transform:rotateX(178deg);opacity:0}
        .back{transform:rotateX(180deg)}
        .inside{position:absolute;inset:0;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:12% 9%;gap:.7rem}
        .frame{position:absolute;inset:4.5%;border:1px solid rgba(176,140,70,.75);box-shadow:0 0 0 1px rgba(255,255,255,.65)}
        .frame::before{content:"";position:absolute;inset:5px;border:1px solid rgba(176,140,70,.45)}
        .glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;background:radial-gradient(circle at calc(50% + var(--tx)*70%) calc(38% + var(--ty)*70%),rgba(255,255,255,.7),transparent 52%)}
        .display{font-family:'Cinzel Decorative',serif}
        .foil{background:linear-gradient(100deg,#8a6420 20%,#f3dc9b 40%,#b8903b 55%,#8a6420 80%);background-size:250% 100%;background-position:calc(50% + var(--tx)*120%) 0;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 0 rgba(255,255,255,.7)) drop-shadow(0 -1px 0 rgba(80,50,10,.35))}
        .draw{fill:rgba(176,140,70,0);stroke:#9a7424;stroke-width:1.1;stroke-dasharray:600;stroke-dashoffset:600;animation:ce-draw 3.4s .5s ease forwards}
        @keyframes ce-draw{70%{fill:rgba(176,140,70,0)}to{stroke-dashoffset:0;fill:#b8903b}}
        .rk{opacity:0}
        .ce[data-stage=opening] .rk,.ce[data-stage=fade] .rk{animation:ce-focus 1.8s cubic-bezier(.2,.7,.2,1) both}
        @keyframes ce-focus{from{filter:blur(14px);opacity:0;transform:scale(1.05)}to{filter:blur(0);opacity:1}}

        .twine{position:absolute;inset:0;pointer-events:none;transform:translateZ(3px);--pull:0}
        .rope{position:absolute;left:-3px;right:-3px;top:70%;height:9px;border-radius:5px;pointer-events:none;background:repeating-linear-gradient(115deg,transparent 0 3px,rgba(70,48,20,.5) 3px 5px),#B99B67;box-shadow:0 4px 6px -1px rgba(0,0,0,.4)}
        .rope::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.4),transparent 45%,rgba(0,0,0,.35))}
        .bow{position:absolute;left:50%;top:70%;width:calc(var(--w)*.46);translate:-50% -48%;overflow:visible;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35));pointer-events:none;animation:ce-sway 5s ease-in-out infinite}
        @keyframes ce-sway{50%{rotate:1.6deg}}
        .loop{transform-origin:80px 46px;transform:scale(calc(1 - var(--pull)*.35));transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
        .tail{transform-origin:80px 46px;transform:translateY(calc(var(--pull)*14px));transition:transform .6s ease}
        .ce:not([data-stage=card]) .loop{transform:scale(.18) rotate(18deg)}
        .ce:not([data-stage=card]) .tail{transform:translateY(16px) rotate(8deg)}
        .ce:not([data-stage=card]) .twine{animation:ce-fall 1.15s cubic-bezier(.5,0,.9,.5) .4s both}
        @keyframes ce-fall{from{transform:translateZ(3px)}to{transform:translateZ(3px) translateY(75svh) rotate(-7deg);opacity:0}}
        .knot{position:absolute;left:50%;top:70%;width:3.4rem;height:3.4rem;translate:-50% -50%;border-radius:50%;pointer-events:auto;touch-action:none;cursor:grab;background:transparent;border:0}
        .knot::after{content:"";position:absolute;inset:30%;border-radius:50%;box-shadow:0 0 0 0 rgba(255,238,190,.8);animation:ce-ping 2.4s ease-out infinite}
        @keyframes ce-ping{70%,100%{box-shadow:0 0 0 22px rgba(255,238,190,0)}}
        .knot:focus-visible{outline:3px solid #9ADBD6;outline-offset:2px}
        .ce:not([data-stage=card]) .knot{pointer-events:none}

        .hint{margin:0;color:#fff;text-align:center;font-size:clamp(1rem,1vw + .8rem,1.2rem);letter-spacing:.04em;text-shadow:0 2px 14px rgba(0,0,0,.6);opacity:0;animation:ce-hint 1s 1.8s ease forwards}
        @keyframes ce-hint{to{opacity:.95}}
        .ce:not([data-stage=card]) .hint{animation:none;opacity:0;transition:opacity .4s}
        @media (pointer:coarse){
          .ce-photo,.ce-sun{animation:none}
          .ce-sun{mix-blend-mode:normal}
          .paper::before,.glare{display:none}
          .ce-shadow,.foil{filter:none}
          .ce-tilt{animation-name:ce-rise}
          .ce[data-stage=opening] .rk,.ce[data-stage=fade] .rk{animation-name:ce-show}
        }
        @keyframes ce-rise{from{opacity:0;margin-top:3rem}}
        @keyframes ce-show{from{opacity:0;transform:scale(1.05)}to{opacity:1}}
        @media (prefers-reduced-motion:reduce){.ce *{animation:none!important}.ce-tilt{opacity:1}.hint{opacity:.95}.rk{opacity:1}.draw{stroke-dashoffset:0;fill:#b8903b}}
      `}</style>

      <div className="ce-photo">
        <Image src="/image1.jpg" alt="" fill priority sizes="(max-width: 700px) 150vw, 115vw" style={{ objectFit: 'cover' }} />
      </div>
      <div className="ce-tone" />
      <div className="ce-sun" />
      <Dust />
      <Shore />
      <div className="ce-vig" />

      <div className="ce-stage">
        <div className="ce-tilt">
          <div className="ce-shadow" />
          <div className="ce-book">
            {/* inside of the card, revealed when the flap lifts */}
            <section className="inside paper">
              <p className="rk italic text-[1.05rem]" style={{ animationDelay: '300ms' }}>In God&apos;s eternal grace and love</p>
              <h2 className="rk display foil" style={{ animationDelay: '700ms', fontSize: 'clamp(1.8rem,7vw,2.8rem)', lineHeight: 1.15 }}>
                Sachin &amp; Sruthy
              </h2>
              <p className="rk" style={{ animationDelay: '1100ms', fontSize: '1.15rem' }}>joyfully invite you to their wedding</p>
              <p className="rk font-bold" style={{ animationDelay: '1500ms', fontSize: '1.2rem' }}>Monday, 18 January 2027</p>
              <p className="rk italic" style={{ animationDelay: '1700ms' }}>Changanacherry, Kerala</p>
            </section>

            {/* cover flap */}
            <div className="cover">
              <div className="face paper">
                <div className="frame" />
                <div className="flex h-full flex-col items-center text-center" style={{ padding: '13% 8% 0' }}>
                  <p className="italic" style={{ fontSize: 'clamp(1rem,3.6vw,1.2rem)' }}>You are warmly invited</p>
                  <svg viewBox="0 0 220 64" className="mt-3 w-[62%]" role="img" aria-label="S and S monogram">
                    <text x="110" y="50" textAnchor="middle" className="draw display" fontSize="46">S &amp; S</text>
                  </svg>
                  <p className="mt-1 tracking-[0.3em]" style={{ fontSize: 'clamp(.8rem,3vw,1rem)' }}>18 · 01 · 2027</p>
                </div>
                <div className="glare" />
              </div>
              <div className="face back paper" />
            </div>

            {/* twine and bow, tied across the card */}
            <div ref={twine} className="twine">
              <div className="rope" />
              <svg className="bow" viewBox="0 0 160 96" aria-hidden>
                <g className="loop">
                  <Rope d="M80 46 C 52 4, 6 12, 14 44 C 20 72, 60 64, 80 46" />
                  <Rope d="M80 46 C 108 4, 154 12, 146 44 C 140 72, 100 64, 80 46" />
                </g>
                <g className="tail">
                  <Rope d="M80 46 C 72 66, 58 80, 44 90" w={6} />
                  <Rope d="M80 46 C 90 68, 106 80, 120 90" w={6} />
                </g>
                <ellipse cx="80" cy="46" rx="9.5" ry="8.5" fill="#A98A58" stroke="#6F5530" strokeWidth="1.2" />
                <ellipse cx="77" cy="43" rx="4" ry="3" fill="#E9D6A8" opacity=".6" />
              </svg>
              <button
                type="button"
                className="knot"
                aria-label="Untie the twine to open the invitation"
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={() => {
                  drag.current = null
                  twine.current?.style.setProperty('--pull', '0')
                }}
                onClick={(e) => {
                  if (e.detail === 0) untie()
                }}
              />
            </div>
          </div>
        </div>

        <p className="hint">Tap the twine, or pull it away, to open</p>
      </div>
    </div>
  )
}
