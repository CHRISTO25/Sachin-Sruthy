"use client";

import React, {
  createContext, memo, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState,
} from "react";
import confetti from "canvas-confetti";
import { CinematicEntrance } from "@/components/entrance/cinematic-entrance";
import { Menu, X, Play, Pause, MapPin, CalendarPlus, Mail, Heart } from "lucide-react";

/*
  BACKGROUND PHOTOS: put these in /public (JPG, about 1920px wide, under 400 KB each)
    image1.jpg hero · image2.jpg blessings · image3.jpg countdown · image4.jpg ceremony
    image5.jpg families · image6.jpg venue · image7.jpg footer
  Every section has a gradient fallback, so the page still works if a file is missing.

  PERFORMANCE DESIGN (why this version is smooth)
  - One engine loop drives scroll progress, parallax, music energy and day-to-dusk grading.
    It writes straight to the DOM, so React never re-renders while you scroll.
  - Interactive state lives in small leaf components, so a blessing change or a tap never re-renders the page.
  - The tour uses its own eased scroller. CSS smooth-scroll is off, because it fights scripted scrolling.
  - Shaders render at reduced resolution and adapt to the device's frame rate. Offscreen effects pause.
  - Heavy effects (backdrop blur, rays, caustics, grain) switch off automatically on weak devices.
*/

const WEDDING = new Date("2027-01-18T11:00:00+05:30").getTime();
const VENUE = "St. Mary's Metropolitan Church, Changanacherry, Kerala";
const MAP_Q = encodeURIComponent("St. Mary's Metropolitan Church Changanacherry");
const GOLD = ["#E8C887", "#F7E7BE", "#FFFFFF", "#9ADBD6"];
const COORDS = "9.4417° N  76.5400° E";
const SECTIONS = [
  ["hero", "Welcome"],
  ["countdown", "Countdown"],
  ["details", "Ceremony"],
  ["families", "Families"],
  ["location", "Venue"],
];
const BLESSINGS = [
  ["Love is patient, love is kind.", "1 Corinthians 13:4"],
  ["Therefore what God has joined together, let no one separate.", "Mark 10:9"],
  ["Above all, love each other deeply.", "1 Peter 4:8"],
  ["May your two hearts become one home.", "A prayer for the couple"],
];
const FAMILIES = [
  { side: "The groom", name: "Sachin Antony", line: "Son of Mr. Antony E.S. and Mrs. Roasamma Antony (Jancy)", siblings: "Brother: Sajan Antony" },
  { side: "The bride", name: "Sruthy Abraham", line: "Daughter of Mr. Raju Antony and Mrs. Sophyamma Raju", siblings: "Brothers: Saiju Abraham and Sooraj Abraham" },
];

/* ---------- shared runtime state (module level, so nothing re-renders) ---------- */
const perf = { low: false };
const live = { energy: 0, beat: 0 };
const layers = new Set(); // parallax photo layers, moved by the engine
const beatEls = new Set(); // elements that glow with the music
const graph = { ctx: null, an: null }; // Web Audio analyser
const Fx = createContext(false); // true once the page's heavy effects may start
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initAudio(el) {
  try {
    if (graph.an || !el) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const src = ctx.createMediaElementSource(el);
    const an = ctx.createAnalyser();
    an.fftSize = 128;
    an.smoothingTimeConstant = 0.8;
    src.connect(an);
    an.connect(ctx.destination);
    graph.ctx = ctx;
    graph.an = an;
    ctx.resume?.();
  } catch {}
}

/* ---------- eased scroller and guided tour ---------- */
let tween = null;
let tourRun = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cancelTween = () => { tween?.cancel(); tween = null; };

function scrollToY(y, duration = 1500) {
  return new Promise((resolve) => {
    cancelTween();
    const from = window.scrollY;
    const dist = y - from;
    if (Math.abs(dist) < 2 || reducedMotion()) {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      return resolve(true);
    }
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);
    let id = 0;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / duration);
      window.scrollTo({ top: from + dist * ease(k), left: 0, behavior: "instant" });
      if (k < 1) id = requestAnimationFrame(step);
      else { tween = null; resolve(true); }
    };
    tween = { cancel: () => { cancelAnimationFrame(id); resolve(false); } };
    id = requestAnimationFrame(step);
  });
}
const sectionY = (id) => {
  const el = document.getElementById(id);
  return el ? el.getBoundingClientRect().top + window.scrollY : null;
};
function stopTour() {
  tourRun++;
  cancelTween();
  window.dispatchEvent(new Event("tour-stop"));
}
function goTo(id, duration = 1400) {
  const y = sectionY(id);
  if (y == null) return;
  stopTour();
  scrollToY(y, duration);
}
async function runTour() {
  const id = ++tourRun;
  window.dispatchEvent(new Event("tour-start"));
  for (const [sid] of SECTIONS) {
    if (id !== tourRun) return;
    const y = sectionY(sid);
    if (y == null) continue;
    const dist = Math.abs(y - window.scrollY);
    const ok = await scrollToY(y, Math.min(2800, 1200 + (dist / window.innerHeight) * 450));
    if (!ok || id !== tourRun) return;
    await sleep(2800);
  }
  if (id === tourRun) window.dispatchEvent(new Event("tour-stop"));
}

/* ---------- WebGL shaders (3-octave noise, cheap hash, no sine) ---------- */
const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform float e;uniform vec4 p;
float h(vec2 q){q=fract(q*vec2(.3183,.3678));q+=dot(q,q.yx+19.19);return fract(q.x*q.y*95.4337);}
float nz(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 u){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*nz(u);u*=2.03;a*=.5;}return s;}
`;

/* shoreline: water washes in and out, lace foam, wet sand, sun glitter that reacts to music and scroll speed */
const OCEAN = HEAD + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  float phase=sin(t*.16*6.2831)*.5+.5;
  float edge=.16+.36*phase+(nz(vec2(uv.x*asp*3.,t*.2))-.5)*.14+e*.03;
  float dist=uv.y-edge;
  float water=smoothstep(0.,.012,dist);
  vec2 q=vec2(uv.x*asp*4.,uv.y*6.);
  float n=fbm(q+vec2(t*.15,-t*.3));
  float n2=fbm(q*2.+vec2(-t*.2,t*.25));
  vec3 col=mix(vec3(.38,.82,.8),vec3(.02,.34,.43),smoothstep(0.,.7,dist))+(n-.5)*.2+(n2-n)*.3;
  col=mix(col,vec3(1.,.88,.7),(1.-smoothstep(0.,.3,dist))*.22);
  float spk=pow(smoothstep(.5,.85,n*n2*2.6),3.);
  float sx=exp(-pow((uv.x-.5)*asp*2.2,2.));
  col+=vec3(1.,.93,.72)*spk*sx*(1.5+e*2.5);
  float aw=water*mix(.55,.85,smoothstep(0.,.7,dist));
  float foam=smoothstep(0.,.04,dist)*(1.-smoothstep(.03,.1,dist))*smoothstep(.3,.6,fbm(q*3.5+t*.4)+.2);
  float wet=smoothstep(.0,-.02,dist)*(1.-smoothstep(-.02,-.16,dist))*.28;
  vec2 dv=(uv-p.xy)*vec2(asp,1.);float age=t-p.z;
  float rip=smoothstep(.012,0.,abs(length(dv)-age*.2))*max(0.,1.-age/2.5)*.7;
  vec3 rgb=col*aw+vec3(1.)*foam*.9+vec3(.1,.08,.05)*wet+vec3(1.)*rip;
  gl_FragColor=vec4(rgb,min(1.,aw+foam*.9+wet+rip));
}`;

/* underwater light: ridged-noise caustics */
const CAUSTICS = HEAD + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  vec2 q=vec2(uv.x*asp,uv.y)*3.;
  vec2 w=q+vec2(nz(q*1.3+t*.2),nz(q*1.3-t*.17))*1.2;
  float a=1.-abs(2.*fbm(w*1.1+vec2(t*.12,-t*.1))-1.);
  float b=1.-abs(2.*fbm(w*1.9-vec2(t*.15,t*.1)+7.)-1.);
  float c=(pow(a,7.)+pow(b,9.)*.8)*(.55+e*.9);
  gl_FragColor=vec4(vec3(.75,1.,.95)*c,c*.9);
}`;

/* renders at a fraction of CSS size (water is soft), adapts to frame rate, pauses offscreen */
function ShaderCanvas({ frag, className = "", style, interactive = false, scale = 0.7, fps = 60, heavy = false }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (heavy && perf.low) return setFailed(true);
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true, depth: false, stencil: false });
    if (!gl) return setFailed(true);
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return setFailed(true);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setFailed(true);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const U = (n) => gl.getUniformLocation(prog, n);
    const uR = U("r"), uT = U("t"), uE = U("e"), uP = U("p");

    const still = reducedMotion();
    const base = perf.low ? Math.min(scale, 0.45) : scale;
    const minDt = 1000 / fps;
    const t0 = performance.now();
    let sc = base, raf = 0, visible = true, dead = false, last = 0, acc = 0, n = 0, ripple = [0, 0, -100];

    const resize = () => {
      const w = Math.max(2, Math.round(canvas.clientWidth * sc));
      const h = Math.max(2, Math.round(canvas.clientHeight * sc));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    const draw = (now) => {
      raf = 0;
      if (dead || !visible) return;
      if (now - last < minDt - 1) { raf = requestAnimationFrame(draw); return; }
      const dt = now - last;
      last = now;
      if (heavy && perf.low) { canvas.style.display = "none"; return; }
      if (dt < 200) {
        acc += dt;
        if (++n >= 40) {
          const avg = acc / n;
          acc = 0; n = 0;
          if (avg > Math.max(24, minDt * 1.5) && sc > 0.3) { sc = Math.max(0.3, sc * 0.8); resize(); }
          else if (avg < 14 && sc < base) { sc = Math.min(base, sc * 1.12); resize(); }
        }
      }
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - t0) / 1000);
      gl.uniform1f(uE, live.energy);
      gl.uniform4f(uP, ripple[0], ripple[1], ripple[2], 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) raf = requestAnimationFrame(draw);
    };
    const touch = (ev) => {
      const b = canvas.getBoundingClientRect();
      ripple = [(ev.clientX - b.left) / b.width, 1 - (ev.clientY - b.top) / b.height, (performance.now() - t0) / 1000];
      if (ev.type === "pointerdown") navigator.vibrate?.(8);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible) { last = performance.now(); raf = requestAnimationFrame(draw); }
    }, { rootMargin: "120px" });
    const ro = new ResizeObserver(resize);
    const lost = (ev) => { ev.preventDefault(); dead = true; setFailed(true); };

    resize();
    ro.observe(canvas);
    io.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    if (interactive) {
      canvas.addEventListener("pointerdown", touch);
      canvas.addEventListener("pointermove", touch);
    }
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("pointerdown", touch);
      canvas.removeEventListener("pointermove", touch);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [frag, interactive, scale, fps, heavy]);

  return <canvas ref={ref} aria-hidden style={style} className={`${className} ${failed ? "hidden" : ""}`} />;
}

/* ---------- sunlit dust (or twinkling stars): one cached sprite, drawn at 30 fps ---------- */
let sprite = null;
const getSprite = () => {
  if (sprite) return sprite;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,244,214,1)");
  g.addColorStop(0.4, "rgba(255,244,214,.35)");
  g.addColorStop(1, "rgba(255,244,214,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return (sprite = c);
};

function Motes({ variant = "dust", count = 46 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const sp = getSprite();
    const still = reducedMotion();
    const n = perf.low ? Math.round(count * 0.5) : count;
    const P = Array.from({ length: n }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), r: 1 + Math.random() * 3, ph: Math.random() * 6.28, s: 0.6 + Math.random() * 1.6,
    }));
    let raf = 0, visible = true, last = performance.now(), W = 0, H = 0;
    const resize = () => { W = c.width = c.clientWidth; H = c.height = c.clientHeight; };
    const draw = (now) => {
      raf = 0;
      if (!visible) return;
      if (now - last < 32 && !still) { raf = requestAnimationFrame(draw); return; }
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const p of P) {
        let a, rad;
        if (variant === "stars") {
          a = 0.25 + 0.75 * Math.abs(Math.sin(t * p.s * 0.8 + p.ph));
          rad = (0.5 + p.z * 1.1) * (W / 900 + 0.6) * 2;
        } else {
          p.x += dt * (0.012 + 0.02 * p.z) * (1 + 0.6 * Math.sin(t * 0.3 + p.ph));
          p.y += dt * (-0.004 + Math.sin(t * 0.5 + p.ph) * 0.006);
          if (p.x > 1.05) p.x = -0.05;
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
          a = (0.12 + 0.38 * p.z) * (0.6 + 0.4 * Math.sin(t * 1.2 + p.ph));
          rad = p.r * (0.6 + p.z) * (W / 900 + 0.6) * 2;
        }
        ctx.globalAlpha = Math.min(1, a * 1.4);
        ctx.drawImage(sp, p.x * W - rad, p.y * H - rad, rad * 2, rad * 2);
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    const ro = new ResizeObserver(resize);
    resize();
    ro.observe(c);
    io.observe(c);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [variant, count]);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -5 }} />;
}

/* ---------- soft light rays (no filters, transform-only motion) ---------- */
function Rays() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    beatEls.add(el);
    return () => beatEls.delete(el);
  }, []);
  return <div ref={ref} aria-hidden className="rays fx" style={{ zIndex: -5 }} />;
}

/* ---------- photo background: registers with the engine, which moves it ---------- */
function Bg({ src, tone, fallback, zoom = false, eager = false }) {
  const wrap = useRef(null);
  const layer = useRef(null);
  useEffect(() => {
    const L = { el: layer.current, host: wrap.current.parentElement, zoom, top: 0, h: 0 };
    layers.add(L);
    return () => layers.delete(L);
  }, [zoom]);
  return (
    <div ref={wrap} aria-hidden className="absolute inset-0 -z-10" style={{ background: fallback }}>
      <div ref={layer} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.14)" }}>
        <img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          className={`w-full h-full object-cover ${zoom ? "kenburns" : ""}`}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>
      <div className="absolute inset-0" style={{ background: tone }} />
    </div>
  );
}

function Section({ id, img, tone, fallback, zoom, eager, motes, rays, caustics, className = "", children }) {
  const fx = useContext(Fx);
  const ref = useRef(null);
  /* pause every animation in a section while it is offscreen */
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([en]) => el.toggleAttribute("data-off", !en.isIntersecting), { rootMargin: "150px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} className={`sec relative isolate overflow-hidden ${className}`}>
      <Bg src={img} tone={tone} fallback={fallback} zoom={zoom} eager={eager} />
      {fx && caustics && (
        <ShaderCanvas frag={CAUSTICS} heavy scale={0.4} fps={30} className="fx absolute inset-0 w-full h-full pointer-events-none opacity-70" style={{ zIndex: -6 }} />
      )}
      {fx && rays && <Rays />}
      {fx && motes && <Motes variant={motes} count={motes === "stars" ? 90 : 46} />}
      {children}
    </section>
  );
}

/* ---------- seal: monogram writes itself, venue coordinates type out ---------- */
function Coordinates({ className = "" }) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (reducedMotion()) return setText(COORDS);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setText(COORDS.slice(0, i));
      if (i >= COORDS.length) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={`glass glass-b rounded-3xl px-7 pt-3 pb-4 flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 220 64" className="w-44 sm:w-52" role="img" aria-label="S and S monogram">
        <text x="110" y="50" textAnchor="middle" className="draw display" fontSize="46">S &amp; S</text>
      </svg>
      <p className="flex items-center gap-2 text-sm sm:text-base tracking-wide tabular-nums min-h-[1.5rem] text-[#F7E7BE]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#9ADBD6] opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9ADBD6]" />
        </span>
        {text}
      </p>
    </div>
  );
}

/* ---------- reveal on scroll (opacity and transform only) ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* ---------- glass card that tilts toward the pointer (mouse only, frame-throttled) ---------- */
function Tilt({ children, className = "" }) {
  const ref = useRef(null);
  const raf = useRef(0);
  const pt = useRef(null);
  const apply = () => {
    raf.current = 0;
    const el = ref.current, p = pt.current;
    if (!el || !p) return;
    const b = el.getBoundingClientRect();
    const x = (p.x - b.left) / b.width - 0.5;
    const y = (p.y - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  return (
    <div
      ref={ref}
      onPointerEnter={(e) => { if (e.pointerType !== "touch") e.currentTarget.style.willChange = "transform"; }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        pt.current = { x: e.clientX, y: e.clientY };
        if (!raf.current) raf.current = requestAnimationFrame(apply);
      }}
      onPointerLeave={(e) => {
        cancelAnimationFrame(raf.current);
        raf.current = 0;
        e.currentTarget.style.transform = "";
        e.currentTarget.style.willChange = "";
      }}
      className={`glass glass-b glare ${className}`}
    >
      {children}
    </div>
  );
}

const Countdown = memo(function Countdown() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = now === null ? 0 : Math.max(0, WEDDING - now);
  const units = [
    ["Days", Math.floor(left / 86400000), 365],
    ["Hours", Math.floor(left / 3600000) % 24, 24],
    ["Minutes", Math.floor(left / 60000) % 60, 60],
    ["Seconds", Math.floor(left / 1000) % 60, 60],
  ];
  if (now !== null && left === 0) return <p className="display text-3xl">Today, two hearts become one.</p>;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
      {units.map(([label, value, max]) => (
        <div key={label} className="glass relative aspect-square overflow-hidden rounded-full">
          <div
            className="absolute inset-0 will-change-transform"
            style={{ transform: `translate3d(0,${100 - Math.min(100, (value / max) * 100)}%,0)`, transition: "transform .8s cubic-bezier(.3,.7,.2,1)" }}
          >
            <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="wave-run absolute -top-3 h-4 w-[200%]">
              <path d="M0 20Q150 0 300 20T600 20T900 20T1200 20V40H0Z" fill="rgba(154,219,214,.45)" />
            </svg>
            <div className="h-full bg-[rgba(154,219,214,.32)]" />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="display text-3xl sm:text-4xl tabular-nums shadow-t">{now === null ? "··" : value}</span>
            <span className="text-sm text-[#DDF4F2]">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
});

/* ---------- small leaf components: their state never re-renders the page ---------- */
function Blessings() {
  const [quote, setQuote] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setQuote((q) => (q + 1) % BLESSINGS.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <blockquote key={quote} className="rise max-w-2xl mx-auto">
      <p className="italic text-2xl sm:text-3xl shadow-t">“{BLESSINGS[quote][0]}”</p>
      <footer className="mt-3 text-[#F7E7BE]">{BLESSINGS[quote][1]}</footer>
    </blockquote>
  );
}

const burst = (y = 0.6) => confetti({ particleCount: 130, spread: 110, origin: { y }, colors: GOLD, disableForReducedMotion: true });

function WishHeart() {
  const [wish, setWish] = useState(false);
  return (
    <>
      <button
        onClick={() => { setWish(true); burst(0.7); setTimeout(() => setWish(false), 3500); }}
        className="glass heartbeat mt-10 w-16 h-16 rounded-full inline-grid place-items-center"
        aria-label="Make a wish for the couple"
      >
        <Heart className="w-7 h-7" fill="currentColor" />
      </button>
      <p className="italic min-h-[2rem] mt-3 shadow-t" aria-live="polite">
        {wish ? "Sachin will hold Sruthy’s hand when the day arrives." : "Tap the heart"}
      </p>
    </>
  );
}

function Note() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const pop = () => {
    setOpen(true);
    confetti({ particleCount: 60, spread: 70, origin: { x: 0.1, y: 0.95 }, gravity: -0.35, ticks: 260, scalar: 1.1, shapes: ["circle"], colors: ["#FFFFFF", "#DDF4F2", "#9ADBD6"], disableForReducedMotion: true });
  };
  return (
    <>
      <button onClick={pop} aria-label="Read a note from Sachin and Sruthy" className="glass float fixed left-3 bottom-5 z-40 w-14 h-14 rounded-full grid place-items-center">
        <Mail className="w-6 h-6" />
      </button>
      {open && (
        <div role="dialog" aria-label="A note from Sachin and Sruthy" onClick={() => setOpen(false)} className="fixed inset-0 z-[90] grid place-items-center p-5 bg-[#06242E]/75">
          <div onClick={(e) => e.stopPropagation()} className="unroll glass glass-b arch max-w-sm w-full px-8 pt-16 pb-10 text-center">
            <p className="display foil text-2xl mb-4">Washed ashore</p>
            <p className="text-xl italic">Our story began by the sea, and we would love for you to be there when it becomes forever.</p>
            <p className="mt-4 font-bold">Sachin &amp; Sruthy</p>
            <button onClick={() => setOpen(false)} className="btn mt-6">Close</button>
          </div>
        </div>
      )}
    </>
  );
}

function MusicButton({ audioRef }) {
  const [playing, setPlaying] = useState(false);
  const btn = useRef(null);
  useEffect(() => {
    const a = audioRef.current;
    const el = btn.current;
    if (!a) return;
    const on = () => setPlaying(true), off = () => setPlaying(false);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    setPlaying(!a.paused);
    beatEls.add(el);
    return () => { a.removeEventListener("play", on); a.removeEventListener("pause", off); beatEls.delete(el); };
  }, [audioRef]);
  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    initAudio(a);
    graph.ctx?.resume?.();
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  };
  return (
    <button ref={btn} onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} className="btn music fixed bottom-5 right-5 z-40 !p-4">
      {playing ? <Pause /> : <Play />}
    </button>
  );
}

function Nav({ ready }) {
  const [menu, setMenu] = useState(false);
  const [touring, setTouring] = useState(false);
  useEffect(() => {
    const a = () => setTouring(true), b = () => setTouring(false);
    window.addEventListener("tour-start", a);
    window.addEventListener("tour-stop", b);
    return () => { window.removeEventListener("tour-start", a); window.removeEventListener("tour-stop", b); tourRun++; };
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(runTour, 2600);
    return () => clearTimeout(id);
  }, [ready]);
  /* any real gesture ends the tour so the guest is never fought for control */
  useEffect(() => {
    if (!touring) return;
    const events = ["wheel", "touchmove", "keydown"];
    events.forEach((t) => window.addEventListener(t, stopTour, { passive: true }));
    return () => events.forEach((t) => window.removeEventListener(t, stopTour));
  }, [touring]);
  return (
    <nav className="fixed top-4 right-4 lg:right-1/2 lg:translate-x-1/2 z-40">
      <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="lg:hidden glass glass-b rounded-full p-3">
        {menu ? <X /> : <Menu />}
      </button>
      <div className={`${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-4 lg:gap-7 glass glass-b rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap`}>
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); setMenu(false); goTo(id); }} className="font-bold hover:text-[#F7E7BE]">{label}</a>
        ))}
        <button onClick={() => { setMenu(false); touring ? stopTour() : runTour(); }} className="italic text-[#9ADBD6] font-bold">
          {touring ? "Stop tour" : "Take the tour"}
        </button>
      </div>
    </nav>
  );
}

/* ---------- side rail: shows where you are, jumps on tap ---------- */
function SideRail() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
      {SECTIONS.map(([id, label]) => (
        <button key={id} onClick={() => goTo(id)} aria-label={`Go to ${label}`} aria-current={active === id} className="group relative h-3 w-3">
          <span className={`block h-full w-full rounded-full border border-white/80 transition-all duration-500 ${active === id ? "bg-[#F7E7BE] scale-125" : "bg-white/10"}`} />
          <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-sm shadow-t opacity-0 transition-opacity group-hover:opacity-100">{label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- static CSS, injected once ---------- */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap');
html{scroll-behavior:auto!important}
.shore{font-family:'Cormorant Garamond',serif;font-size:clamp(1.05rem,1vw + .85rem,1.25rem);background:#06242E;-webkit-tap-highlight-color:transparent}
.display{font-family:'Cinzel Decorative',serif}
.shadow-t{text-shadow:0 2px 18px rgba(0,0,0,.5)}
.sec{contain:layout paint}
.sec[data-off] *{animation-play-state:paused!important}
.foil{background:linear-gradient(100deg,#C9A25A 20%,#FFF1C9 40%,#E0BC6E 55%,#C9A25A 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}
.foil-live{animation:foil 10s linear infinite}
@keyframes foil{to{background-position:-250% 0}}
.glass{position:relative;background:linear-gradient(145deg,rgba(255,255,255,.18),rgba(255,255,255,.06)),rgba(6,36,46,.3);border:1px solid rgba(255,255,255,.3);box-shadow:0 30px 60px -30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4);transition:transform .2s;color:#fff}
.glass-b{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.glare::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.22),transparent 45%)}
.arch{border-radius:999px 999px 24px 24px}
.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.6rem;border-radius:99px;background:linear-gradient(110deg,#A9803A,#E8C887,#A9803A);color:#2a1d05;font-weight:700;box-shadow:0 10px 25px -10px rgba(0,0,0,.6);transition:transform .2s}
.btn:hover{transform:translateY(-3px)}
.music{box-shadow:0 10px 25px -10px rgba(0,0,0,.6),0 0 calc(var(--beat,0)*46px) calc(var(--beat,0)*10px) rgba(255,226,150,.7)}
button:focus-visible,a:focus-visible{outline:3px solid #9ADBD6;outline-offset:3px}
.kenburns{animation:kb 28s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1) translate3d(0,0,0)}to{transform:scale(1.08) translate3d(-1.5%,-1%,0)}}
.rays{position:absolute;inset:-20% -10% 30% -10%;pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 4%,rgba(255,236,190,.1) 6%,rgba(255,236,190,.2) 9%,rgba(255,236,190,.1) 12%,transparent 14% 20%);-webkit-mask-image:linear-gradient(to bottom,#000,transparent 75%);mask-image:linear-gradient(to bottom,#000,transparent 75%);opacity:calc(.5 + var(--beat,0)*.9);will-change:transform;animation:rays 18s ease-in-out infinite alternate}
@keyframes rays{from{transform:translate3d(-3%,0,0) skewX(-2deg)}to{transform:translate3d(3%,0,0) skewX(2deg)}}
.grain{position:fixed;inset:0;z-index:35;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.vignette{position:fixed;inset:0;z-index:34;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.4))}
.grade{position:fixed;inset:0;z-index:33;pointer-events:none;will-change:opacity}
.grade-w{background:rgba(255,176,90,.1);opacity:1}
.grade-d{background:rgba(18,28,90,.26);opacity:0}
.bar{transform-origin:left;transform:scaleX(0);will-change:transform}
.shore[data-tier=low] .glass-b{-webkit-backdrop-filter:none;backdrop-filter:none}
.shore[data-tier=low] .fx{display:none!important}
.shore[data-tier=low] .foil-live{animation:none}
.focus-in{animation:focus 2.2s cubic-bezier(.2,.7,.2,1) both}
@keyframes focus{from{filter:blur(16px);opacity:0;transform:translate3d(0,10px,0) scale(1.04)}}
.draw{fill:rgba(247,231,190,0);stroke:#F7E7BE;stroke-width:1.4;stroke-dasharray:600;stroke-dashoffset:600;animation:draw 3.2s .4s ease forwards}
@keyframes draw{70%{fill:rgba(247,231,190,0)}to{stroke-dashoffset:0;fill:#F7E7BE}}
.wave-run{animation:wave 8s linear infinite}
@keyframes wave{to{transform:translate3d(-50%,0,0)}}
.reveal{opacity:0;transform:translate3d(0,26px,0);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}
.rise{animation:rise .9s ease both}
@keyframes rise{from{opacity:0;transform:translate3d(0,12px,0)}}
.unroll{animation:unroll .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes unroll{from{opacity:0;transform:scale(.7) rotate(-6deg)}}
.float{animation:float 6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-8px,0)}}
.heartbeat{animation:beat 1.4s ease-in-out infinite}
@keyframes beat{15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}.draw{stroke-dashoffset:0;fill:#F7E7BE}.focus-in{opacity:1}.grain{display:none}}
`;
const Styles = memo(function Styles() {
  return <style>{STYLES}</style>;
});

/* ---------- the page ---------- */
export default function WeddingCard() {
  const [gate, setGate] = useState("closed");
  const [ready, setReady] = useState(false); // heavy effects start shortly after the first tap
  const audio = useRef(null);
  const root = useRef(null);
  const bar = useRef(null);
  const warm = useRef(null);
  const dusk = useRef(null);
  const fx = ready || gate === "open";

  /* quality tier, decided once before children start their effects */
  useIso(() => {
    const n = navigator;
    perf.low = reducedMotion() || (n.hardwareConcurrency || 8) <= 4 || (n.deviceMemory || 8) <= 3;
    root.current.dataset.tier = perf.low ? "low" : "high";
  }, []);

  const askMotion = () => {
    const D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === "function") D.requestPermission().catch(() => {});
  };
  const startShow = () => {
    burst();
    askMotion();
    initAudio(audio.current);
    audio.current?.play().catch(() => {});
    setTimeout(() => setReady(true), 900); // compile shaders while the card opens, not on the tap
  };

  /* decode the remaining photos in idle time so scrolling never waits on an image */
  useEffect(() => {
    if (!fx) return;
    let stop = false, i = 2;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
    const next = () => {
      if (stop || i > 7) return;
      const img = new Image();
      img.decoding = "async";
      img.src = `/image${i++}.jpg`;
      (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).finally(() => idle(next));
    };
    idle(next);
    return () => { stop = true; };
  }, [fx]);

  /* the engine: one frame loop for scroll, parallax, light grading and music energy */
  useEffect(() => {
    const el = root.current;
    const a = audio.current;
    const still = reducedMotion();
    const bins = new Uint8Array(64);
    let raf = 0, last = 0, ema = 16, samples = 0, ax = 0, ay = 0, sx = 0, sy = 0;
    let prevY = window.scrollY, lastY = -1, vel = 0, dirty = true, vh = window.innerHeight, shown = 0, shownAt = 0;
    const clamp = (v) => Math.max(-0.5, Math.min(0.5, v));

    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const measure = () => {
      vh = window.innerHeight;
      const y = window.scrollY;
      layers.forEach((L) => {
        const r = L.host.getBoundingClientRect();
        L.top = r.top + y;
        L.h = r.height;
      });
      dirty = true;
      schedule();
    };
    function frame(now) {
      raf = 0;
      const dt = now - last;
      last = now;
      /* if scrolling itself is slow on this device, drop to the light tier on the fly */
      if (dt < 120 && !perf.low) {
        ema += (dt - ema) * 0.1;
        if (++samples > 90 && ema > 36) { perf.low = true; el.dataset.tier = "low"; }
      }
      sx += (ax - sx) * 0.08;
      sy += (ay - sy) * 0.08;
      const moving = Math.abs(ax - sx) > 0.0008 || Math.abs(ay - sy) > 0.0008;
      const y = window.scrollY;
      vel += (Math.min(1, Math.abs(y - prevY) / 36) - vel) * 0.12;
      prevY = y;

      if (y !== lastY || moving || dirty) {
        lastY = y;
        dirty = false;
        const max = document.documentElement.scrollHeight - vh;
        const p = max > 0 ? Math.min(1, y / max) : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
        if (warm.current) warm.current.style.opacity = (1 - p).toFixed(3); // golden hour fades...
        if (dusk.current) dusk.current.style.opacity = (p * p).toFixed(3); // ...into dusk by the footer
        if (!still) {
          layers.forEach((L) => {
            if (!(L.top < y + vh * 1.5 && L.top + L.h > y - vh * 0.5)) return;
            const k = (L.top + L.h / 2 - y - vh / 2) / vh;
            const tx = -sx * (L.zoom ? 22 : 10);
            const ty = k * -48 - sy * (L.zoom ? 12 : 6);
            L.el.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(1.14)`;
          });
        }
      }

      const playing = a && !a.paused && graph.an;
      let en = 0;
      if (playing) {
        graph.an.getByteFrequencyData(bins);
        let s = 0;
        for (let i = 0; i < 8; i++) s += bins[i];
        en = s / 8 / 255;
      }
      live.beat += (en - live.beat) * 0.18;
      live.energy += (Math.max(en, vel * 0.5) - live.energy) * 0.18; // sun glitter also answers scroll speed
      if (Math.abs(live.beat - shown) > 0.02 && now - shownAt > 50) {
        shown = live.beat;
        shownAt = now;
        const v = shown.toFixed(2);
        beatEls.forEach((n) => n.style.setProperty("--beat", v));
      }
      if (moving || vel > 0.01 || playing || live.energy > 0.01) schedule();
    }

    const onMove = (e) => {
      if (still || e.pointerType === "touch") return;
      ax = e.clientX / window.innerWidth - 0.5;
      ay = e.clientY / window.innerHeight - 0.5;
      schedule();
    };
    const onTilt = (e) => {
      if (still || e.gamma == null || e.beta == null) return;
      const nx = clamp(e.gamma / 45), ny = clamp((e.beta - 45) / 60);
      if (Math.abs(nx - ax) > 0.004 || Math.abs(ny - ay) > 0.004) { ax = nx; ay = ny; schedule(); }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    a?.addEventListener("play", schedule);
    document.fonts?.ready.then(measure);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      a?.removeEventListener("play", schedule);
    };
  }, []);

  const saveDate = () => {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sachin and Sruthy//Wedding//EN", "BEGIN:VEVENT",
      "UID:sachin-sruthy-20270118", "DTSTAMP:20261214T000000Z", "DTSTART:20270118T053000Z",
      "DTEND:20270118T083000Z", "SUMMARY:Wedding of Sachin and Sruthy",
      `LOCATION:${VENUE.replace(/,/g, "\\,")}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "sachin-sruthy-wedding.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  /* hero text pulls into focus like a camera rack-focus once the entrance ends */
  const focus = (delay) => (gate === "open" ? { className: "focus-in", style: { animationDelay: `${delay}ms` } } : { className: "opacity-0", style: {} });
  const f1 = focus(200), f2 = focus(500), f3 = focus(900), f4 = focus(1300);

  return (
    <Fx.Provider value={fx}>
      <div ref={root} className="shore min-h-screen overflow-x-hidden text-white">
        <Styles />
        <audio ref={audio} src="/music.mp3" loop preload="auto" onPlay={() => graph.ctx?.resume?.()} />

        {gate !== "open" && <CinematicEntrance onStart={startShow} onComplete={() => setGate("open")} />}
        <Note />

        {/* photographic finish: static grain and vignette, plus a golden-hour to dusk grade that follows scroll */}
        <div aria-hidden className="grain fx" />
        <div aria-hidden className="vignette" />
        <div ref={warm} aria-hidden className="grade grade-w" />
        <div ref={dusk} aria-hidden className="grade grade-d" />

        <div className="fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none">
          <div ref={bar} className="bar h-full w-full bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]" />
        </div>

        <Nav ready={gate === "open"} />
        <SideRail />
        <MusicButton audioRef={audio} />

        {/* 1 · hero */}
        <Section
          id="hero"
          img="/image1.jpg"
          zoom
          eager
          motes="dust"
          rays
          fallback="linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99)"
          tone="linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.2) 45%,rgba(6,36,46,.55))"
          className="min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-28 pb-[32svh]"
        >
          <div className="relative z-10 flex flex-col items-center w-full max-w-3xl">
            <Coordinates className="mb-8" />
            <p {...f1} className={`${f1.className} italic text-lg sm:text-xl shadow-t`}>In God&apos;s eternal grace and love</p>
            <h1 {...f2} className={`${f2.className} display foil foil-live text-[clamp(2.4rem,9vw,5.5rem)] leading-tight my-4`}>
              Sachin &amp; Sruthy
            </h1>
            <p {...f3} className={`${f3.className} text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t`}>
              Together with our families, we joyfully invite you to witness our marriage and share in our happiness.
            </p>
            <p {...f4} className={`${f4.className} mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t`}>
              Monday, 18 January 2027 · 11:00 AM
              <span className="block text-base sm:text-lg text-white/90 italic">{VENUE}</span>
            </p>
          </div>
          {fx && <ShaderCanvas frag={OCEAN} interactive scale={0.7} className="absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]" />}
        </Section>

        {/* 2 · blessings */}
        <Section
          img="/image2.jpg"
          fallback="linear-gradient(to bottom,#1C8C99,#0A3A4A)"
          tone="linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))"
          className="text-center px-6 py-16 min-h-[16rem] grid place-items-center"
        >
          <Blessings />
        </Section>

        {/* 3 · countdown, lit by underwater caustics */}
        <Section
          id="countdown"
          img="/image3.jpg"
          caustics
          fallback="linear-gradient(to bottom,#1C8C99,#0A3A4A)"
          tone="linear-gradient(to bottom,rgba(6,36,46,.5),rgba(6,36,46,.7))"
          className="text-center px-5 py-24"
        >
          <Reveal><h2 className="display text-2xl sm:text-3xl mb-10 shadow-t">Until we say “I do”</h2></Reveal>
          <Reveal delay={120}><Countdown /></Reveal>
          <WishHeart />
        </Section>

        {/* 4 · ceremony */}
        <Section
          id="details"
          img="/image4.jpg"
          motes="dust"
          fallback="linear-gradient(to bottom,#0A3A4A,#C98F5B)"
          tone="linear-gradient(to bottom,rgba(6,36,46,.65),rgba(40,22,8,.4) 50%,rgba(6,36,46,.7))"
          className="px-5 py-24 text-center"
        >
          <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-12">The celebration</h2></Reveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
            {["The marriage ceremony", "The wedding reception"].map((title, i) => (
              <Reveal key={title} delay={i * 140}>
                <Tilt className="arch px-8 pt-20 pb-10">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h3>
                  <p>Monday, 18 January 2027 at 11:00 AM</p>
                  <p className="mt-3 italic">{VENUE}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <button onClick={saveDate} className="btn mt-12">
            <CalendarPlus className="w-5 h-5" /> Add to calendar
          </button>
        </Section>

        {/* 5 · families */}
        <Section
          id="families"
          img="/image5.jpg"
          motes="dust"
          fallback="linear-gradient(to bottom,#C98F5B,#EAD9B0)"
          tone="linear-gradient(to bottom,rgba(40,22,8,.6),rgba(40,22,8,.45),rgba(40,22,8,.65))"
          className="px-5 py-24 text-center"
        >
          <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-12">Our families</h2></Reveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
            {FAMILIES.map((f, i) => (
              <Reveal key={f.name} delay={i * 140}>
                <Tilt className="rounded-[2.5rem] p-8 sm:p-10">
                  <p className="italic text-[#9ADBD6]">{f.side}</p>
                  <h3 className="text-2xl sm:text-3xl font-bold my-2">{f.name}</h3>
                  <p>{f.line}</p>
                  <p className="mt-3 italic">{f.siblings}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 6 · venue */}
        <Section
          id="location"
          img="/image6.jpg"
          fallback="linear-gradient(to bottom,#EAD9B0,#1C8C99)"
          tone="linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.5),rgba(6,36,46,.7))"
          className="px-5 py-24 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-10">Find your way</h2></Reveal>
            <Reveal delay={120}>
              <div className="glass rounded-[2.5rem] p-3 sm:p-4">
                <iframe title="Wedding venue map" className="w-full h-72 sm:h-80 rounded-[2rem] border-0" loading="lazy" src={`https://maps.google.com/maps?q=${MAP_Q}&z=15&output=embed`} />
              </div>
            </Reveal>
            <a href={`https://maps.google.com/?q=${MAP_Q}`} target="_blank" rel="noopener noreferrer" className="btn mt-8">
              <MapPin className="w-5 h-5" /> Open in Google Maps
            </a>
          </div>
        </Section>

        {/* 7 · footer under a night sky */}
        <Section
          img="/image7.jpg"
          motes="stars"
          fallback="linear-gradient(to bottom,#0A3A4A,#06242E)"
          tone="linear-gradient(rgba(6,36,46,.7),rgba(6,36,46,.85))"
          className="text-center py-16 px-5"
        >
          <p className="display foil text-2xl">Sachin &amp; Sruthy</p>
          <p className="italic shadow-t mt-1">With love, we await you.</p>
          <p className="text-sm text-[#9ADBD6] mt-3 tabular-nums">{COORDS}</p>
        </Section>
      </div>
    </Fx.Provider>
  );
}