"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CinematicEntrance } from "@/components/entrance/cinematic-entrance";
import { Menu, X, Play, Pause, MapPin, CalendarPlus, Mail, Heart } from "lucide-react";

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

/* shared live values, written by the engine loop in WeddingCard and read by the shader canvases */
const live = { energy: 0 };

/* ---------- WebGL: shared shader plumbing ---------- */
const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform float e;uniform vec4 p;
float h(vec2 u){return fract(sin(dot(u,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 u){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nz(u);u*=2.03;a*=.5;}return s;}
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

function ShaderCanvas({ frag, className = "", style, interactive = false, dprMax = 1.5 }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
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

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0, visible = true, ripple = [0, 0, -100];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, dprMax);
      canvas.width = Math.max(1, canvas.offsetWidth * dpr);
      canvas.height = Math.max(1, canvas.offsetHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = () => {
      const t = (performance.now() - t0) / 1000;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, t);
      gl.uniform1f(uE, live.energy);
      gl.uniform4f(uP, ripple[0], ripple[1], ripple[2], 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible) raf = requestAnimationFrame(draw);
    };
    const touch = (ev) => {
      const b = canvas.getBoundingClientRect();
      ripple = [(ev.clientX - b.left) / b.width, 1 - (ev.clientY - b.top) / b.height, (performance.now() - t0) / 1000];
      if (ev.type === "pointerdown") navigator.vibrate?.(8);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    if (interactive) {
      canvas.addEventListener("pointerdown", touch);
      canvas.addEventListener("pointermove", touch);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", touch);
      canvas.removeEventListener("pointermove", touch);
    };
  }, [frag, interactive, dprMax]);

  return <canvas ref={ref} aria-hidden style={style} className={`${className} ${failed ? "hidden" : ""}`} />;
}

/* ---------- floating dust lit by the sun (or twinkling stars at night) ---------- */
function Motes({ variant = "dust", count = 46 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), r: 1 + Math.random() * 3, ph: Math.random() * 6.28, s: 0.6 + Math.random() * 1.6,
    }));
    let raf = 0, visible = true, last = performance.now(), W = 0, H = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = c.width = c.offsetWidth * dpr;
      H = c.height = c.offsetHeight * dpr;
    };
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const p of P) {
        let a, rad;
        if (variant === "stars") {
          a = 0.25 + 0.75 * Math.abs(Math.sin(t * p.s * 0.8 + p.ph));
          rad = (0.5 + p.z * 1.1) * (W / 900 + 0.6);
        } else {
          p.x += dt * (0.012 + 0.02 * p.z) * (1 + 0.6 * Math.sin(t * 0.3 + p.ph));
          p.y += dt * (-0.004 + Math.sin(t * 0.5 + p.ph) * 0.006);
          if (p.x > 1.05) p.x = -0.05;
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
          a = (0.12 + 0.38 * p.z) * (0.6 + 0.4 * Math.sin(t * 1.2 + p.ph));
          rad = p.r * (0.6 + p.z) * (W / 900 + 0.6);
        }
        const x = p.x * W, y = p.y * H;
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad * 2);
        g.addColorStop(0, `rgba(255,244,214,${a})`);
        g.addColorStop(1, "rgba(255,244,214,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, rad * 2, 0, 6.2832);
        ctx.fill();
      }
      if (!still && visible) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    resize();
    io.observe(c);
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [variant, count]);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -5 }} />;
}

/* ---------- photo background: scroll depth + pointer/gyro parallax, readable tint, gradient fallback ---------- */
function Bg({ src, tone, fallback, zoom = false }) {
  const wrap = useRef(null);
  const layer = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const host = wrap.current?.parentElement;
      if (!host || !layer.current) return;
      const b = host.getBoundingClientRect();
      if (b.bottom < -100 || b.top > window.innerHeight + 100) return;
      const k = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const dx = zoom ? 22 : 10, dy = zoom ? 12 : 6;
      layer.current.style.transform = `translate3d(calc(var(--mx,0)*-${dx}px),calc(${(k * -48).toFixed(1)}px + var(--my,0)*-${dy}px),0) scale(1.14)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [zoom]);
  return (
    <div ref={wrap} aria-hidden className="absolute inset-0 -z-10" style={{ background: fallback }}>
      <div ref={layer} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.14)" }}>
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${zoom ? "kenburns" : ""}`}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>
      <div className="absolute inset-0" style={{ background: tone }} />
    </div>
  );
}

function Section({ id, img, tone, fallback, zoom, motes, rays, caustics, className = "", children }) {
  return (
    <section id={id} className={`relative isolate overflow-hidden ${className}`}>
      <Bg src={img} tone={tone} fallback={fallback} zoom={zoom} />
      {caustics && (
        <ShaderCanvas frag={CAUSTICS} dprMax={1} className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-70" style={{ zIndex: -6 }} />
      )}
      {rays && <div aria-hidden className="rays" style={{ zIndex: -5 }} />}
      {motes && <Motes variant={motes} count={motes === "stars" ? 90 : 46} />}
      {children}
    </section>
  );
}

/* ---------- seal: monogram writes itself, venue coordinates type out ---------- */
function Coordinates({ className = "" }) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setText(COORDS);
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

/* ---------- frosted-glass card that tilts toward the pointer with a moving glare ---------- */
function Tilt({ children, className = "" }) {
  const move = (e) => {
    const el = e.currentTarget;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  return (
    <div onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = "")} className={`glass glare ${className}`}>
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
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
      {units.map(([label, value, max]) => (
        <div key={label} className="glass relative aspect-square overflow-hidden rounded-full">
          <div className="absolute inset-x-0 bottom-0 transition-all duration-700" style={{ height: `${Math.min(100, (value / max) * 100)}%` }}>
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

/* ---------- floating note: opens a short invitation message ---------- */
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
    confetti({ particleCount: 60, spread: 70, origin: { x: 0.1, y: 0.95 }, gravity: -0.35, ticks: 260, scalar: 1.1, shapes: ["circle"], colors: ["#FFFFFF", "#DDF4F2", "#9ADBD6"] });
  };
  return (
    <>
      <button onClick={pop} aria-label="Read a note from Sachin and Sruthy" className="glass float fixed left-3 bottom-5 z-40 w-14 h-14 rounded-full grid place-items-center">
        <Mail className="w-6 h-6" />
      </button>
      {open && (
        <div role="dialog" aria-label="A note from Sachin and Sruthy" onClick={() => setOpen(false)} className="fixed inset-0 z-[90] grid place-items-center p-5 bg-[#06242E]/65 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="unroll glass arch max-w-sm w-full px-8 pt-16 pb-10 text-center">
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
  const [quote, setQuote] = useState(0);
  const [wish, setWish] = useState(false);
  const [scroll, setScroll] = useState(0);
  const audio = useRef(null);
  const root = useRef(null);
  const analyser = useRef(null);
  const actx = useRef(null);
  const aim = useRef({ x: 0, y: 0 });

  const burst = (y = 0.6) => confetti({ particleCount: 130, spread: 110, origin: { y }, colors: GOLD });

  /* music drives the light: an analyser feeds sun glitter, caustics and the light rays */
  const initAudio = () => {
    try {
      if (analyser.current || !audio.current) return;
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
    burst();
    askMotion();
    initAudio();
    audio.current?.play().catch(() => setPlaying(false));
  };

  useEffect(() => {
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

  useEffect(() => {
    const id = setInterval(() => setQuote((q) => (q + 1) % BLESSINGS.length), 5000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* engine loop: smooths pointer / phone-tilt input into --mx --my, and music energy into --beat */
  useEffect(() => {
    const el = root.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bins = new Uint8Array(64);
    let raf = 0, sx = 0, sy = 0, shownBeat = 0;
    const onMove = (e) => {
      aim.current.x = e.clientX / window.innerWidth - 0.5;
      aim.current.y = e.clientY / window.innerHeight - 0.5;
    };
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      aim.current.x = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
      aim.current.y = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
    };
    const loop = () => {
      sx += (aim.current.x - sx) * 0.06;
      sy += (aim.current.y - sy) * 0.06;
      el.style.setProperty("--mx", sx.toFixed(3));
      el.style.setProperty("--my", sy.toFixed(3));
      let en = 0;
      if (analyser.current) {
        analyser.current.getByteFrequencyData(bins);
        let s = 0;
        for (let i = 0; i < 8; i++) s += bins[i];
        en = s / 8 / 255;
      }
      live.energy += (en - live.energy) * 0.2;
      if (Math.abs(live.energy - shownBeat) > 0.01) {
        shownBeat = live.energy;
        el.style.setProperty("--beat", shownBeat.toFixed(2));
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    if (!still) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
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
    const stop = () => setTouring(false);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, [touring]);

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
  const focus = (delay = 0) => ({
    className: gate === "open" ? "focus-in" : "opacity-0",
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <div ref={root} className="shore min-h-screen overflow-x-hidden text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap');
        html{scroll-behavior:smooth}
        .shore{font-family:'Cormorant Garamond',serif;font-size:clamp(1.05rem,1vw + .85rem,1.25rem);background:#06242E}
        .display{font-family:'Cinzel Decorative',serif}
        .shadow-t{text-shadow:0 2px 18px rgba(0,0,0,.5)}
        .foil{background:linear-gradient(100deg,#C9A25A 20%,#FFF1C9 40%,#E0BC6E 55%,#C9A25A 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:foil 6s linear infinite}
        @keyframes foil{to{background-position:-250% 0}}
        .glass{position:relative;background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.32);box-shadow:0 30px 60px -30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);transition:transform .2s;color:#fff}
        .glare::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.35),transparent 45%);mix-blend-mode:soft-light}
        .arch{border-radius:999px 999px 24px 24px}
        .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.6rem;border-radius:99px;background:linear-gradient(110deg,#A9803A,#E8C887,#A9803A);color:#2a1d05;font-weight:700;box-shadow:0 10px 25px -10px rgba(0,0,0,.6);transition:transform .2s}
        .btn:hover{transform:translateY(-3px)}
        .music{box-shadow:0 10px 25px -10px rgba(0,0,0,.6),0 0 calc(var(--beat,0)*46px) calc(var(--beat,0)*10px) rgba(255,226,150,.7)}
        button:focus-visible,a:focus-visible{outline:3px solid #9ADBD6;outline-offset:3px}
        .kenburns{animation:kb 28s ease-in-out infinite alternate}
        @keyframes kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.08) translate(-1.5%,-1%)}}
        .rays{position:absolute;inset:-20% -10% 30% -10%;pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 7%,rgba(255,236,190,.22) 9%,transparent 13% 20%);filter:blur(14px);mix-blend-mode:screen;-webkit-mask-image:linear-gradient(to bottom,#000,transparent 75%);mask-image:linear-gradient(to bottom,#000,transparent 75%);opacity:calc(.5 + var(--beat,0)*.9);animation:rays 16s ease-in-out infinite alternate}
        @keyframes rays{from{transform:translateX(-3%) skewX(-2deg)}to{transform:translateX(3%) skewX(2deg)}}
        .grain{position:fixed;inset:-50%;z-index:35;pointer-events:none;opacity:.08;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");animation:grain 1s steps(6) infinite}
        @keyframes grain{0%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-5%)}60%{transform:translate(-6%,-2%)}80%{transform:translate(5%,4%)}100%{transform:translate(0,0)}}
        .vignette{position:fixed;inset:0;z-index:34;pointer-events:none;box-shadow:inset 0 0 180px rgba(0,0,0,.4)}
        .focus-in{animation:focus 2.4s cubic-bezier(.2,.7,.2,1) both}
        @keyframes focus{from{filter:blur(18px);opacity:0;letter-spacing:.22em;transform:scale(1.06)}}
        .draw{fill:rgba(247,231,190,0);stroke:#F7E7BE;stroke-width:1.4;stroke-dasharray:600;stroke-dashoffset:600;animation:draw 3.2s .4s ease forwards}
        @keyframes draw{70%{fill:rgba(247,231,190,0)}to{stroke-dashoffset:0;fill:#F7E7BE}}
        .wave-run{animation:wave 8s linear infinite}
        @keyframes wave{to{transform:translateX(-50%)}}
        .reveal{opacity:0;transform:translateY(30px) scale(.97);filter:blur(6px);transition:opacity 1s,transform 1s cubic-bezier(.2,.7,.2,1),filter 1s}
        .reveal.in{opacity:1;transform:none;filter:none}
        .rise{animation:rise 1s ease both}
        @keyframes rise{from{opacity:0;filter:blur(8px);transform:translateY(14px)}}
        .unroll{animation:unroll .7s cubic-bezier(.2,.8,.2,1) both}
        @keyframes unroll{from{opacity:0;transform:scale(.7) rotate(-6deg)}}
        .float{animation:float 6s ease-in-out infinite}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .heartbeat{animation:beat 1.4s ease-in-out infinite}
        @keyframes beat{15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}}
        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal{opacity:1;transform:none;filter:none}.draw{stroke-dashoffset:0;fill:#F7E7BE}.focus-in{opacity:1}.grain{display:none}}
      `}</style>

      <audio
        ref={audio}
        src="/music.mp3"
        loop
        onPlay={() => { setPlaying(true); actx.current?.resume?.(); }}
        onPause={() => setPlaying(false)}
      />

      {gate !== "open" && <CinematicEntrance onStart={startShow} onComplete={() => setGate("open")} />}
      <Note />

      {/* film grain and lens vignette over the whole page */}
      <div aria-hidden className="grain" />
      <div aria-hidden className="vignette" />

      {/* scroll progress along the tide line */}
      <div className="fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none">
        <div className="h-full bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]" style={{ width: `${scroll * 100}%` }} />
      </div>

      <nav className="fixed top-4 right-4 lg:right-1/2 lg:translate-x-1/2 z-40">
        <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="lg:hidden glass rounded-full p-3">
          {menu ? <X /> : <Menu />}
        </button>
        <div className={`${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-4 lg:gap-7 glass rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap`}>
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="font-bold hover:text-[#F7E7BE]">{label}</a>
          ))}
          <button onClick={() => { setMenu(false); setTouring(!touring); }} className="italic text-[#9ADBD6] font-bold">
            {touring ? "Stop tour" : "Take the tour"}
          </button>
        </div>
      </nav>

      <button onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"} className="btn music fixed bottom-5 right-5 z-40 !p-4">
        {playing ? <Pause /> : <Play />}
      </button>

      {/* 1 · hero: invitation over the beach photo, no photo frame */}
      <Section
        id="hero"
        img="/image1.jpg"
        zoom
        motes="dust"
        rays
        fallback="linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99)"
        tone="linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.2) 45%,rgba(6,36,46,.55))"
        className="min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-28 pb-[32svh]"
      >
        <div className="relative z-10 flex flex-col items-center w-full max-w-3xl">
          <Coordinates className="mb-8" />
          <p {...focus(200)} className={`${focus(200).className} italic text-lg sm:text-xl shadow-t`}>In God&apos;s eternal grace and love</p>
          <h1 {...focus(500)} className={`${focus(500).className} display foil text-[clamp(2.4rem,9vw,5.5rem)] leading-tight my-4 drop-shadow-[0_4px_24px_rgba(0,0,0,.5)]`}>
            Sachin &amp; Sruthy
          </h1>
          <p {...focus(900)} className={`${focus(900).className} text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t`}>
            Together with our families, we joyfully invite you to witness our marriage and share in our happiness.
          </p>
          <p {...focus(1300)} className={`${focus(1300).className} mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t`}>
            Monday, 18 January 2027 · 11:00 AM
            <span className="block text-base sm:text-lg text-white/90 italic">{VENUE}</span>
          </p>
        </div>
        <ShaderCanvas frag={OCEAN} interactive className="absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]" />
      </Section>

      {/* 2 · blessings */}
      <Section
        img="/image2.jpg"
        fallback="linear-gradient(to bottom,#1C8C99,#0A3A4A)"
        tone="linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))"
        className="text-center px-6 py-16 min-h-[16rem] grid place-items-center"
      >
        <blockquote key={quote} className="rise max-w-2xl mx-auto">
          <p className="italic text-2xl sm:text-3xl shadow-t">“{BLESSINGS[quote][0]}”</p>
          <footer className="mt-3 text-[#F7E7BE]">{BLESSINGS[quote][1]}</footer>
        </blockquote>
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
        <Reveal delay={150}><Countdown /></Reveal>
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
            <Reveal key={title} delay={i * 180}>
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
            <Reveal key={f.name} delay={i * 180}>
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
          <Reveal delay={150}>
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
  );
}