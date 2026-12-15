(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/entrance/cinematic-entrance.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CinematicEntrance",
    ()=>CinematicEntrance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
const UNTYING_MS = 1300;
const OPENING_MS = 2800;
const FADE_MS = 800;
/* ---------- WebGL shoreline: translucent water, lace foam, wet sand, sun glitter ---------- */ const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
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
}`;
function Shore() {
    _s();
    var _s1 = __turbopack_context__.k.signature();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(_s1({
        "Shore.useEffect": ()=>{
            _s1();
            const canvas = ref.current;
            if (!canvas) return;
            const gl = canvas.getContext('webgl', {
                premultipliedAlpha: true,
                antialias: false
            });
            if (!gl) {
                canvas.style.display = 'none';
                return;
            }
            const mk = {
                "Shore.useEffect.mk": (type, src)=>{
                    const s = gl.createShader(type);
                    gl.shaderSource(s, src);
                    gl.compileShader(s);
                    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
                }
            }["Shore.useEffect.mk"];
            const vs = mk(gl.VERTEX_SHADER, VERT);
            const fs = mk(gl.FRAGMENT_SHADER, FRAG);
            const prog = gl.createProgram();
            if (!vs || !fs) {
                canvas.style.display = 'none';
                return;
            }
            gl.attachShader(prog, vs);
            gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
                canvas.style.display = 'none';
                return;
            }
            gl.useProgram(prog);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
                -1,
                -1,
                3,
                -1,
                -1,
                3
            ]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, 'a');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            const uR = gl.getUniformLocation(prog, 'r');
            const uT = gl.getUniformLocation(prog, 't');
            const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const t0 = performance.now();
            let raf = 0;
            const resize = {
                "Shore.useEffect.resize": ()=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
                    canvas.width = Math.max(1, canvas.offsetWidth * dpr);
                    canvas.height = Math.max(1, canvas.offsetHeight * dpr);
                    gl.viewport(0, 0, canvas.width, canvas.height);
                }
            }["Shore.useEffect.resize"];
            const draw = {
                "Shore.useEffect.draw": ()=>{
                    gl.uniform2f(uR, canvas.width, canvas.height);
                    gl.uniform1f(uT, (performance.now() - t0) / 1000);
                    gl.clearColor(0, 0, 0, 0);
                    gl.clear(gl.COLOR_BUFFER_BIT);
                    gl.drawArrays(gl.TRIANGLES, 0, 3);
                    if (!still) raf = requestAnimationFrame(draw);
                }
            }["Shore.useEffect.draw"];
            resize();
            draw();
            window.addEventListener('resize', resize);
            return ({
                "Shore.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener('resize', resize);
                }
            })["Shore.useEffect"];
        }
    }["Shore.useEffect"], "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", true), []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        className: "ce-shore"
    }, void 0, false, {
        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
        lineNumber: 120,
        columnNumber: 10
    }, this);
}
_s(Shore, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Shore;
/* ---------- sunlit dust drifting through the air ---------- */ function Dust() {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Dust.useEffect": ()=>{
            const c = ref.current;
            const ctx = c?.getContext('2d');
            if (!c || !ctx) return;
            const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const P = Array.from({
                length: 44
            }, {
                "Dust.useEffect.P": ()=>({
                        x: Math.random(),
                        y: Math.random(),
                        z: Math.random(),
                        r: 1 + Math.random() * 3,
                        ph: Math.random() * 6.28
                    })
            }["Dust.useEffect.P"]);
            let raf = 0;
            let last = performance.now();
            let W = 0;
            let H = 0;
            const resize = {
                "Dust.useEffect.resize": ()=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
                    W = c.width = c.offsetWidth * dpr;
                    H = c.height = c.offsetHeight * dpr;
                }
            }["Dust.useEffect.resize"];
            const draw = {
                "Dust.useEffect.draw": (now)=>{
                    const dt = Math.min(0.05, (now - last) / 1000);
                    last = now;
                    const t = now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    ctx.globalCompositeOperation = 'lighter';
                    for (const p of P){
                        p.x += dt * (0.012 + 0.02 * p.z) * (1 + 0.6 * Math.sin(t * 0.3 + p.ph));
                        p.y += dt * Math.sin(t * 0.5 + p.ph) * 0.006;
                        if (p.x > 1.05) p.x = -0.05;
                        if (p.y < -0.05) p.y = 1.05;
                        if (p.y > 1.05) p.y = -0.05;
                        const a = (0.12 + 0.38 * p.z) * (0.6 + 0.4 * Math.sin(t * 1.2 + p.ph));
                        const rad = p.r * (0.6 + p.z) * (W / 900 + 0.6);
                        const x = p.x * W;
                        const y = p.y * H;
                        const g = ctx.createRadialGradient(x, y, 0, x, y, rad * 2);
                        g.addColorStop(0, `rgba(255,244,214,${a})`);
                        g.addColorStop(1, 'rgba(255,244,214,0)');
                        ctx.fillStyle = g;
                        ctx.beginPath();
                        ctx.arc(x, y, rad * 2, 0, 6.2832);
                        ctx.fill();
                    }
                    if (!still) raf = requestAnimationFrame(draw);
                }
            }["Dust.useEffect.draw"];
            resize();
            raf = requestAnimationFrame(draw);
            window.addEventListener('resize', resize);
            return ({
                "Dust.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener('resize', resize);
                }
            })["Dust.useEffect"];
        }
    }["Dust.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        className: "ce-dust"
    }, void 0, false, {
        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
        lineNumber: 177,
        columnNumber: 10
    }, this);
}
_s1(Dust, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c1 = Dust;
/* ---------- natural-fibre rope: base strand, twist stripes, highlight ---------- */ function Rope({ d, w = 7 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: d,
                fill: "none",
                stroke: "#B99B67",
                strokeWidth: w,
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: d,
                fill: "none",
                stroke: "#6F5530",
                strokeWidth: w,
                strokeDasharray: "2 4.2",
                opacity: ".55"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: d,
                fill: "none",
                stroke: "#F0E0B4",
                strokeWidth: 1.6,
                strokeDasharray: "1.6 5",
                opacity: ".7",
                transform: "translate(-1.4 -1.6)"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_c2 = Rope;
function CinematicEntrance({ onStart, onComplete }) {
    _s2();
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('card');
    const started = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const completeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onComplete);
    const startRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onStart);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const twine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicEntrance.useEffect": ()=>{
            completeRef.current = onComplete;
            startRef.current = onStart;
        }
    }["CinematicEntrance.useEffect"], [
        onComplete,
        onStart
    ]);
    /* lock page scroll while the entrance is up */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicEntrance.useEffect": ()=>{
            const prev = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return ({
                "CinematicEntrance.useEffect": ()=>{
                    document.body.style.overflow = prev;
                }
            })["CinematicEntrance.useEffect"];
        }
    }["CinematicEntrance.useEffect"], []);
    /* untying -> opening -> fade -> main page */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicEntrance.useEffect": ()=>{
            const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.4 : 1;
            const go = {
                "CinematicEntrance.useEffect.go": (ms, fn)=>{
                    const id = window.setTimeout(fn, ms * calm);
                    return ({
                        "CinematicEntrance.useEffect.go": ()=>window.clearTimeout(id)
                    })["CinematicEntrance.useEffect.go"];
                }
            }["CinematicEntrance.useEffect.go"];
            if (stage === 'untying') return go(UNTYING_MS, {
                "CinematicEntrance.useEffect": ()=>setStage('opening')
            }["CinematicEntrance.useEffect"]);
            if (stage === 'opening') return go(OPENING_MS, {
                "CinematicEntrance.useEffect": ()=>setStage('fade')
            }["CinematicEntrance.useEffect"]);
            if (stage === 'fade') return go(FADE_MS, {
                "CinematicEntrance.useEffect": ()=>completeRef.current?.()
            }["CinematicEntrance.useEffect"]);
        }
    }["CinematicEntrance.useEffect"], [
        stage
    ]);
    /* the card tilts toward the pointer (or the phone's tilt) */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicEntrance.useEffect": ()=>{
            const el = root.current;
            if (!el) return;
            const set = {
                "CinematicEntrance.useEffect.set": (x, y)=>{
                    el.style.setProperty('--tx', x.toFixed(3));
                    el.style.setProperty('--ty', y.toFixed(3));
                }
            }["CinematicEntrance.useEffect.set"];
            const move = {
                "CinematicEntrance.useEffect.move": (e)=>set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5)
            }["CinematicEntrance.useEffect.move"];
            const tilt = {
                "CinematicEntrance.useEffect.tilt": (e)=>{
                    if (e.gamma == null || e.beta == null) return;
                    set(Math.max(-0.5, Math.min(0.5, e.gamma / 45)), Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60)));
                }
            }["CinematicEntrance.useEffect.tilt"];
            window.addEventListener('pointermove', move, {
                passive: true
            });
            window.addEventListener('deviceorientation', tilt);
            return ({
                "CinematicEntrance.useEffect": ()=>{
                    window.removeEventListener('pointermove', move);
                    window.removeEventListener('deviceorientation', tilt);
                }
            })["CinematicEntrance.useEffect"];
        }
    }["CinematicEntrance.useEffect"], []);
    const begin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CinematicEntrance.useCallback[begin]": ()=>{
            if (started.current) return;
            started.current = true;
            startRef.current?.();
            navigator.vibrate?.(18);
        }
    }["CinematicEntrance.useCallback[begin]"], []);
    const untie = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CinematicEntrance.useCallback[untie]": ()=>{
            if (stage !== 'card') return;
            begin();
            setStage('untying');
        }
    }["CinematicEntrance.useCallback[untie]"], [
        begin,
        stage
    ]);
    /* tap the knot, or pull it away from the card */ const down = (e)=>{
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {
            x: e.clientX,
            y: e.clientY,
            moved: false
        };
    };
    const move = (e)=>{
        const d = drag.current;
        if (!d) return;
        const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y);
        if (dist > 6) d.moved = true;
        twine.current?.style.setProperty('--pull', Math.min(1, dist / 110).toFixed(3));
    };
    const up = (e)=>{
        const d = drag.current;
        drag.current = null;
        if (!d) return;
        const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y);
        if (!d.moved || dist > 70) untie();
        else twine.current?.style.setProperty('--pull', '0');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Wedding invitation of Sachin and Sruthy",
        "data-stage": stage,
        className: "ce",
        style: {
            transitionDuration: `${FADE_MS}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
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
        @media (prefers-reduced-motion:reduce){.ce *{animation:none!important}.ce-tilt{opacity:1}.hint{opacity:.95}.rk{opacity:1}.draw{stroke-dashoffset:0;fill:#b8903b}}
      `
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 291,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/image1.jpg",
                alt: "",
                className: "ce-photo",
                onError: (e)=>e.currentTarget.style.display = 'none'
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 355,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-tone"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 356,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-sun"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Dust, {}, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Shore, {}, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 359,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-vig"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 360,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ce-tilt",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ce-shadow"
                            }, void 0, false, {
                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                lineNumber: 364,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ce-book",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "inside paper",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rk italic text-[1.05rem]",
                                                style: {
                                                    animationDelay: '300ms'
                                                },
                                                children: "In God's eternal grace and love"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 368,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "rk display foil",
                                                style: {
                                                    animationDelay: '700ms',
                                                    fontSize: 'clamp(1.8rem,7vw,2.8rem)',
                                                    lineHeight: 1.15
                                                },
                                                children: "Sachin & Sruthy"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 369,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rk",
                                                style: {
                                                    animationDelay: '1100ms',
                                                    fontSize: '1.15rem'
                                                },
                                                children: "joyfully invite you to their wedding"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 372,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rk font-bold",
                                                style: {
                                                    animationDelay: '1500ms',
                                                    fontSize: '1.2rem'
                                                },
                                                children: "Monday, 18 January 2027"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 373,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rk italic",
                                                style: {
                                                    animationDelay: '1700ms'
                                                },
                                                children: "Changanacherry, Kerala"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 374,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                        lineNumber: 367,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "face paper",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "frame"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 380,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex h-full flex-col items-center text-center",
                                                        style: {
                                                            padding: '13% 8% 0'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "italic",
                                                                style: {
                                                                    fontSize: 'clamp(1rem,3.6vw,1.2rem)'
                                                                },
                                                                children: "You are warmly invited"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 382,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 220 64",
                                                                className: "mt-3 w-[62%]",
                                                                role: "img",
                                                                "aria-label": "S and S monogram",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                                    x: "110",
                                                                    y: "50",
                                                                    textAnchor: "middle",
                                                                    className: "draw display",
                                                                    fontSize: "46",
                                                                    children: "S & S"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                    lineNumber: 384,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 383,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 tracking-[0.3em]",
                                                                style: {
                                                                    fontSize: 'clamp(.8rem,3vw,1rem)'
                                                                },
                                                                children: "18 · 01 · 2027"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 386,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 381,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "glare"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 388,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 379,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "face back paper"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 390,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                        lineNumber: 378,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: twine,
                                        className: "twine",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rope"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 395,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "bow",
                                                viewBox: "0 0 160 96",
                                                "aria-hidden": true,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        className: "loop",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 52 4, 6 12, 14 44 C 20 72, 60 64, 80 46"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 108 4, 154 12, 146 44 C 140 72, 100 64, 80 46"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 399,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 397,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        className: "tail",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 72 66, 58 80, 44 90",
                                                                w: 6
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 402,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 90 68, 106 80, 120 90",
                                                                w: 6
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 403,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                                        cx: "80",
                                                        cy: "46",
                                                        rx: "9.5",
                                                        ry: "8.5",
                                                        fill: "#A98A58",
                                                        stroke: "#6F5530",
                                                        strokeWidth: "1.2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 405,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                                        cx: "77",
                                                        cy: "43",
                                                        rx: "4",
                                                        ry: "3",
                                                        fill: "#E9D6A8",
                                                        opacity: ".6"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 406,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 396,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "knot",
                                                "aria-label": "Untie the twine to open the invitation",
                                                onPointerDown: down,
                                                onPointerMove: move,
                                                onPointerUp: up,
                                                onPointerCancel: ()=>{
                                                    drag.current = null;
                                                    twine.current?.style.setProperty('--pull', '0');
                                                },
                                                onClick: (e)=>{
                                                    if (e.detail === 0) untie();
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 408,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                        lineNumber: 394,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                lineNumber: 365,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                        lineNumber: 363,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint",
                        children: "Tap the twine, or pull it away, to open"
                    }, void 0, false, {
                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                        lineNumber: 427,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 362,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
        lineNumber: 282,
        columnNumber: 5
    }, this);
}
_s2(CinematicEntrance, "ulBk4tNalfbmLdIvZPT4sZLGFRU=");
_c3 = CinematicEntrance;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Shore");
__turbopack_context__.k.register(_c1, "Dust");
__turbopack_context__.k.register(_c2, "Rope");
__turbopack_context__.k.register(_c3, "CinematicEntrance");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/wedding-card.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WeddingCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/canvas-confetti/dist/confetti.module.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/entrance/cinematic-entrance.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs [app-client] (ecmascript) <export default as CalendarPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature(), _s11 = __turbopack_context__.k.signature(), _s12 = __turbopack_context__.k.signature(), _s13 = __turbopack_context__.k.signature(), _s14 = __turbopack_context__.k.signature(), _s15 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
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
*/ const WEDDING = new Date("2027-01-18T11:00:00+05:30").getTime();
const VENUE = "St. Mary's Metropolitan Church, Changanacherry, Kerala";
const MAP_Q = encodeURIComponent("St. Mary's Metropolitan Church Changanacherry");
const GOLD = [
    "#E8C887",
    "#F7E7BE",
    "#FFFFFF",
    "#9ADBD6"
];
const COORDS = "9.4417° N  76.5400° E";
const SECTIONS = [
    [
        "hero",
        "Welcome"
    ],
    [
        "countdown",
        "Countdown"
    ],
    [
        "details",
        "Ceremony"
    ],
    [
        "families",
        "Families"
    ],
    [
        "location",
        "Venue"
    ]
];
const BLESSINGS = [
    [
        "Love is patient, love is kind.",
        "1 Corinthians 13:4"
    ],
    [
        "Therefore what God has joined together, let no one separate.",
        "Mark 10:9"
    ],
    [
        "Above all, love each other deeply.",
        "1 Peter 4:8"
    ],
    [
        "May your two hearts become one home.",
        "A prayer for the couple"
    ]
];
const FAMILIES = [
    {
        side: "The groom",
        name: "Sachin Antony",
        line: "Son of Mr. Antony E.S. and Mrs. Roasamma Antony (Jancy)",
        siblings: "Brother: Sajan Antony"
    },
    {
        side: "The bride",
        name: "Sruthy Abraham",
        line: "Daughter of Mr. Raju Antony and Mrs. Sophyamma Raju",
        siblings: "Brothers: Saiju Abraham and Sooraj Abraham"
    }
];
/* ---------- shared runtime state (module level, so nothing re-renders) ---------- */ const perf = {
    low: false
};
const live = {
    energy: 0,
    beat: 0
};
const layers = new Set(); // parallax photo layers, moved by the engine
const beatEls = new Set(); // elements that glow with the music
const graph = {
    ctx: null,
    an: null
}; // Web Audio analyser
const Fx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(false); // true once the page's heavy effects may start
const useIso = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
const reducedMotion = ()=>("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    } catch  {}
}
/* ---------- eased scroller and guided tour ---------- */ let tween = null;
let tourRun = 0;
const sleep = (ms)=>new Promise((r)=>setTimeout(r, ms));
const cancelTween = ()=>{
    tween?.cancel();
    tween = null;
};
function scrollToY(y, duration = 1500) {
    return new Promise((resolve)=>{
        cancelTween();
        const from = window.scrollY;
        const dist = y - from;
        if (Math.abs(dist) < 2 || reducedMotion()) {
            window.scrollTo({
                top: y,
                left: 0,
                behavior: "instant"
            });
            return resolve(true);
        }
        const t0 = performance.now();
        const ease = (t)=>t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
        let id = 0;
        const step = (now)=>{
            const k = Math.min(1, (now - t0) / duration);
            window.scrollTo({
                top: from + dist * ease(k),
                left: 0,
                behavior: "instant"
            });
            if (k < 1) id = requestAnimationFrame(step);
            else {
                tween = null;
                resolve(true);
            }
        };
        tween = {
            cancel: ()=>{
                cancelAnimationFrame(id);
                resolve(false);
            }
        };
        id = requestAnimationFrame(step);
    });
}
const sectionY = (id)=>{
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
    for (const [sid] of SECTIONS){
        if (id !== tourRun) return;
        const y = sectionY(sid);
        if (y == null) continue;
        const dist = Math.abs(y - window.scrollY);
        const ok = await scrollToY(y, Math.min(2800, 1200 + dist / window.innerHeight * 450));
        if (!ok || id !== tourRun) return;
        await sleep(2800);
    }
    if (id === tourRun) window.dispatchEvent(new Event("tour-stop"));
}
/* ---------- WebGL shaders (3-octave noise, cheap hash, no sine) ---------- */ const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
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
/* shoreline: water washes in and out, lace foam, wet sand, sun glitter that reacts to music and scroll speed */ const OCEAN = HEAD + `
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
/* underwater light: ridged-noise caustics */ const CAUSTICS = HEAD + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  vec2 q=vec2(uv.x*asp,uv.y)*3.;
  vec2 w=q+vec2(nz(q*1.3+t*.2),nz(q*1.3-t*.17))*1.2;
  float a=1.-abs(2.*fbm(w*1.1+vec2(t*.12,-t*.1))-1.);
  float b=1.-abs(2.*fbm(w*1.9-vec2(t*.15,t*.1)+7.)-1.);
  float c=(pow(a,7.)+pow(b,9.)*.8)*(.55+e*.9);
  gl_FragColor=vec4(vec3(.75,1.,.95)*c,c*.9);
}`;
/* renders at a fraction of CSS size (water is soft), adapts to frame rate, pauses offscreen */ function ShaderCanvas({ frag, className = "", style, interactive = false, scale = 0.7, fps = 60, heavy = false }) {
    _s();
    var _s1 = __turbopack_context__.k.signature();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(_s1({
        "ShaderCanvas.useEffect": ()=>{
            _s1();
            const canvas = ref.current;
            if (heavy && perf.low) return setFailed(true);
            const gl = canvas.getContext("webgl", {
                premultipliedAlpha: true,
                antialias: false,
                alpha: true,
                depth: false,
                stencil: false
            });
            if (!gl) return setFailed(true);
            const mk = {
                "ShaderCanvas.useEffect.mk": (type, src)=>{
                    const s = gl.createShader(type);
                    gl.shaderSource(s, src);
                    gl.compileShader(s);
                    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
                }
            }["ShaderCanvas.useEffect.mk"];
            const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, frag);
            if (!vs || !fs) return setFailed(true);
            const prog = gl.createProgram();
            gl.attachShader(prog, vs);
            gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setFailed(true);
            gl.useProgram(prog);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
                -1,
                -1,
                3,
                -1,
                -1,
                3
            ]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, "a");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            const U = {
                "ShaderCanvas.useEffect.U": (n)=>gl.getUniformLocation(prog, n)
            }["ShaderCanvas.useEffect.U"];
            const uR = U("r"), uT = U("t"), uE = U("e"), uP = U("p");
            const still = reducedMotion();
            const base = perf.low ? Math.min(scale, 0.45) : scale;
            const minDt = 1000 / fps;
            const t0 = performance.now();
            let sc = base, raf = 0, visible = true, dead = false, last = 0, acc = 0, n = 0, ripple = [
                0,
                0,
                -100
            ];
            const resize = {
                "ShaderCanvas.useEffect.resize": ()=>{
                    const w = Math.max(2, Math.round(canvas.clientWidth * sc));
                    const h = Math.max(2, Math.round(canvas.clientHeight * sc));
                    if (canvas.width !== w || canvas.height !== h) {
                        canvas.width = w;
                        canvas.height = h;
                        gl.viewport(0, 0, w, h);
                    }
                }
            }["ShaderCanvas.useEffect.resize"];
            const draw = {
                "ShaderCanvas.useEffect.draw": (now)=>{
                    raf = 0;
                    if (dead || !visible) return;
                    if (now - last < minDt - 1) {
                        raf = requestAnimationFrame(draw);
                        return;
                    }
                    const dt = now - last;
                    last = now;
                    if (heavy && perf.low) {
                        canvas.style.display = "none";
                        return;
                    }
                    if (dt < 200) {
                        acc += dt;
                        if (++n >= 40) {
                            const avg = acc / n;
                            acc = 0;
                            n = 0;
                            if (avg > Math.max(24, minDt * 1.5) && sc > 0.3) {
                                sc = Math.max(0.3, sc * 0.8);
                                resize();
                            } else if (avg < 14 && sc < base) {
                                sc = Math.min(base, sc * 1.12);
                                resize();
                            }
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
                }
            }["ShaderCanvas.useEffect.draw"];
            const touch = {
                "ShaderCanvas.useEffect.touch": (ev)=>{
                    const b = canvas.getBoundingClientRect();
                    ripple = [
                        (ev.clientX - b.left) / b.width,
                        1 - (ev.clientY - b.top) / b.height,
                        (performance.now() - t0) / 1000
                    ];
                    if (ev.type === "pointerdown") navigator.vibrate?.(8);
                }
            }["ShaderCanvas.useEffect.touch"];
            const io = new IntersectionObserver({
                "ShaderCanvas.useEffect": ([en])=>{
                    visible = en.isIntersecting;
                    cancelAnimationFrame(raf);
                    raf = 0;
                    if (visible) {
                        last = performance.now();
                        raf = requestAnimationFrame(draw);
                    }
                }
            }["ShaderCanvas.useEffect"], {
                rootMargin: "120px"
            });
            const ro = new ResizeObserver(resize);
            const lost = {
                "ShaderCanvas.useEffect.lost": (ev)=>{
                    ev.preventDefault();
                    dead = true;
                    setFailed(true);
                }
            }["ShaderCanvas.useEffect.lost"];
            resize();
            ro.observe(canvas);
            io.observe(canvas);
            canvas.addEventListener("webglcontextlost", lost);
            if (interactive) {
                canvas.addEventListener("pointerdown", touch);
                canvas.addEventListener("pointermove", touch);
            }
            return ({
                "ShaderCanvas.useEffect": ()=>{
                    dead = true;
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    ro.disconnect();
                    canvas.removeEventListener("webglcontextlost", lost);
                    canvas.removeEventListener("pointerdown", touch);
                    canvas.removeEventListener("pointermove", touch);
                    gl.getExtension("WEBGL_lose_context")?.loseContext();
                }
            })["ShaderCanvas.useEffect"];
        }
    }["ShaderCanvas.useEffect"], "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", true), [
        frag,
        interactive,
        scale,
        fps,
        heavy
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        style: style,
        className: `${className} ${failed ? "hidden" : ""}`
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 293,
        columnNumber: 10
    }, this);
}
_s(ShaderCanvas, "6BJDGAFGMmcvVJLuYD09IrjUesg=");
_c = ShaderCanvas;
/* ---------- sunlit dust (or twinkling stars): one cached sprite, drawn at 30 fps ---------- */ let sprite = null;
const getSprite = ()=>{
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
    return sprite = c;
};
function Motes({ variant = "dust", count = 46 }) {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Motes.useEffect": ()=>{
            const c = ref.current;
            const ctx = c.getContext("2d");
            const sp = getSprite();
            const still = reducedMotion();
            const n = perf.low ? Math.round(count * 0.5) : count;
            const P = Array.from({
                length: n
            }, {
                "Motes.useEffect.P": ()=>({
                        x: Math.random(),
                        y: Math.random(),
                        z: Math.random(),
                        r: 1 + Math.random() * 3,
                        ph: Math.random() * 6.28,
                        s: 0.6 + Math.random() * 1.6
                    })
            }["Motes.useEffect.P"]);
            let raf = 0, visible = true, last = performance.now(), W = 0, H = 0;
            const resize = {
                "Motes.useEffect.resize": ()=>{
                    W = c.width = c.clientWidth;
                    H = c.height = c.clientHeight;
                }
            }["Motes.useEffect.resize"];
            const draw = {
                "Motes.useEffect.draw": (now)=>{
                    raf = 0;
                    if (!visible) return;
                    if (now - last < 32 && !still) {
                        raf = requestAnimationFrame(draw);
                        return;
                    }
                    const dt = Math.min(0.1, (now - last) / 1000);
                    last = now;
                    const t = now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    ctx.globalCompositeOperation = "lighter";
                    for (const p of P){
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
                }
            }["Motes.useEffect.draw"];
            const io = new IntersectionObserver({
                "Motes.useEffect": ([en])=>{
                    visible = en.isIntersecting;
                    cancelAnimationFrame(raf);
                    raf = 0;
                    if (visible) {
                        last = performance.now();
                        raf = requestAnimationFrame(draw);
                    }
                }
            }["Motes.useEffect"]);
            const ro = new ResizeObserver(resize);
            resize();
            ro.observe(c);
            io.observe(c);
            return ({
                "Motes.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    ro.disconnect();
                }
            })["Motes.useEffect"];
        }
    }["Motes.useEffect"], [
        variant,
        count
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        className: "absolute inset-0 w-full h-full pointer-events-none",
        style: {
            zIndex: -5
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 365,
        columnNumber: 10
    }, this);
}
_s1(Motes, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c1 = Motes;
/* ---------- soft light rays (no filters, transform-only motion) ---------- */ function Rays() {
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Rays.useEffect": ()=>{
            const el = ref.current;
            beatEls.add(el);
            return ({
                "Rays.useEffect": ()=>beatEls.delete(el)
            })["Rays.useEffect"];
        }
    }["Rays.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        "aria-hidden": true,
        className: "rays fx",
        style: {
            zIndex: -5
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 376,
        columnNumber: 10
    }, this);
}
_s2(Rays, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c2 = Rays;
/* ---------- photo background: registers with the engine, which moves it ---------- */ function Bg({ src, tone, fallback, zoom = false, eager = false }) {
    _s3();
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const layer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Bg.useEffect": ()=>{
            const L = {
                el: layer.current,
                host: wrap.current.parentElement,
                zoom,
                top: 0,
                h: 0
            };
            layers.add(L);
            return ({
                "Bg.useEffect": ()=>layers.delete(L)
            })["Bg.useEffect"];
        }
    }["Bg.useEffect"], [
        zoom
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrap,
        "aria-hidden": true,
        className: "absolute inset-0 -z-10",
        style: {
            background: fallback
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: layer,
                className: "absolute inset-0 will-change-transform",
                style: {
                    transform: "scale(1.14)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: src,
                    alt: "",
                    loading: eager ? "eager" : "lazy",
                    fetchPriority: eager ? "high" : "auto",
                    decoding: "async",
                    className: `w-full h-full object-cover ${zoom ? "kenburns" : ""}`,
                    onError: (e)=>e.currentTarget.style.display = "none"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 391,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 390,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: tone
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 401,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 389,
        columnNumber: 5
    }, this);
}
_s3(Bg, "V7wIynhUL19jOCNursQgey82hpE=");
_c3 = Bg;
function Section({ id, img, tone, fallback, zoom, eager, motes, rays, caustics, className = "", children }) {
    _s4();
    const fx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(Fx);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /* pause every animation in a section while it is offscreen */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Section.useEffect": ()=>{
            const el = ref.current;
            const io = new IntersectionObserver({
                "Section.useEffect": ([en])=>el.toggleAttribute("data-off", !en.isIntersecting)
            }["Section.useEffect"], {
                rootMargin: "150px"
            });
            io.observe(el);
            return ({
                "Section.useEffect": ()=>io.disconnect()
            })["Section.useEffect"];
        }
    }["Section.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: ref,
        id: id,
        className: `sec relative isolate overflow-hidden ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bg, {
                src: img,
                tone: tone,
                fallback: fallback,
                zoom: zoom,
                eager: eager
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 418,
                columnNumber: 7
            }, this),
            fx && caustics && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                frag: CAUSTICS,
                heavy: true,
                scale: 0.4,
                fps: 30,
                className: "fx absolute inset-0 w-full h-full pointer-events-none opacity-70",
                style: {
                    zIndex: -6
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 420,
                columnNumber: 9
            }, this),
            fx && rays && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rays, {}, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 422,
                columnNumber: 22
            }, this),
            fx && motes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Motes, {
                variant: motes,
                count: motes === "stars" ? 90 : 46
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 423,
                columnNumber: 23
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 417,
        columnNumber: 5
    }, this);
}
_s4(Section, "gvjMTFEh43pgeOURfRZXKhyZeJA=");
_c4 = Section;
/* ---------- seal: monogram writes itself, venue coordinates type out ---------- */ function Coordinates({ className = "" }) {
    _s5();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Coordinates.useEffect": ()=>{
            if (reducedMotion()) return setText(COORDS);
            let i = 0;
            const id = setInterval({
                "Coordinates.useEffect.id": ()=>{
                    i += 1;
                    setText(COORDS.slice(0, i));
                    if (i >= COORDS.length) clearInterval(id);
                }
            }["Coordinates.useEffect.id"], 90);
            return ({
                "Coordinates.useEffect": ()=>clearInterval(id)
            })["Coordinates.useEffect"];
        }
    }["Coordinates.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `glass glass-b rounded-3xl px-7 pt-3 pb-4 flex flex-col items-center ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 220 64",
                className: "w-44 sm:w-52",
                role: "img",
                "aria-label": "S and S monogram",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: "110",
                    y: "50",
                    textAnchor: "middle",
                    className: "draw display",
                    fontSize: "46",
                    children: "S & S"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 445,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 444,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "flex items-center gap-2 text-sm sm:text-base tracking-wide tabular-nums min-h-[1.5rem] text-[#F7E7BE]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative flex h-2 w-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inline-flex h-full w-full rounded-full bg-[#9ADBD6] opacity-75 animate-ping"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 449,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative inline-flex h-2 w-2 rounded-full bg-[#9ADBD6]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 450,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 448,
                        columnNumber: 9
                    }, this),
                    text
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 447,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 443,
        columnNumber: 5
    }, this);
}
_s5(Coordinates, "mMfSPvg3kjJBAgiHJD0l85bq0UA=");
_c5 = Coordinates;
/* ---------- reveal on scroll (opacity and transform only) ---------- */ function Reveal({ children, className = "", delay = 0 }) {
    _s6();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Reveal.useEffect": ()=>{
            const io = new IntersectionObserver({
                "Reveal.useEffect": ([e])=>{
                    if (e.isIntersecting) {
                        setOn(true);
                        io.disconnect();
                    }
                }
            }["Reveal.useEffect"], {
                threshold: 0.12
            });
            io.observe(ref.current);
            return ({
                "Reveal.useEffect": ()=>io.disconnect()
            })["Reveal.useEffect"];
        }
    }["Reveal.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        style: {
            transitionDelay: `${delay}ms`
        },
        className: `reveal ${on ? "in" : ""} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 470,
        columnNumber: 5
    }, this);
}
_s6(Reveal, "s+D2Unuz/a0d0TB1GLikAViXWaI=");
_c6 = Reveal;
/* ---------- glass card that tilts toward the pointer (mouse only, frame-throttled) ---------- */ function Tilt({ children, className = "" }) {
    _s7();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const pt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const apply = ()=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        onPointerEnter: (e)=>{
            if (e.pointerType !== "touch") e.currentTarget.style.willChange = "transform";
        },
        onPointerMove: (e)=>{
            if (e.pointerType === "touch") return;
            pt.current = {
                x: e.clientX,
                y: e.clientY
            };
            if (!raf.current) raf.current = requestAnimationFrame(apply);
        },
        onPointerLeave: (e)=>{
            cancelAnimationFrame(raf.current);
            raf.current = 0;
            e.currentTarget.style.transform = "";
            e.currentTarget.style.willChange = "";
        },
        className: `glass glass-b glare ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 493,
        columnNumber: 5
    }, this);
}
_s7(Tilt, "Pw0fUgLWvgDQIiAZOd+OT1BIr6E=");
_c7 = Tilt;
const Countdown = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(_s8(function Countdown() {
    _s8();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Countdown.Countdown.useEffect": ()=>{
            setNow(Date.now());
            const id = setInterval({
                "Countdown.Countdown.useEffect.id": ()=>setNow(Date.now())
            }["Countdown.Countdown.useEffect.id"], 1000);
            return ({
                "Countdown.Countdown.useEffect": ()=>clearInterval(id)
            })["Countdown.Countdown.useEffect"];
        }
    }["Countdown.Countdown.useEffect"], []);
    const left = now === null ? 0 : Math.max(0, WEDDING - now);
    const units = [
        [
            "Days",
            Math.floor(left / 86400000),
            365
        ],
        [
            "Hours",
            Math.floor(left / 3600000) % 24,
            24
        ],
        [
            "Minutes",
            Math.floor(left / 60000) % 60,
            60
        ],
        [
            "Seconds",
            Math.floor(left / 1000) % 60,
            60
        ]
    ];
    if (now !== null && left === 0) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "display text-3xl",
        children: "Today, two hearts become one."
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 528,
        columnNumber: 42
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto",
        children: units.map(([label, value, max])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass relative aspect-square overflow-hidden rounded-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 will-change-transform",
                        style: {
                            transform: `translate3d(0,${100 - Math.min(100, value / max * 100)}%,0)`,
                            transition: "transform .8s cubic-bezier(.3,.7,.2,1)"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 1200 40",
                                preserveAspectRatio: "none",
                                className: "wave-run absolute -top-3 h-4 w-[200%]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M0 20Q150 0 300 20T600 20T900 20T1200 20V40H0Z",
                                    fill: "rgba(154,219,214,.45)"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 538,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 537,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-full bg-[rgba(154,219,214,.32)]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 540,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 533,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex flex-col items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "display text-3xl sm:text-4xl tabular-nums shadow-t",
                                children: now === null ? "··" : value
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 543,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#DDF4F2]",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 544,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 542,
                        columnNumber: 11
                    }, this)
                ]
            }, label, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 532,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 530,
        columnNumber: 5
    }, this);
}, "z7BF03mi9TSA+mHelO7IwQHRwX4="));
_c8 = Countdown;
/* ---------- small leaf components: their state never re-renders the page ---------- */ function Blessings() {
    _s9();
    const [quote, setQuote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Blessings.useEffect": ()=>{
            const id = setInterval({
                "Blessings.useEffect.id": ()=>setQuote({
                        "Blessings.useEffect.id": (q)=>(q + 1) % BLESSINGS.length
                    }["Blessings.useEffect.id"])
            }["Blessings.useEffect.id"], 5000);
            return ({
                "Blessings.useEffect": ()=>clearInterval(id)
            })["Blessings.useEffect"];
        }
    }["Blessings.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
        className: "rise max-w-2xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "italic text-2xl sm:text-3xl shadow-t",
                children: [
                    "“",
                    BLESSINGS[quote][0],
                    "”"
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 561,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "mt-3 text-[#F7E7BE]",
                children: BLESSINGS[quote][1]
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 562,
                columnNumber: 7
            }, this)
        ]
    }, quote, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 560,
        columnNumber: 5
    }, this);
}
_s9(Blessings, "qinsiGU/xM2imnwInxODBGJVYKM=");
_c9 = Blessings;
const burst = (y = 0.6)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        particleCount: 130,
        spread: 110,
        origin: {
            y
        },
        colors: GOLD,
        disableForReducedMotion: true
    });
function WishHeart() {
    _s10();
    const [wish, setWish] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>{
                    setWish(true);
                    burst(0.7);
                    setTimeout(()=>setWish(false), 3500);
                },
                className: "glass heartbeat mt-10 w-16 h-16 rounded-full inline-grid place-items-center",
                "aria-label": "Make a wish for the couple",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                    className: "w-7 h-7",
                    fill: "currentColor"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 578,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 573,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "italic min-h-[2rem] mt-3 shadow-t",
                "aria-live": "polite",
                children: wish ? "Sachin will hold Sruthy’s hand when the day arrives." : "Tap the heart"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 580,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 572,
        columnNumber: 5
    }, this);
}
_s10(WishHeart, "q0+4fezmX6OVfPO5OTNAT9bXfpU=");
_c10 = WishHeart;
function Note() {
    _s11();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Note.useEffect": ()=>{
            if (!open) return;
            const esc = {
                "Note.useEffect.esc": (e)=>e.key === "Escape" && setOpen(false)
            }["Note.useEffect.esc"];
            window.addEventListener("keydown", esc);
            return ({
                "Note.useEffect": ()=>window.removeEventListener("keydown", esc)
            })["Note.useEffect"];
        }
    }["Note.useEffect"], [
        open
    ]);
    const pop = ()=>{
        setOpen(true);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
            particleCount: 60,
            spread: 70,
            origin: {
                x: 0.1,
                y: 0.95
            },
            gravity: -0.35,
            ticks: 260,
            scalar: 1.1,
            shapes: [
                "circle"
            ],
            colors: [
                "#FFFFFF",
                "#DDF4F2",
                "#9ADBD6"
            ],
            disableForReducedMotion: true
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: pop,
                "aria-label": "Read a note from Sachin and Sruthy",
                className: "glass float fixed left-3 bottom-5 z-40 w-14 h-14 rounded-full grid place-items-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 602,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 601,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "dialog",
                "aria-label": "A note from Sachin and Sruthy",
                onClick: ()=>setOpen(false),
                className: "fixed inset-0 z-[90] grid place-items-center p-5 bg-[#06242E]/75",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "unroll glass glass-b arch max-w-sm w-full px-8 pt-16 pb-10 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "display foil text-2xl mb-4",
                            children: "Washed ashore"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 607,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl italic",
                            children: "Our story began by the sea, and we would love for you to be there when it becomes forever."
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 608,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 font-bold",
                            children: "Sachin & Sruthy"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 609,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpen(false),
                            className: "btn mt-6",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 610,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 606,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 605,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 600,
        columnNumber: 5
    }, this);
}
_s11(Note, "e27cRtNMdAs0U0o1oHlS6A8OEBo=");
_c11 = Note;
function MusicButton({ audioRef }) {
    _s12();
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const btn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MusicButton.useEffect": ()=>{
            const a = audioRef.current;
            const el = btn.current;
            if (!a) return;
            const on = {
                "MusicButton.useEffect.on": ()=>setPlaying(true)
            }["MusicButton.useEffect.on"], off = {
                "MusicButton.useEffect.off": ()=>setPlaying(false)
            }["MusicButton.useEffect.off"];
            a.addEventListener("play", on);
            a.addEventListener("pause", off);
            setPlaying(!a.paused);
            beatEls.add(el);
            return ({
                "MusicButton.useEffect": ()=>{
                    a.removeEventListener("play", on);
                    a.removeEventListener("pause", off);
                    beatEls.delete(el);
                }
            })["MusicButton.useEffect"];
        }
    }["MusicButton.useEffect"], [
        audioRef
    ]);
    const toggle = ()=>{
        const a = audioRef.current;
        if (!a) return;
        initAudio(a);
        graph.ctx?.resume?.();
        if (a.paused) a.play().catch(()=>setPlaying(false));
        else a.pause();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: btn,
        onClick: toggle,
        "aria-label": playing ? "Pause music" : "Play music",
        className: "btn music fixed bottom-5 right-5 z-40 !p-4",
        children: playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {}, void 0, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 642,
            columnNumber: 18
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {}, void 0, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 642,
            columnNumber: 30
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 641,
        columnNumber: 5
    }, this);
}
_s12(MusicButton, "Tr+s1+XNEgZEgoXjBMhPhVQLzJU=");
_c12 = MusicButton;
function Nav({ ready }) {
    _s13();
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [touring, setTouring] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Nav.useEffect": ()=>{
            const a = {
                "Nav.useEffect.a": ()=>setTouring(true)
            }["Nav.useEffect.a"], b = {
                "Nav.useEffect.b": ()=>setTouring(false)
            }["Nav.useEffect.b"];
            window.addEventListener("tour-start", a);
            window.addEventListener("tour-stop", b);
            return ({
                "Nav.useEffect": ()=>{
                    window.removeEventListener("tour-start", a);
                    window.removeEventListener("tour-stop", b);
                    tourRun++;
                }
            })["Nav.useEffect"];
        }
    }["Nav.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Nav.useEffect": ()=>{
            if (!ready) return;
            const id = setTimeout(runTour, 2600);
            return ({
                "Nav.useEffect": ()=>clearTimeout(id)
            })["Nav.useEffect"];
        }
    }["Nav.useEffect"], [
        ready
    ]);
    /* any real gesture ends the tour so the guest is never fought for control */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Nav.useEffect": ()=>{
            if (!touring) return;
            const events = [
                "wheel",
                "touchmove",
                "keydown"
            ];
            events.forEach({
                "Nav.useEffect": (t)=>window.addEventListener(t, stopTour, {
                        passive: true
                    })
            }["Nav.useEffect"]);
            return ({
                "Nav.useEffect": ()=>events.forEach({
                        "Nav.useEffect": (t)=>window.removeEventListener(t, stopTour)
                    }["Nav.useEffect"])
            })["Nav.useEffect"];
        }
    }["Nav.useEffect"], [
        touring
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "fixed top-4 right-4 lg:right-1/2 lg:translate-x-1/2 z-40",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setMenu(!menu),
                "aria-label": "Menu",
                "aria-expanded": menu,
                className: "lg:hidden glass glass-b rounded-full p-3",
                children: menu ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 671,
                    columnNumber: 17
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 671,
                    columnNumber: 25
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 670,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-4 lg:gap-7 glass glass-b rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap`,
                children: [
                    SECTIONS.map(([id, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `#${id}`,
                            onClick: (e)=>{
                                e.preventDefault();
                                setMenu(false);
                                goTo(id);
                            },
                            className: "font-bold hover:text-[#F7E7BE]",
                            children: label
                        }, id, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 675,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>{
                            setMenu(false);
                            touring ? stopTour() : runTour();
                        },
                        className: "italic text-[#9ADBD6] font-bold",
                        children: touring ? "Stop tour" : "Take the tour"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 677,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 673,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 669,
        columnNumber: 5
    }, this);
}
_s13(Nav, "V+NIlvZPEhXszqucqjlNYP7ihR0=");
_c13 = Nav;
/* ---------- side rail: shows where you are, jumps on tap ---------- */ function SideRail() {
    _s14();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("hero");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SideRail.useEffect": ()=>{
            const els = SECTIONS.map({
                "SideRail.useEffect.els": ([id])=>document.getElementById(id)
            }["SideRail.useEffect.els"]).filter(Boolean);
            const io = new IntersectionObserver({
                "SideRail.useEffect": (es)=>{
                    for (const e of es)if (e.isIntersecting) setActive(e.target.id);
                }
            }["SideRail.useEffect"], {
                rootMargin: "-45% 0px -45% 0px"
            });
            els.forEach({
                "SideRail.useEffect": (el)=>io.observe(el)
            }["SideRail.useEffect"]);
            return ({
                "SideRail.useEffect": ()=>io.disconnect()
            })["SideRail.useEffect"];
        }
    }["SideRail.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4",
        children: SECTIONS.map(([id, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>goTo(id),
                "aria-label": `Go to ${label}`,
                "aria-current": active === id,
                className: "group relative h-3 w-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `block h-full w-full rounded-full border border-white/80 transition-all duration-500 ${active === id ? "bg-[#F7E7BE] scale-125" : "bg-white/10"}`
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 700,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-sm shadow-t opacity-0 transition-opacity group-hover:opacity-100",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 701,
                        columnNumber: 11
                    }, this)
                ]
            }, id, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 699,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 697,
        columnNumber: 5
    }, this);
}
_s14(SideRail, "W5UfVno91JfhXpNwylMU2B3N5m8=");
_c14 = SideRail;
/* ---------- static CSS, injected once ---------- */ const STYLES = `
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
const Styles = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(function Styles() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
        children: STYLES
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 760,
        columnNumber: 10
    }, this);
});
_c15 = Styles;
function WeddingCard() {
    _s15();
    const [gate, setGate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("closed");
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // heavy effects start shortly after the first tap
    const audio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const warm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dusk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fx = ready || gate === "open";
    /* quality tier, decided once before children start their effects */ useIso({
        "WeddingCard.useIso": ()=>{
            const n = navigator;
            perf.low = reducedMotion() || (n.hardwareConcurrency || 8) <= 4 || (n.deviceMemory || 8) <= 3;
            root.current.dataset.tier = perf.low ? "low" : "high";
        }
    }["WeddingCard.useIso"], []);
    const askMotion = ()=>{
        const D = window.DeviceOrientationEvent;
        if (D && typeof D.requestPermission === "function") D.requestPermission().catch(()=>{});
    };
    const startShow = ()=>{
        burst();
        askMotion();
        initAudio(audio.current);
        audio.current?.play().catch(()=>{});
        setTimeout(()=>setReady(true), 900); // compile shaders while the card opens, not on the tap
    };
    /* decode the remaining photos in idle time so scrolling never waits on an image */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            if (!fx) return;
            let stop = false, i = 2;
            const idle = window.requestIdleCallback || ({
                "WeddingCard.useEffect": (f)=>setTimeout(f, 300)
            })["WeddingCard.useEffect"];
            const next = {
                "WeddingCard.useEffect.next": ()=>{
                    if (stop || i > 7) return;
                    const img = new Image();
                    img.decoding = "async";
                    img.src = `/image${i++}.jpg`;
                    (img.decode ? img.decode() : Promise.resolve()).catch({
                        "WeddingCard.useEffect.next": ()=>{}
                    }["WeddingCard.useEffect.next"]).finally({
                        "WeddingCard.useEffect.next": ()=>idle(next)
                    }["WeddingCard.useEffect.next"]);
                }
            }["WeddingCard.useEffect.next"];
            idle(next);
            return ({
                "WeddingCard.useEffect": ()=>{
                    stop = true;
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], [
        fx
    ]);
    /* the engine: one frame loop for scroll, parallax, light grading and music energy */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            const el = root.current;
            const a = audio.current;
            const still = reducedMotion();
            const bins = new Uint8Array(64);
            let raf = 0, last = 0, ema = 16, samples = 0, ax = 0, ay = 0, sx = 0, sy = 0;
            let prevY = window.scrollY, lastY = -1, vel = 0, dirty = true, vh = window.innerHeight, shown = 0, shownAt = 0;
            const clamp = {
                "WeddingCard.useEffect.clamp": (v)=>Math.max(-0.5, Math.min(0.5, v))
            }["WeddingCard.useEffect.clamp"];
            const schedule = {
                "WeddingCard.useEffect.schedule": ()=>{
                    if (!raf) raf = requestAnimationFrame(frame);
                }
            }["WeddingCard.useEffect.schedule"];
            const measure = {
                "WeddingCard.useEffect.measure": ()=>{
                    vh = window.innerHeight;
                    const y = window.scrollY;
                    layers.forEach({
                        "WeddingCard.useEffect.measure": (L)=>{
                            const r = L.host.getBoundingClientRect();
                            L.top = r.top + y;
                            L.h = r.height;
                        }
                    }["WeddingCard.useEffect.measure"]);
                    dirty = true;
                    schedule();
                }
            }["WeddingCard.useEffect.measure"];
            function frame(now) {
                raf = 0;
                const dt = now - last;
                last = now;
                /* if scrolling itself is slow on this device, drop to the light tier on the fly */ if (dt < 120 && !perf.low) {
                    ema += (dt - ema) * 0.1;
                    if (++samples > 90 && ema > 36) {
                        perf.low = true;
                        el.dataset.tier = "low";
                    }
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
                        layers.forEach({
                            "WeddingCard.useEffect.frame": (L)=>{
                                if (!(L.top < y + vh * 1.5 && L.top + L.h > y - vh * 0.5)) return;
                                const k = (L.top + L.h / 2 - y - vh / 2) / vh;
                                const tx = -sx * (L.zoom ? 22 : 10);
                                const ty = k * -48 - sy * (L.zoom ? 12 : 6);
                                L.el.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(1.14)`;
                            }
                        }["WeddingCard.useEffect.frame"]);
                    }
                }
                const playing = a && !a.paused && graph.an;
                let en = 0;
                if (playing) {
                    graph.an.getByteFrequencyData(bins);
                    let s = 0;
                    for(let i = 0; i < 8; i++)s += bins[i];
                    en = s / 8 / 255;
                }
                live.beat += (en - live.beat) * 0.18;
                live.energy += (Math.max(en, vel * 0.5) - live.energy) * 0.18; // sun glitter also answers scroll speed
                if (Math.abs(live.beat - shown) > 0.02 && now - shownAt > 50) {
                    shown = live.beat;
                    shownAt = now;
                    const v = shown.toFixed(2);
                    beatEls.forEach({
                        "WeddingCard.useEffect.frame": (n)=>n.style.setProperty("--beat", v)
                    }["WeddingCard.useEffect.frame"]);
                }
                if (moving || vel > 0.01 || playing || live.energy > 0.01) schedule();
            }
            const onMove = {
                "WeddingCard.useEffect.onMove": (e)=>{
                    if (still || e.pointerType === "touch") return;
                    ax = e.clientX / window.innerWidth - 0.5;
                    ay = e.clientY / window.innerHeight - 0.5;
                    schedule();
                }
            }["WeddingCard.useEffect.onMove"];
            const onTilt = {
                "WeddingCard.useEffect.onTilt": (e)=>{
                    if (still || e.gamma == null || e.beta == null) return;
                    const nx = clamp(e.gamma / 45), ny = clamp((e.beta - 45) / 60);
                    if (Math.abs(nx - ax) > 0.004 || Math.abs(ny - ay) > 0.004) {
                        ax = nx;
                        ay = ny;
                        schedule();
                    }
                }
            }["WeddingCard.useEffect.onTilt"];
            const ro = new ResizeObserver(measure);
            ro.observe(document.body);
            window.addEventListener("resize", measure);
            window.addEventListener("scroll", schedule, {
                passive: true
            });
            window.addEventListener("pointermove", onMove, {
                passive: true
            });
            window.addEventListener("deviceorientation", onTilt);
            a?.addEventListener("play", schedule);
            document.fonts?.ready.then(measure);
            measure();
            return ({
                "WeddingCard.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    ro.disconnect();
                    window.removeEventListener("resize", measure);
                    window.removeEventListener("scroll", schedule);
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("deviceorientation", onTilt);
                    a?.removeEventListener("play", schedule);
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], []);
    const saveDate = ()=>{
        const ics = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//Sachin and Sruthy//Wedding//EN",
            "BEGIN:VEVENT",
            "UID:sachin-sruthy-20270118",
            "DTSTAMP:20261214T000000Z",
            "DTSTART:20270118T053000Z",
            "DTEND:20270118T083000Z",
            "SUMMARY:Wedding of Sachin and Sruthy",
            `LOCATION:${VENUE.replace(/,/g, "\\,")}`,
            "END:VEVENT",
            "END:VCALENDAR"
        ].join("\r\n");
        const url = URL.createObjectURL(new Blob([
            ics
        ], {
            type: "text/calendar"
        }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "sachin-sruthy-wedding.ics";
        a.click();
        URL.revokeObjectURL(url);
    };
    /* hero text pulls into focus like a camera rack-focus once the entrance ends */ const focus = (delay)=>gate === "open" ? {
            className: "focus-in",
            style: {
                animationDelay: `${delay}ms`
            }
        } : {
            className: "opacity-0",
            style: {}
        };
    const f1 = focus(200), f2 = focus(500), f3 = focus(900), f4 = focus(1300);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fx.Provider, {
        value: fx,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: root,
            className: "shore min-h-screen overflow-x-hidden text-white",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Styles, {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 938,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                    ref: audio,
                    src: "/music.mp3",
                    loop: true,
                    preload: "auto",
                    onPlay: ()=>graph.ctx?.resume?.()
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 939,
                    columnNumber: 9
                }, this),
                gate !== "open" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CinematicEntrance"], {
                    onStart: startShow,
                    onComplete: ()=>setGate("open")
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 941,
                    columnNumber: 29
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 942,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": true,
                    className: "grain fx"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 945,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": true,
                    className: "vignette"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 946,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: warm,
                    "aria-hidden": true,
                    className: "grade grade-w"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 947,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: dusk,
                    "aria-hidden": true,
                    className: "grade grade-d"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 948,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: bar,
                        className: "bar h-full w-full bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 951,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 950,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Nav, {
                    ready: gate === "open"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 954,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SideRail, {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 955,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MusicButton, {
                    audioRef: audio
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 956,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    id: "hero",
                    img: "/image1.jpg",
                    zoom: true,
                    eager: true,
                    motes: "dust",
                    rays: true,
                    fallback: "linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99)",
                    tone: "linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.2) 45%,rgba(6,36,46,.55))",
                    className: "min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-28 pb-[32svh]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 flex flex-col items-center w-full max-w-3xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Coordinates, {
                                    className: "mb-8"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 971,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    ...f1,
                                    className: `${f1.className} italic text-lg sm:text-xl shadow-t`,
                                    children: "In God's eternal grace and love"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 972,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    ...f2,
                                    className: `${f2.className} display foil foil-live text-[clamp(2.4rem,9vw,5.5rem)] leading-tight my-4`,
                                    children: "Sachin & Sruthy"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 973,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    ...f3,
                                    className: `${f3.className} text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t`,
                                    children: "Together with our families, we joyfully invite you to witness our marriage and share in our happiness."
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 976,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    ...f4,
                                    className: `${f4.className} mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t`,
                                    children: [
                                        "Monday, 18 January 2027 · 11:00 AM",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-base sm:text-lg text-white/90 italic",
                                            children: VENUE
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 981,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 979,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 970,
                            columnNumber: 11
                        }, this),
                        fx && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                            frag: OCEAN,
                            interactive: true,
                            scale: 0.7,
                            className: "absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 984,
                            columnNumber: 18
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 959,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    img: "/image2.jpg",
                    fallback: "linear-gradient(to bottom,#1C8C99,#0A3A4A)",
                    tone: "linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))",
                    className: "text-center px-6 py-16 min-h-[16rem] grid place-items-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Blessings, {}, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 994,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 988,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    id: "countdown",
                    img: "/image3.jpg",
                    caustics: true,
                    fallback: "linear-gradient(to bottom,#1C8C99,#0A3A4A)",
                    tone: "linear-gradient(to bottom,rgba(6,36,46,.5),rgba(6,36,46,.7))",
                    className: "text-center px-5 py-24",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "display text-2xl sm:text-3xl mb-10 shadow-t",
                                children: "Until we say “I do”"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1006,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1006,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            delay: 120,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Countdown, {}, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1007,
                                columnNumber: 31
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1007,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WishHeart, {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1008,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 998,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    id: "details",
                    img: "/image4.jpg",
                    motes: "dust",
                    fallback: "linear-gradient(to bottom,#0A3A4A,#C98F5B)",
                    tone: "linear-gradient(to bottom,rgba(6,36,46,.65),rgba(40,22,8,.4) 50%,rgba(6,36,46,.7))",
                    className: "px-5 py-24 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "display foil text-3xl sm:text-4xl mb-12",
                                children: "The celebration"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1020,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1020,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                            children: [
                                "The marriage ceremony",
                                "The wedding reception"
                            ].map((title, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                    delay: i * 140,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                        className: "arch px-8 pt-20 pb-10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-2xl sm:text-3xl font-bold mb-3",
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1025,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "Monday, 18 January 2027 at 11:00 AM"
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1026,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 italic",
                                                children: VENUE
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1027,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 1024,
                                        columnNumber: 17
                                    }, this)
                                }, title, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1023,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1021,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: saveDate,
                            className: "btn mt-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__["CalendarPlus"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1033,
                                    columnNumber: 13
                                }, this),
                                " Add to calendar"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1032,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1012,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    id: "families",
                    img: "/image5.jpg",
                    motes: "dust",
                    fallback: "linear-gradient(to bottom,#C98F5B,#EAD9B0)",
                    tone: "linear-gradient(to bottom,rgba(40,22,8,.6),rgba(40,22,8,.45),rgba(40,22,8,.65))",
                    className: "px-5 py-24 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "display foil text-3xl sm:text-4xl mb-12",
                                children: "Our families"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1046,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1046,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                            children: FAMILIES.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                    delay: i * 140,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                        className: "rounded-[2.5rem] p-8 sm:p-10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "italic text-[#9ADBD6]",
                                                children: f.side
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1051,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-2xl sm:text-3xl font-bold my-2",
                                                children: f.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1052,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: f.line
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1053,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 italic",
                                                children: f.siblings
                                            }, void 0, false, {
                                                fileName: "[project]/components/wedding-card.jsx",
                                                lineNumber: 1054,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 1050,
                                        columnNumber: 17
                                    }, this)
                                }, f.name, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1049,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1047,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1038,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    id: "location",
                    img: "/image6.jpg",
                    fallback: "linear-gradient(to bottom,#EAD9B0,#1C8C99)",
                    tone: "linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.5),rgba(6,36,46,.7))",
                    className: "px-5 py-24 text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-4xl mx-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "display foil text-3xl sm:text-4xl mb-10",
                                    children: "Find your way"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1070,
                                    columnNumber: 21
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1070,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: 120,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "glass rounded-[2.5rem] p-3 sm:p-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                        title: "Wedding venue map",
                                        className: "w-full h-72 sm:h-80 rounded-[2rem] border-0",
                                        loading: "lazy",
                                        src: `https://maps.google.com/maps?q=${MAP_Q}&z=15&output=embed`
                                    }, void 0, false, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 1073,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1072,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1071,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `https://maps.google.com/?q=${MAP_Q}`,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "btn mt-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 1077,
                                        columnNumber: 15
                                    }, this),
                                    " Open in Google Maps"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1076,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1069,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1062,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                    img: "/image7.jpg",
                    motes: "stars",
                    fallback: "linear-gradient(to bottom,#0A3A4A,#06242E)",
                    tone: "linear-gradient(rgba(6,36,46,.7),rgba(6,36,46,.85))",
                    className: "text-center py-16 px-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "display foil text-2xl",
                            children: "Sachin & Sruthy"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1090,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "italic shadow-t mt-1",
                            children: "With love, we await you."
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1091,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-[#9ADBD6] mt-3 tabular-nums",
                            children: COORDS
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1092,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1083,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 937,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 936,
        columnNumber: 5
    }, this);
}
_s15(WeddingCard, "4A0dPUPpcBVrTYuMiybMlNmKKyg=", false, function() {
    return [
        useIso
    ];
});
_c16 = WeddingCard;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16;
__turbopack_context__.k.register(_c, "ShaderCanvas");
__turbopack_context__.k.register(_c1, "Motes");
__turbopack_context__.k.register(_c2, "Rays");
__turbopack_context__.k.register(_c3, "Bg");
__turbopack_context__.k.register(_c4, "Section");
__turbopack_context__.k.register(_c5, "Coordinates");
__turbopack_context__.k.register(_c6, "Reveal");
__turbopack_context__.k.register(_c7, "Tilt");
__turbopack_context__.k.register(_c8, "Countdown");
__turbopack_context__.k.register(_c9, "Blessings");
__turbopack_context__.k.register(_c10, "WishHeart");
__turbopack_context__.k.register(_c11, "Note");
__turbopack_context__.k.register(_c12, "MusicButton");
__turbopack_context__.k.register(_c13, "Nav");
__turbopack_context__.k.register(_c14, "SideRail");
__turbopack_context__.k.register(_c15, "Styles");
__turbopack_context__.k.register(_c16, "WeddingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_1ksiqgd._.js.map