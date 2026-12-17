"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CinematicEntrance } from "@/components/entrance/cinematic-entrance";
import { Menu, X, Play, Pause, MapPin, CalendarPlus, Mail, Heart } from "lucide-react";
import Image from "next/image";

/*
  BACKGROUND PHOTOS: put these in /public (JPG, about 1920px wide, under 400 KB each)
    image1.jpg  hero          golden-hour beach, calm sea, wide shot
    image2.jpg  blessings     soft sunrise over water, lots of empty sky
    image3.jpg  countdown     turquoise shallow water / aerial shoreline
    image4.jpg  ceremony      palm-fringed beach or sunset horizon
    image5.jpg  families      warm sand, dunes or sea-grass, soft light
    image6.jpg  venue         coastline with boats or lagoon
    image7.jpg  footer        dusk or night beach
  Every section has a gradient fallback, so the page still works if a file is missing.

  PERFORMANCE NOTES (what changed)
    - ONE shared animation loop (engine) instead of 6+ separate requestAnimationFrame loops.
    - Shaders render at reduced resolution + capped FPS, and only while on screen.
    - Quality tiers (2 high / 1 medium / 0 low) are picked from the device, and the page
      steps DOWN automatically if it detects slow frames. Set via data-q on the root.
    - Pointer / tilt / scroll no longer re-render React or invalidate CSS on the whole page.
    - Scroll progress + parallax are written straight to the DOM (no setState per scroll).
    - New decorations are pure CSS transform/opacity animations (GPU) and pause off screen.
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

/* ======================================================================
   ENGINE: shared live values, quality tiers and ONE animation loop
   ====================================================================== */

/* hold = intro is playing (draw slowly), modal = a dialog covers the page */
const live = { energy: 0, hold: true, modal: false };
const slow = () => live.hold || live.modal;

/* parallax layers register here; the engine moves them (no React, no CSS-variable cascade) */
const hub = { items: new Set(), dirty: true };

/* quality tier: 2 = high, 1 = medium, 0 = low. Picked from the device, lowered automatically if frames are slow */
const Q = {
  tier: 2,
  ready: false,
  subs: new Set(),
  init() {
    if (this.ready || typeof window === "undefined") return this;
    this.ready = true;
    const n = navigator;
    const cores = n.hardwareConcurrency || 4;
    const mem = n.deviceMemory || 4;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let t = 2;
    if (cores <= 4 || mem <= 4 || (coarse && window.innerWidth < 700)) t = 1;
    if (cores <= 2 || mem <= 2 || n.connection?.saveData) t = 0;
    this.tier = t;
    return this;
  },
  on(fn) {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  },
  drop() {
    if (this.tier > 0) {
      this.tier -= 1;
      this.subs.forEach((f) => f());
    }
  },
  pick(arr) {
    return arr[this.tier];
  },
};

let _engine = null;
function engine() {
  if (_engine) return _engine;
  const subs = new Set();
  let raf = 0, last = 0, acc = 0, n = 0, cool = 2;
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    /* frame-time monitor: if the page averages under ~38fps, drop one quality tier */
    if (slow()) { cool = 2; acc = 0; n = 0; }
    else {
      acc += dt;
      if (++n >= 90) {
        const avg = acc / n;
        acc = 0; n = 0;
        if (cool > 0) cool -= 1;
        else if (avg > 0.026) Q.drop();
      }
    }
    subs.forEach((fn) => fn(now / 1000, dt, now));
  };
  const start = () => {
    if (!raf && subs.size && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  _engine = {
    add(fn) {
      subs.add(fn);
      start();
      return () => { subs.delete(fn); if (!subs.size) stop(); };
    },
  };
  return _engine;
}

const touchDevice = () => window.matchMedia("(pointer: coarse)").matches;
const busy = (now) => touchDevice() && (live.hold || now - (live.scrolledAt || 0) < 150); /* rest canvases during a swipe */
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* deterministic pseudo-random so decorations never cause hydration mismatches */
const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

const burst = (y = 0.6) =>
  confetti({ particleCount: (touchDevice() ? 40 : Q.init().pick([45, 85, 130])), spread: 110, origin: { y }, colors: GOLD, disableForReducedMotion: true });

/* ---------- WebGL: shared shader plumbing ---------- */
const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
/* OCT is replaced with the noise octave count for the current quality tier */
const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform float e;uniform vec4 p;
float h(vec2 u){return fract(sin(dot(u,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 u){float s=0.,a=.5;for(int i=0;i<OCT;i++){s+=a*nz(u);u*=2.03;a*=.5;}return s;}
`;

/* shoreline: water washes in and out, lace foam, wet sand, sun glitter that reacts to the music */
const OCEAN = HEAD + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  float phase=sin(t*.16*6.2831)*.5+.5;
  float edge=.16+.36*phase+(fbm(vec2(uv.x*asp*3.,t*.2))-.5)*.12+e*.03;
  float dist=uv.y-edge;
  float water=smoothstep(0.,.012,dist);
  vec2 q=vec2(uv.x*asp*4.,uv.y*6.);
  vec2 fl=vec2(t*.15,-t*.3);
  float n=fbm(q+fl);
  float nx=fbm(q+fl+vec2(.03,0.)),ny=fbm(q+fl+vec2(0.,.03));
  float n2=fbm(q*2.+vec2(-t*.2,t*.25));
  vec3 shallow=vec3(.38,.82,.8),deep=vec3(.02,.34,.43);
  vec3 col=mix(shallow,deep,smoothstep(0.,.7,dist))+(n-.5)*.2;
  col+=(n-nx)*5.+(n-ny)*3.;
  col=mix(col,vec3(1.,.88,.7),(1.-smoothstep(0.,.3,dist))*.22);
  float spk=pow(smoothstep(.62,.95,n*n2*2.3),3.);
  float sx=exp(-pow((uv.x-.5)*asp*2.2,2.));
  col+=vec3(1.,.93,.72)*spk*sx*(1.5+e*2.5);
  float aw=water*mix(.55,.85,smoothstep(0.,.7,dist));
  float foam=smoothstep(0.,.04,dist)*(1.-smoothstep(.03,.1,dist))*smoothstep(.35,.65,fbm(q*3.5+t*.4)+.2);
  float wet=smoothstep(.0,-.02,dist)*(1.-smoothstep(-.02,-.16,dist))*.28;
  vec2 dv=(uv-p.xy)*vec2(asp,1.);float age=t-p.z;
  float rip=smoothstep(.012,0.,abs(length(dv)-age*.2))*max(0.,1.-age/2.5)*.7;
  vec3 rgb=col*aw+vec3(1.)*foam*.9+vec3(.1,.08,.05)*wet+vec3(1.)*rip;
  float al=min(1.,aw+foam*.9+wet+rip);
  gl_FragColor=vec4(rgb,al);
}`;

/* underwater light: ridged-noise caustics, drawn additively over a photo */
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

/*
  res   = base render scale (soft water/light does not need native resolution; the canvas is
          stretched by CSS, so this is the biggest single speed-up)
  fps   = frame cap per tier [low, medium, high]
*/
function ShaderCanvas({ frag, className = "", style, interactive = false, dprMax = 1, res = 0.65, fps = [20, 30, 60] }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    Q.init();
    if (getComputedStyle(canvas).display === "none") return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return setFailed(true);
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const src = frag.split("OCT").join(String(Q.pick([2, 3, 4])));
    const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, src);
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

    const still = reduced();
    const t0 = performance.now() / 1000;
    let ripple = [0, 0, -100], off = null, lastDraw = 0;

    const render = (tg) => {
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, tg - t0);
      gl.uniform1f(uE, live.energy);
      gl.uniform4f(uP, ripple[0], ripple[1], ripple[2], 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const s = Math.min(window.devicePixelRatio || 1, dprMax) * res * Q.pick([0.6, 0.8, 1]);
      const w = Math.max(1, Math.round(canvas.clientWidth * s));
      const h = Math.max(1, Math.round(canvas.clientHeight * s));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        render(performance.now() / 1000); /* resizing clears the buffer, so repaint at once */
      }
    };
    const frame = (tg, dt, now) => {
      if (busy(now)) return;
      const gap = slow() ? 83 : 1000 / Q.pick(fps);
      if (now - lastDraw < gap - 3) return;
      lastDraw = now;
      render(tg);
    };
    const touch = (ev) => {
      const b = canvas.getBoundingClientRect();
      ripple = [(ev.clientX - b.left) / b.width, 1 - (ev.clientY - b.top) / b.height, performance.now() / 1000 - t0];
      if (ev.type === "pointerdown") navigator.vibrate?.(8);
    };
    const lost = (e) => { e.preventDefault(); setFailed(true); };

    /* only animate while on screen */
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !still) { if (!off) off = engine().add(frame); }
      else if (off) { off(); off = null; }
    }, { rootMargin: "60px" });
    const ro = new ResizeObserver(resize);
    const offQ = Q.on(resize);

    resize();
    render(performance.now() / 1000);
    io.observe(canvas);
    ro.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    if (interactive) {
      canvas.addEventListener("pointerdown", touch);
      canvas.addEventListener("pointermove", touch);
    }
    return () => {
      off?.();
      io.disconnect();
      ro.disconnect();
      offQ();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("pointerdown", touch);
      canvas.removeEventListener("pointermove", touch);
    };
  }, [frag, interactive, dprMax, res, fps]);

  return <canvas ref={ref} aria-hidden style={{ touchAction: "pan-y", ...style }} className={`${className} ${failed ? "hidden" : ""}`} />;
}

/* ---------- floating dust lit by the sun (or twinkling stars at night) ---------- */
let _sprite = null;
const sprite = () => {
  if (_sprite) return _sprite;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,244,214,1)");
  gr.addColorStop(1, "rgba(255,244,214,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return (_sprite = c);
};

function Motes({ variant = "dust", count = 46 }) {
  const ref = useRef(null);
  useEffect(() => {
    Q.init();
    const c = ref.current;
    const ctx = c.getContext("2d");
    const still = reduced();
    const stars = variant === "stars";
    const sp = sprite();
    const P = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), r: 1 + Math.random() * 3, ph: Math.random() * 6.28, s: 0.6 + Math.random() * 1.6,
    }));
    let W = 0, H = 0, K = 1, CW = 1, off = null, last = 0;

    const paint = (t, dt) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const n = Math.ceil(P.length * Q.pick([0.4, 0.7, 1]));
      const sizeK = (CW / 900 + 0.4) * K;
      for (let i = 0; i < n; i++) {
        const p = P[i];
        let a, rad;
        if (stars) {
          a = 0.25 + 0.75 * Math.abs(Math.sin(t * p.s * 0.8 + p.ph));
          rad = (0.5 + p.z * 1.1) * sizeK;
        } else {
          p.x += dt * (0.012 + 0.02 * p.z) * (1 + 0.6 * Math.sin(t * 0.3 + p.ph));
          p.y += dt * (-0.004 + Math.sin(t * 0.5 + p.ph) * 0.006);
          if (p.x > 1.05) p.x = -0.05;
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
          a = (0.12 + 0.38 * p.z) * (0.6 + 0.4 * Math.sin(t * 1.2 + p.ph));
          rad = p.r * (0.6 + p.z) * sizeK;
        }
        ctx.globalAlpha = a;
        ctx.drawImage(sp, p.x * W - rad * 2, p.y * H - rad * 2, rad * 4, rad * 4); /* pre-rendered glow sprite, no per-frame gradients */
      }
      ctx.globalAlpha = 1;
    };
    const resize = () => {
      /* dust is soft, so a half-resolution canvas looks identical but costs a quarter of the pixels */
      K = stars ? Math.min(window.devicePixelRatio || 1, 1.5) : 0.5;
      CW = c.clientWidth || 1;
      W = c.width = Math.max(1, Math.round(CW * K));
      H = c.height = Math.max(1, Math.round(c.clientHeight * K));
      paint(performance.now() / 1000, 0);
    };
    const frame = (t, _dt, now) => {
      if (busy(now)) return;
      const gap = slow() ? 100 : 1000 / Q.pick([20, 30, 30]);
      if (now - last < gap - 3) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      paint(t, dt);
    };
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !still) { if (!off) { last = performance.now(); off = engine().add(frame); } }
      else if (off) { off(); off = null; }
    });
    const ro = new ResizeObserver(resize);
    resize();
    io.observe(c);
    ro.observe(c);
    return () => {
      off?.();
      io.disconnect();
      ro.disconnect();
    };
  }, [variant, count]);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -5 }} />;
}

/* ---------- photo background: scroll depth + pointer/gyro parallax, readable tint, gradient fallback ---------- */
function Bg({ src, tone, fallback, zoom = false, priority = false }) {
  const wrap = useRef(null);
  const layer = useRef(null);
  const img = useRef(null);
  useEffect(() => {
    const im = img.current;
    if (im && im.complete && im.naturalWidth) im.classList.add("ld"); /* cached images fire onLoad before hydration */
    if (reduced() || touchDevice()) return;
    const host = wrap.current?.parentElement;
    if (!host || !layer.current) return;
    const it = { host, layer: layer.current, dx: zoom ? 22 : 10, dy: zoom ? 12 : 6, vis: false };
    const io = new IntersectionObserver(([en]) => {
      it.vis = en.isIntersecting;
      it.layer.style.willChange = it.vis ? "transform" : "auto"; /* GPU layer only while visible = far less memory */
      hub.dirty = true;
    }, { rootMargin: "120px" });
    io.observe(host);
    hub.items.add(it);
    return () => { io.disconnect(); hub.items.delete(it); };
  }, [zoom]);
  return (
    <div ref={wrap} aria-hidden className="absolute inset-0 -z-10" style={{ background: fallback }}>
      <div ref={layer} className="absolute inset-0" style={{ transform: "scale(1.14)" }}>
        <Image
          ref={img}
          src={src}
          alt=""
          fill
          sizes="(max-width: 700px) 150vw, 115vw"
          priority={priority}
          draggable={false}
          className={`bgimg object-cover ${zoom ? "kenburns" : ""}`}
          onLoad={(e) => e.currentTarget.classList.add("ld")}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>
      <div className="absolute inset-0" style={{ background: tone }} />
    </div>
  );
}

function Section({ id, img, tone, fallback, zoom, priority, motes, rays, caustics, deco, className = "", children }) {
  return (
    <section id={id} className={`relative isolate overflow-hidden ${className}`}>
      <Bg src={img} tone={tone} fallback={fallback} zoom={zoom} priority={priority} />
      {caustics && (
        <ShaderCanvas frag={CAUSTICS} dprMax={1} res={0.4} fps={[12, 20, 30]} className="absolute inset-0 w-full h-full pointer-events-none mbs opacity-70" style={{ zIndex: -6 }} />
      )}
      {rays && <div aria-hidden data-beat className="rays" style={{ zIndex: -5 }} />}
      {motes && <Motes variant={motes} count={motes === "stars" ? 90 : 46} />}
      {deco}
      {children}
    </section>
  );
}

/* ======================================================================
   REALISTIC DECORATIONS: gulls, clouds, palm fronds, petals, bubbles, fish,
   sailboat, shells, moon + shooting stars. All CSS transform/opacity animation
   (runs on the GPU) and automatically paused while off screen.
   ====================================================================== */

/* palm frond drawn procedurally: a curved stem with tapered leaflets on both sides */
function frondPath() {
  let d = "";
  const N = 28;
  for (let i = 0; i < N; i++) {
    const t = 0.1 + (i / (N - 1)) * 0.88;
    const x = 330 * t, y = 60 * t + 170 * t * t;
    const dx = 330, dy = 60 + 340 * t, l = Math.hypot(dx, dy);
    const tx = dx / l, ty = dy / l;
    const len = 18 + 118 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.8) * (1 - 0.3 * t);
    for (const s of [-1, 1]) {
      let vx = tx * 0.55 - ty * s * 0.85, vy = ty * 0.55 + tx * s * 0.85 + 0.45;
      const vl = Math.hypot(vx, vy);
      vx /= vl; vy /= vl;
      const ex = x + vx * len, ey = y + vy * len + len * 0.18;
      const mx = (x + ex) / 2, my = (y + ey) / 2 + len * 0.12;
      const nx = -vy * len * 0.07, ny = vx * len * 0.07;
      d += `M${x.toFixed(1)} ${y.toFixed(1)}Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`;
    }
  }
  return d;
}
const FROND_D = frondPath();

/* mounts decorations after first paint (faster load) and pauses their animation when off screen */
function Deco({ children, z = -4 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const id = setTimeout(() => setOn(true), 500);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.setAttribute("data-run", "") : el.removeAttribute("data-run")));
    io.observe(el);
    return () => { clearTimeout(id); io.disconnect(); };
  }, []);
  return <div ref={ref} aria-hidden className="deco" style={{ zIndex: z }}>{on && children}</div>;
}

function Frond({ side = "left", sw = "8s", dl = "0s", w = "clamp(240px,44vw,600px)", top = "-3%" }) {
  const right = side === "right";
  return (
    <div className="absolute" style={{ top, [right ? "right" : "left"]: "-2%", width: w, transform: right ? "scaleX(-1)" : undefined }}>
      <div className="frondw" style={{ "--sw": sw, "--dl": dl }}>
        {/* <svg viewBox="0 0 520 420" style={{ display: "block", width: "100%", overflow: "visible" }}>
          <g fill="#0A3B33" fillOpacity=".8" stroke="rgba(232,200,135,.22)" strokeWidth=".7">
            <path d={FROND_D} />
            <path d={FROND_D} transform="rotate(16) scale(.8)" />
          </g>
          <path d="M0 0Q165 30 330 230" fill="none" stroke="#0A3B33" strokeWidth="5" strokeLinecap="round" />
        </svg> */}
      </div>
    </div>
  );
}

function Gull({ y, s, d, dl, fl = ".55s" }) {
  return (
    <div className="gull mv" style={{ "--y": y, "--s": s, "--d": d, "--dl": dl, "--fl": fl }}>
      <svg viewBox="0 0 60 24" fill="#fff" fillOpacity=".92">
        <path className="wl" d="M30 12Q18 2 2 8Q16 8 30 13Z" />
        <path className="wr" d="M30 12Q42 2 58 8Q44 8 30 13Z" />
        <path d="M24 12.5Q30 9 36 12.5Q30 15.5 24 12.5Z" />
      </svg>
    </div>
  );
}

const Cloud = ({ y, w, h, o, d, dl }) => (
  <i className="cloud mv fx" style={{ "--y": y, "--w": w, "--h": h, "--o": o, "--d": d, "--dl": dl }} />
);

function Petals({ n = 14 }) {
  return Array.from({ length: n }, (_, i) => (
    <span
      key={i}
      className="petal mv thin"
      style={{
        "--x": `${(rnd(i, 1) * 100).toFixed(1)}%`,
        "--s": `${(14 + rnd(i, 2) * 14).toFixed(0)}px`,
        "--d": `${(14 + rnd(i, 3) * 14).toFixed(1)}s`,
        "--dl": `-${(rnd(i, 4) * 26).toFixed(1)}s`,
        "--dx": `${(rnd(i, 5) * 160 - 80).toFixed(0)}px`,
        "--w": `${(2.4 + rnd(i, 6) * 2.4).toFixed(1)}s`,
        color: i % 3 === 0 ? "#FFE3E8" : "#FFF6E0",
      }}
    >
      <svg viewBox="0 0 20 28">
        <path d="M10 0C17 8 19 19 10 28 1 19 3 8 10 0Z" fill="currentColor" opacity=".92" />
        <path d="M10 3V25" stroke="rgba(150,110,60,.35)" strokeWidth=".8" />
      </svg>
    </span>
  ));
}

function Bubbles({ n = 12 }) {
  return Array.from({ length: n }, (_, i) => (
    <i
      key={i}
      className="bub mv thin"
      style={{
        "--x": `${(4 + rnd(i, 1) * 92).toFixed(1)}%`,
        "--s": `${(5 + rnd(i, 2) * 12).toFixed(0)}px`,
        "--d": `${(7 + rnd(i, 3) * 8).toFixed(1)}s`,
        "--dl": `-${(rnd(i, 4) * 14).toFixed(1)}s`,
        "--dx": `${(rnd(i, 5) * 40 - 20).toFixed(0)}px`,
      }}
    />
  ));
}

function Fish({ y, s, d, dl, rev }) {
  return (
    <div className={`fish mv fx ${rev ? "rev" : ""}`} style={{ "--y": y, "--s": s, "--d": d, "--dl": dl }}>
      <svg viewBox="0 0 40 20" fill="rgba(222,255,250,.5)">
        <path d="M2 10Q14-2 30 10Q14 22 2 10Z" />
        <path className="tail" d="M28 10L40 2L37 10L40 18Z" />
        <circle cx="9" cy="8.5" r="1.1" fill="rgba(6,36,46,.6)" />
      </svg>
    </div>
  );
}

function Boat({ y, s, d, dl }) {
  return (
    <div className="boat mv" style={{ "--y": y, "--s": s, "--d": d, "--dl": dl }}>
      <svg viewBox="0 0 90 80">
        <ellipse cx="45" cy="74" rx="34" ry="3" fill="rgba(0,0,0,.18)" />
        <path d="M8 58H82L70 70H20Z" fill="#F7EBD3" />
        <path d="M8 58H82" stroke="#B88A4A" strokeWidth="3" />
        <path d="M44 6V56H14Z" fill="#fff" fillOpacity=".95" />
        <path d="M48 16V56H76Z" fill="#FFF1D2" fillOpacity=".95" />
        <path d="M44 4V58" stroke="#6B5230" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

function Starfish({ style }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute" style={style}>
      <ellipse cx="50" cy="90" rx="38" ry="6" fill="rgba(0,0,0,.22)" />
      <path d="M50 6L61 38L95 38L67 58L78 92L50 71L22 92L33 58L5 38L39 38Z" fill="#E9967A" stroke="#E9967A" strokeWidth="9" strokeLinejoin="round" />
      <g fill="#F8CBA8">
        <circle cx="50" cy="40" r="2.6" /><circle cx="50" cy="22" r="2" /><circle cx="72" cy="42" r="2" />
        <circle cx="28" cy="42" r="2" /><circle cx="66" cy="72" r="2" /><circle cx="34" cy="72" r="2" />
      </g>
    </svg>
  );
}

function Scallop({ style }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute" style={style}>
      <ellipse cx="50" cy="94" rx="40" ry="5" fill="rgba(0,0,0,.22)" />
      <path d="M50 90L6 42Q50-14 94 42Z" fill="#F4DDBB" stroke="#D9AE82" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 90L20 34M50 90L35 24M50 90L50 20M50 90L65 24M50 90L80 34" stroke="#D9AE82" strokeWidth="2" fill="none" />
      <rect x="38" y="86" width="24" height="8" rx="3" fill="#D9AE82" />
    </svg>
  );
}

function Moon() {
  return (
    <div className="moonw">
      <i className="moonglow" />
      <i className="moon" />
    </div>
  );
}

const Shoot = ({ x, y, d, dl }) => <i className="shoot mv fx" style={{ "--x": x, "--y": y, "--d": d, "--dl": dl }} />;

/* ---------- seal: monogram writes itself, venue coordinates type out ---------- */
function Coordinates({ className = "" }) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (reduced()) return setText(COORDS);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setText(COORDS.slice(0, i));
      if (i >= COORDS.length) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={`glass rounded-3xl px-7 pt-3 pb-4 flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 220 64" className="w-40 sm:w-52" role="img" aria-label="S and S monogram">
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

/* ---------- reveal on scroll ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* ---------- frosted-glass card that tilts toward the pointer with a moving glare (mouse only, rAF-throttled) ---------- */
function Tilt({ children, className = "" }) {
  const raf = useRef(0);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, cx = e.clientX, cy = e.clientY;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const b = el.getBoundingClientRect();
      const x = (cx - b.left) / b.width - 0.5;
      const y = (cy - b.top) / b.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
      el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
      el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    });
  };
  const leave = (e) => {
    cancelAnimationFrame(raf.current);
    e.currentTarget.style.transform = "";
  };
  return (
    <div onPointerMove={move} onPointerLeave={leave} className={`relative glass glare ${className}`}>
      {children}
    </div>
  );
}

function Countdown() {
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
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-[22rem] sm:max-w-2xl mx-auto">
      {units.map(([label, value, max]) => (
        <div key={label} className="glass relative aspect-square overflow-hidden rounded-full">
          {/* the water level moves with transform (GPU) instead of animating height (layout every frame) */}
          <div className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: `translate3d(0,${100 - Math.min(100, (value / max) * 100)}%,0)` }}>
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
}

/* own state, so changing quote or wish never re-renders the whole page */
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

function Wish() {
  const [wish, setWish] = useState(false);
  useEffect(() => {
    if (!wish) return;
    const id = setTimeout(() => setWish(false), 3500);
    return () => clearTimeout(id);
  }, [wish]);
  return (
    <>
      <button
        onClick={() => { setWish(true); burst(0.7); }}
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

/* ---------- floating note: opens a short invitation message ---------- */
function Note() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    live.modal = open; /* page animations slow down while the dialog is open */
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const pop = () => {
    setOpen(true);
    confetti({ particleCount: Q.init().pick([25, 40, 60]), spread: 70, origin: { x: 0.1, y: 0.95 }, gravity: -0.35, ticks: 260, scalar: 1.1, shapes: ["circle"], colors: ["#FFFFFF", "#DDF4F2", "#9ADBD6"], disableForReducedMotion: true });
  };
  return (
    <>
      <button
        onClick={pop}
        aria-label="Read a note from Sachin and Sruthy"
        className="glass float fixed z-40 w-14 h-14 rounded-full grid place-items-center"
        style={{ left: "max(.75rem, env(safe-area-inset-left))", bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <Mail className="w-6 h-6" />
      </button>
      {open && (
        <div role="dialog" aria-label="A note from Sachin and Sruthy" onClick={() => setOpen(false)} className="scrim fixed inset-0 z-[90] grid place-items-center p-5">
          <div onClick={(e) => e.stopPropagation()} className="unroll glass arch note max-w-sm w-full max-h-[calc(100svh-2.5rem)] overflow-y-auto px-6 pt-14 pb-8 sm:px-8 sm:pt-16 sm:pb-10 text-center">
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

export default function WeddingCard() {
  const [gate, setGate] = useState("closed");
  const [playing, setPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const [touring, setTouring] = useState(false);
  const audio = useRef(null);
  const root = useRef(null);
  const bar = useRef(null);
  const analyser = useRef(null);
  const actx = useRef(null);
  const aim = useRef({ x: 0, y: 0 });

  /* music drives the light: an analyser feeds sun glitter, caustics and the light rays */
  const initAudio = () => {
    try {
      if (analyser.current || !audio.current || touchDevice()) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const src = ctx.createMediaElementSource(audio.current);
      const an = ctx.createAnalyser();
      an.fftSize = 128;
      src.connect(an);
      an.connect(ctx.destination);
      actx.current = ctx;
      analyser.current = an;
      ctx.resume?.();
    } catch {}
  };
  const askMotion = () => {
    const D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === "function") D.requestPermission().catch(() => {});
  };
  const startShow = () => {
    if (!touchDevice()) askMotion();
    initAudio();
    audio.current?.play().catch(() => setPlaying(false));
    requestAnimationFrame(() => burst()); /* confetti after audio starts so the tap never stutters */
  };

  /* quality tier -> data-q on the root, which CSS uses to scale blur, blend modes and effects */
  useEffect(() => {
    Q.init();
    const apply = () => { if (root.current) root.current.dataset.q = String(Q.tier); };
    apply();
    return Q.on(apply);
  }, []);

  useEffect(() => {
    live.hold = gate !== "open";
    if (gate !== "open") return;
    const id = setTimeout(() => setTouring(true), 2000);
    return () => clearTimeout(id);
  }, [gate]);

  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    initAudio();
    actx.current?.resume?.();
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  };

  /*
    ONE engine step per frame: smooths pointer / phone-tilt, moves the parallax photo layers,
    writes scroll progress, and pushes music energy to the few elements that use it.
    Nothing here touches React state, and nothing changes CSS variables on the page root.
  */
  useEffect(() => {
    const el = root.current;
    const still = reduced() || touchDevice();
    const bins = new Uint8Array(64);
    const beatEls = el.querySelectorAll("[data-beat]");
    let sx = 0, sy = 0, shown = 0, sdirty = true;

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      aim.current.x = e.clientX / window.innerWidth - 0.5;
      aim.current.y = e.clientY / window.innerHeight - 0.5;
    };
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
      const ny = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
      if (Math.abs(nx - aim.current.x) + Math.abs(ny - aim.current.y) < 0.004) return;
      aim.current.x = nx;
      aim.current.y = ny;
    };
    const onScroll = () => { live.scrolledAt = performance.now(); hub.dirty = true; sdirty = true; };

    const step = () => {
      if (!still) {
        sx += (aim.current.x - sx) * 0.08;
        sy += (aim.current.y - sy) * 0.08;
        const moving = Math.abs(aim.current.x - sx) + Math.abs(aim.current.y - sy) > 0.0008;
        if (moving || hub.dirty) {
          hub.dirty = false;
          const vh = window.innerHeight, rects = [];
          hub.items.forEach((it) => { if (it.vis) rects.push([it, it.host.getBoundingClientRect()]); }); /* all reads first */
          for (const [it, b] of rects) {
            const k = (b.top + b.height / 2 - vh / 2) / vh;
            it.layer.style.transform = `translate3d(${(-sx * it.dx).toFixed(2)}px,${(k * -48 - sy * it.dy).toFixed(2)}px,0) scale(1.14)`;
          }
        }
        let en = 0;
        const a = audio.current;
        if (analyser.current && a && !a.paused) {
          analyser.current.getByteFrequencyData(bins);
          let s = 0;
          for (let i = 0; i < 8; i++) s += bins[i];
          en = s / 8 / 255;
        }
        live.energy += (en - live.energy) * 0.2;
        if (Math.abs(live.energy - shown) > 0.025 || (live.energy < 0.01 && shown !== 0)) {
          shown = live.energy < 0.01 ? 0 : live.energy;
          const v = shown.toFixed(2);
          beatEls.forEach((n) => n.style.setProperty("--beat", v));
        }
      }
      if (sdirty) {
        sdirty = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : 0})`;
      }
    };

    const off = engine().add(step);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      off();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!touring) return;
    let step = 0;
    const go = () => document.getElementById(SECTIONS[step % SECTIONS.length][0])?.scrollIntoView({ behavior: "smooth" });
    go();
    const id = setInterval(() => {
      step += 1;
      go();
      if (step >= SECTIONS.length) setTouring(false);
    }, 3200);
    const stop = (e) => { if (!e.target.closest?.("nav")) setTouring(false); };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, [touring]);

  const saveDate = () => {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sachin and Sruthy//Wedding//EN", "BEGIN:VEVENT",
      "UID:sachin-sruthy-20270118", "DTSTAMP:20261214T000000Z", "DTSTART:20270118T053000Z",
      "DTEND:20270118T100000Z", "SUMMARY:Wedding of Sachin and Sruthy",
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
  const focus = (delay = 0) => ({
    className: gate === "open" ? "focus-in" : "opacity-0",
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <div ref={root} data-q="2" className="shore min-h-screen text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap');
        html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
        .shore{--blur:14px;font-family:'Cormorant Garamond',serif;font-size:clamp(1.05rem,1vw + .85rem,1.25rem);background:#06242E;overflow-x:hidden;overflow-x:clip;-webkit-tap-highlight-color:transparent}
        .shore[data-q="1"]{--blur:9px}
        .shore[data-q="0"]{--blur:0px}
        .shore h1,.shore h2,.shore h3{text-wrap:balance}
        .shore p{text-wrap:pretty}
        .display{font-family:'Cinzel Decorative',serif}
        .shadow-t{text-shadow:0 2px 18px rgba(0,0,0,.5)}
        .foil{background:linear-gradient(100deg,#C9A25A 20%,#FFF1C9 40%,#E0BC6E 55%,#C9A25A 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:foil 6s linear infinite}
        .shore:not([data-q="2"]) .foil{animation:none;background-position:30% 0}
        @keyframes foil{to{background-position:-250% 0}}
        .glass{background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.32);box-shadow:0 30px 60px -30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4);-webkit-backdrop-filter:blur(var(--blur)) saturate(1.3);backdrop-filter:blur(var(--blur)) saturate(1.3);transition:transform .2s;color:#fff}
        .shore[data-q="0"] .glass{-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(145deg,rgba(20,78,90,.66),rgba(10,52,64,.6))}
        .scrim{background:rgba(6,36,46,.72);-webkit-backdrop-filter:blur(calc(var(--blur)*.4));backdrop-filter:blur(calc(var(--blur)*.4))}
        .shore[data-q="0"] .scrim{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(6,36,46,.88)}
        .glare::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.16),transparent 45%)}
        .shore[data-q="2"] .glare::after{background:radial-gradient(circle at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.35),transparent 45%);mix-blend-mode:soft-light}
        .arch{border-radius:999px 999px 24px 24px}
        .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.6rem;border-radius:99px;background:linear-gradient(110deg,#A9803A,#E8C887,#A9803A);color:#2a1d05;font-weight:700;box-shadow:0 10px 25px -10px rgba(0,0,0,.6);transition:transform .2s;min-height:44px}
        .btn:hover{transform:translateY(-3px)}
        @media (hover:none){.btn:hover{transform:none}}
        .music{box-shadow:0 10px 25px -10px rgba(0,0,0,.6),0 0 calc(var(--beat,0)*46px) calc(var(--beat,0)*10px) rgba(255,226,150,.7)}
        .shore[data-q="0"] .music{box-shadow:0 10px 25px -10px rgba(0,0,0,.6)}
        button:focus-visible,a:focus-visible{outline:3px solid #9ADBD6;outline-offset:3px}

        /* photos fade in when loaded, parallax layer only promoted while visible */
        .bgimg{opacity:0;transition:opacity .9s ease}
        .bgimg.ld{opacity:1}
        .kenburns{animation:kb 28s ease-in-out infinite alternate}
        @keyframes kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.08) translate(-1.5%,-1%)}}
        .shore[data-q="0"] .kenburns{animation:none}

        .rays{position:absolute;inset:-20% -10% 30% -10%;pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 5%,rgba(255,236,190,.2) 9%,transparent 14% 20%);-webkit-mask-image:linear-gradient(to bottom,#000,transparent 75%);mask-image:linear-gradient(to bottom,#000,transparent 75%);opacity:calc(.5 + var(--beat,0)*.9);animation:rays 16s ease-in-out infinite alternate}
        .shore[data-q="2"] .rays{mix-blend-mode:screen}
        @keyframes rays{from{transform:translate3d(-3%,0,0) skewX(-2deg)}to{transform:translate3d(3%,0,0) skewX(2deg)}}
        .shore[data-q="2"] .mbs{mix-blend-mode:screen}
        .shore[data-q="0"] .rays{animation:none}

        /* film grain + lens vignette: no blend mode (blend over live canvases is costly), animated only on the high tier */
        .grain{position:fixed;inset:-10%;z-index:35;pointer-events:none;opacity:.07;will-change:transform;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");animation:grain 1s steps(6) infinite}
        .shore:not([data-q="2"]) .grain{animation:none}
        .shore[data-q="0"] .grain{display:none}
        @keyframes grain{0%{transform:translate3d(0,0,0)}20%{transform:translate3d(-4%,3%,0)}40%{transform:translate3d(3%,-5%,0)}60%{transform:translate3d(-6%,-2%,0)}80%{transform:translate3d(5%,4%,0)}100%{transform:translate3d(0,0,0)}}
        .vignette{position:fixed;inset:0;z-index:34;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,rgba(0,0,0,.38))}

        .focus-in{animation:focus 2.4s cubic-bezier(.2,.7,.2,1) both}
        @keyframes focus{from{filter:blur(18px);opacity:0;transform:scale(1.06)}}
        .draw{fill:rgba(247,231,190,0);stroke:#F7E7BE;stroke-width:1.4;stroke-dasharray:600;stroke-dashoffset:600;animation:draw 3.2s .4s ease forwards}
        @keyframes draw{70%{fill:rgba(247,231,190,0)}to{stroke-dashoffset:0;fill:#F7E7BE}}
        .wave-run{animation:wave 8s linear infinite;will-change:transform}
        @keyframes wave{to{transform:translate3d(-50%,0,0)}}
        .reveal{opacity:0;transform:translate3d(0,30px,0) scale(.97);filter:blur(6px);transition:opacity 1s,transform 1s cubic-bezier(.2,.7,.2,1),filter 1s}
        .reveal.in{opacity:1;transform:none;filter:none}
        .shore:not([data-q="2"]) .reveal{filter:none}
        .rise{animation:rise 1s ease both}
        @keyframes rise{from{opacity:0;filter:blur(8px);transform:translateY(14px)}}
        .unroll{animation:unroll .7s cubic-bezier(.2,.8,.2,1) both}
        @keyframes unroll{from{opacity:0;transform:scale(.7) rotate(-6deg)}}
        .float{animation:float 6s ease-in-out infinite}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .heartbeat{animation:beat 1.4s ease-in-out infinite}
        @keyframes beat{15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}}

        /* ---------- decorations ---------- */
        .deco{position:absolute;inset:0;pointer-events:none;overflow:hidden;container-type:size;--H:112vh;--W:118vw}
        @supports (height:1cqh){.deco{--H:112cqh;--W:118cqw}}
        .deco:not([data-run]) *{animation-play-state:paused!important}
        .shore[data-q="0"] .fx{display:none}
        .shore[data-q="0"] .thin:nth-child(2n){display:none}
        .shore[data-q="1"] .thin:nth-child(3n){display:none}

        .frondw{transform-origin:0 0;animation:sway var(--sw,8s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
        @keyframes sway{from{transform:rotate(-1.8deg)}to{transform:rotate(2.4deg)}}

        .gull{position:absolute;left:0;top:var(--y);width:var(--s);animation:fly var(--d) linear infinite;animation-delay:var(--dl)}
        .gull svg{display:block;width:100%;overflow:visible;animation:bob 3.4s ease-in-out infinite alternate}
        .wl,.wr{animation-duration:var(--fl,.55s);animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate;transform-origin:30px 12px}
        .wl{animation-name:wl}.wr{animation-name:wr}
        @keyframes wl{from{transform:rotate(-18deg)}to{transform:rotate(22deg)}}
        @keyframes wr{from{transform:rotate(18deg)}to{transform:rotate(-22deg)}}
        @keyframes fly{from{transform:translate3d(-14vw,0,0)}to{transform:translate3d(var(--W),-6vh,0)}}
        @keyframes bob{from{transform:translateY(-5px) rotate(-3deg)}to{transform:translateY(6px) rotate(3deg)}}

        .cloud{position:absolute;left:0;top:var(--y);width:var(--w);height:var(--h);opacity:var(--o);background:radial-gradient(40% 55% at 28% 62%,rgba(255,244,226,.75),transparent 72%),radial-gradient(34% 62% at 52% 42%,rgba(255,244,226,.8),transparent 72%),radial-gradient(32% 50% at 76% 60%,rgba(255,244,226,.7),transparent 72%);animation:drift var(--d) linear infinite;animation-delay:var(--dl)}
        @keyframes drift{from{transform:translate3d(-50vw,0,0)}to{transform:translate3d(var(--W),0,0)}}

        .petal{position:absolute;top:0;left:var(--x);width:var(--s);height:calc(var(--s)*1.4);animation:fall var(--d) linear infinite;animation-delay:var(--dl)}
        .petal>svg{display:block;width:100%;height:100%;animation:flutter var(--w) ease-in-out infinite alternate;animation-delay:var(--dl)}
        @keyframes fall{from{transform:translate3d(0,-12vh,0)}to{transform:translate3d(var(--dx),var(--H),0)}}
        @keyframes flutter{from{transform:translateX(-16px) rotate(-35deg) rotateX(0deg)}to{transform:translateX(16px) rotate(40deg) rotateX(160deg)}}

        .bub{position:absolute;bottom:-20px;left:var(--x);width:var(--s);height:var(--s);border-radius:50%;border:1px solid rgba(255,255,255,.5);background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.6),rgba(255,255,255,.06) 60%);animation:rise2 var(--d) ease-in infinite;animation-delay:var(--dl)}
        @keyframes rise2{0%{transform:translate3d(0,0,0) scale(.6);opacity:0}10%{opacity:.9}100%{transform:translate3d(var(--dx),calc(var(--H)*-1),0) scale(1);opacity:0}}

        .fish{position:absolute;left:0;top:var(--y);width:var(--s);animation:swim var(--d) linear infinite;animation-delay:var(--dl)}
        .fish.rev{animation-name:swimr}
        .fish svg{display:block;width:100%;overflow:visible;animation:bobf 3s ease-in-out infinite alternate}
        .tail{transform-origin:28px 10px;animation:wag .45s ease-in-out infinite alternate}
        @keyframes swim{from{transform:translate3d(-22vw,0,0)}to{transform:translate3d(var(--W),0,0)}}
        @keyframes swimr{from{transform:translate3d(var(--W),0,0) scaleX(-1)}to{transform:translate3d(-22vw,0,0) scaleX(-1)}}
        @keyframes bobf{from{transform:translateY(-4px)}to{transform:translateY(5px)}}
        @keyframes wag{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}

        .boat{position:absolute;left:0;top:var(--y);width:var(--s);animation:sail var(--d) linear infinite;animation-delay:var(--dl)}
        .boat svg{display:block;width:100%;transform-origin:50% 90%;animation:bobb 4.5s ease-in-out infinite alternate}
        @keyframes sail{from{transform:translate3d(-24vw,0,0)}to{transform:translate3d(var(--W),0,0)}}
        @keyframes bobb{from{transform:translateY(0) rotate(-2.5deg)}to{transform:translateY(5px) rotate(2.5deg)}}

        .moonw{position:absolute;right:11%;top:16%;width:clamp(56px,9vw,92px);aspect-ratio:1}
        .moon{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 62% 58%,rgba(150,130,90,.25) 0 14%,transparent 15%),radial-gradient(circle at 40% 70%,rgba(150,130,90,.2) 0 9%,transparent 10%),radial-gradient(circle at 55% 30%,rgba(150,130,90,.18) 0 7%,transparent 8%),radial-gradient(circle at 36% 34%,#FFFBEA,#EFE3C0 58%,#CDBB85);box-shadow:0 0 40px 10px rgba(255,244,214,.25)}
        .moonglow{position:absolute;inset:-120%;border-radius:50%;background:radial-gradient(circle,rgba(255,244,214,.3),transparent 62%);animation:glow 7s ease-in-out infinite alternate}
        @keyframes glow{from{opacity:.55}to{opacity:.95}}
        .shoot{position:absolute;left:var(--x);top:var(--y);width:110px;height:1.5px;background:linear-gradient(90deg,transparent,#fff);opacity:0;animation:shoot var(--d) ease-out infinite;animation-delay:var(--dl)}
        @keyframes shoot{0%{opacity:0;transform:translate3d(0,0,0) rotate(24deg)}1.5%{opacity:1}7%{opacity:0;transform:translate3d(240px,108px,0) rotate(24deg)}100%{opacity:0;transform:translate3d(240px,108px,0) rotate(24deg)}}

        @media (pointer:coarse){
          .shore .glass,.shore .scrim{-webkit-backdrop-filter:none;backdrop-filter:none}
          .shore .glass{background:linear-gradient(145deg,rgba(60,120,130,.5),rgba(10,52,64,.45))}
          .shore .scrim{background:rgba(6,36,46,.88)}
          .shore .grain,.shore .mbs{display:none}
          .shore .kenburns,.shore .foil,.shore .rays{animation:none}
          .shore .foil{background-position:30% 0}
          .shore .reveal{filter:none}
          .shore .focus-in{animation-name:focusm}
          .shore iframe{pointer-events:none} /* swipes scroll the page, not the map */
        }
        @keyframes focusm{from{opacity:0;transform:scale(1.04)}}

        /* ---------- responsive ---------- */
        @media (max-height:540px) and (orientation:landscape){.hero{padding-top:5rem!important;padding-bottom:22svh!important}}
        @media (max-height:540px){.shore .note{border-radius:24px;padding-top:1.5rem;padding-bottom:1.5rem}}
        @media (max-width:380px){.shore{font-size:1rem}}

        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal{opacity:1;transform:none;filter:none}.draw{stroke-dashoffset:0;fill:#F7E7BE}.focus-in{opacity:1}.grain{display:none}.deco .mv{display:none}.bgimg{opacity:1}}
      `}</style>

      <audio
        ref={audio}
        src="/music.mp3"
        loop
        preload="none"
        onPlay={() => { setPlaying(true); actx.current?.resume?.(); }}
        onPause={() => setPlaying(false)}
      />

      {gate !== "open" && <CinematicEntrance onStart={startShow} onComplete={() => setGate("open")} />}
      <Note />

      {/* film grain and lens vignette over the whole page */}
      <div aria-hidden className="grain" />
      <div aria-hidden className="vignette" />

      {/* scroll progress along the tide line (written directly to the DOM, no re-render) */}
      <div className="fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none">
        <div ref={bar} className="h-full w-full origin-left bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]" style={{ transform: "scaleX(0)" }} />
      </div>

      <nav className="fixed right-4 lg:right-1/2 lg:translate-x-1/2 z-40" style={{ top: "max(1rem, env(safe-area-inset-top))" }}>
        <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="lg:hidden glass rounded-full p-3">
          {menu ? <X /> : <Menu />}
        </button>
        <div className={`${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-3 lg:gap-7 glass rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap max-h-[calc(100svh-6rem)] overflow-y-auto`}>
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="font-bold hover:text-[#F7E7BE] py-1.5 lg:py-0">{label}</a>
          ))}
          <button onClick={() => { setMenu(false); setTouring(!touring); }} className="italic text-[#9ADBD6] font-bold py-1.5 lg:py-0">
            {touring ? "Stop tour" : "Take the tour"}
          </button>
        </div>
      </nav>

      <button
        onClick={toggleMusic}
        data-beat
        aria-label={playing ? "Pause music" : "Play music"}
        className="btn music fixed z-40 !p-4"
        style={{ right: "max(1.25rem, env(safe-area-inset-right))", bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        {playing ? <Pause /> : <Play />}
      </button>

      {/* 1 · hero: invitation over the beach photo, no photo frame */}
      <Section
        id="hero"
        img="/image1.jpg"
        zoom
        priority
        motes="dust"
        rays
        fallback="linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99)"
        tone="linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.2) 45%,rgba(6,36,46,.55))"
        className="hero min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-28 pb-[32svh]"
        deco={
          <Deco>
            <Cloud y="6%" w="46vw" h="16vh" o=".5" d="120s" dl="-30s" />
            <Cloud y="22%" w="36vw" h="12vh" o=".35" d="160s" dl="-95s" />
            <Gull y="14%" s="38px" d="34s" dl="-6s" fl=".55s" />
            <Gull y="22%" s="26px" d="42s" dl="-24s" fl=".7s" />
            <Gull y="9%" s="20px" d="50s" dl="-38s" fl=".8s" />
            <Frond side="left" sw="8s" />
            <Frond side="right" sw="9.5s" dl="-3s" w="clamp(200px,36vw,500px)" top="-5%" />
          </Deco>
        }
      >
        <div className="relative z-10 flex flex-col items-center w-full max-w-3xl">
          <Coordinates className="mb-8" />
          <p {...focus(200)} className={`${focus(200).className} italic text-lg sm:text-xl shadow-t`}>In God&apos;s eternal grace and love</p>
          <h1 {...focus(500)} className={`${focus(500).className} display foil text-[clamp(2.2rem,9vw,5.5rem)] leading-tight my-4 drop-shadow-[0_4px_24px_rgba(0,0,0,.5)]`}>
            Sachin &amp; Sruthy
          </h1>
          <p {...focus(900)} className={`${focus(900).className} text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t`}>
            Together with our families, we joyfully invite you to witness our marriage and share in our happiness.
          </p>
          <p {...focus(1300)} className={`${focus(1300).className} mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t`}>
            Monday, 18 January 2027 · 11:00 AM
            <span className="block text-base sm:text-lg text-white/90 italic [overflow-wrap:anywhere]">{VENUE}</span>
          </p>
        </div>
        <ShaderCanvas frag={OCEAN} interactive dprMax={1} res={0.65} fps={[20, 30, 60]} className="absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]" />
      </Section>

      {/* 2 · blessings */}
      <Section
        img="/image2.jpg"
        fallback="linear-gradient(to bottom,#1C8C99,#0A3A4A)"
        tone="linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))"
        className="text-center px-5 sm:px-6 py-16 min-h-[16rem] grid place-items-center"
        deco={
          <Deco>
            <Cloud y="10%" w="50vw" h="60%" o=".28" d="140s" dl="-60s" />
            <Gull y="30%" s="30px" d="38s" dl="-12s" fl=".65s" />
            <Gull y="52%" s="22px" d="46s" dl="-30s" fl=".75s" />
          </Deco>
        }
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
        className="text-center px-5 py-16 sm:py-24"
        deco={
          <Deco>
            <Bubbles n={12} />
            <Fish y="22%" s="46px" d="46s" dl="-10s" />
            <Fish y="58%" s="34px" d="58s" dl="-33s" rev />
            <Fish y="76%" s="26px" d="64s" dl="-48s" />
          </Deco>
        }
      >
        <Reveal><h2 className="display text-2xl sm:text-3xl mb-10 shadow-t">Until we say “I do”</h2></Reveal>
        <Reveal delay={150}><Countdown /></Reveal>
        <Wish />
      </Section>

      {/* 4 · ceremony */}
      <Section
        id="details"
        img="/image4.jpg"
        motes="dust"
        fallback="linear-gradient(to bottom,#0A3A4A,#C98F5B)"
        tone="linear-gradient(to bottom,rgba(6,36,46,.65),rgba(40,22,8,.4) 50%,rgba(6,36,46,.7))"
        className="px-5 py-16 sm:py-24 text-center"
        deco={
          <Deco>
            <Frond side="left" sw="9s" dl="-2s" w="clamp(200px,34vw,460px)" top="-4%" />
            <Frond side="right" sw="7.5s" dl="-5s" w="clamp(200px,34vw,460px)" top="-4%" />
            <Petals n={14} />
          </Deco>
        }
      >
        <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-12">The celebration</h2></Reveal>
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
          {["The marriage ceremony", "The wedding reception"].map((title, i) => (
            <Reveal key={title} delay={i * 180}>
              <Tilt className="arch px-6 sm:px-8 pt-16 sm:pt-20 pb-10">
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h3>
                <p>Monday, 18 January 2027 at {i ? "12:30 PM" : "11:00 AM"}</p>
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
        className="px-5 py-16 sm:py-24 text-center"
        deco={
          <Deco>
            <Starfish style={{ left: "4%", bottom: "1.5%", width: "clamp(46px,8vw,84px)", transform: "rotate(-18deg)", opacity: 0.95 }} />
            <Scallop style={{ right: "5%", bottom: "1%", width: "clamp(46px,8vw,88px)", transform: "rotate(12deg)", opacity: 0.95 }} />
            <Starfish style={{ right: "22%", top: "3%", width: "clamp(28px,4.5vw,46px)", transform: "rotate(28deg)", opacity: 0.8 }} />
            <Petals n={8} />
          </Deco>
        }
      >
        <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-12">Our families</h2></Reveal>
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
          {FAMILIES.map((f, i) => (
            <Reveal key={f.name} delay={i * 180}>
              <Tilt className="rounded-[2.5rem] p-6 sm:p-10">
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
        className="px-5 py-16 sm:py-24 text-center"
        deco={
          <Deco>
            <Cloud y="2%" w="44vw" h="14vh" o=".3" d="150s" dl="-70s" />
            <Boat y="5%" s="clamp(46px,7vw,84px)" d="150s" dl="-45s" />
            <Boat y="14%" s="clamp(28px,4vw,48px)" d="210s" dl="-150s" />
            <Gull y="10%" s="24px" d="44s" dl="-20s" fl=".7s" />
          </Deco>
        }
      >
        <div className="max-w-4xl mx-auto">
          <Reveal><h2 className="display foil text-3xl sm:text-4xl mb-10">Find your way</h2></Reveal>
          <Reveal delay={150}>
            <div className="glass rounded-[2.5rem] p-3 sm:p-4">
              <iframe title="Wedding venue map" className="w-full h-64 sm:h-80 md:h-96 rounded-[2rem] border-0" loading="lazy" src={`https://maps.google.com/maps?q=${MAP_Q}&z=15&output=embed`} />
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
        deco={
          <Deco>
            <Moon />
            <Shoot x="8%" y="10%" d="13s" dl="-4s" />
            <Shoot x="46%" y="4%" d="19s" dl="-12s" />
          </Deco>
        }
      >
        <p className="display foil text-2xl">Sachin &amp; Sruthy</p>
        <p className="italic shadow-t mt-1">With love, we await you.</p>
        <p className="text-sm text-[#9ADBD6] mt-3 tabular-nums">{COORDS}</p>
      </Section>
    </div>
  );
}