(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[next]/internal/font/google/cinzel_decorative_507329a6.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/cinzel_decorative_507329a6.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Cinzel Decorative', 'Cinzel Decorative Fallback'",
        fontWeight: 700,
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/cinzel_decorative_507329a6.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "cinzel_decorative_507329a6-module__jYXjxa__className",
  "variable": "cinzel_decorative_507329a6-module__jYXjxa__variable",
});
}),
"[next]/internal/font/google/cormorant_garamond_69e88758.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/cormorant_garamond_69e88758.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Cormorant Garamond', 'Cormorant Garamond Fallback'"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/cormorant_garamond_69e88758.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "cormorant_garamond_69e88758-module__PLEsEq__className",
  "variable": "cormorant_garamond_69e88758-module__PLEsEq__variable",
});
}),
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/cinzel_decorative_507329a6.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/cormorant_garamond_69e88758.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/entrance/cinematic-entrance.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs [app-client] (ecmascript) <export default as CalendarPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.mjs [app-client] (ecmascript) <export default as Share2>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature(), _s11 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const WEDDING = new Date("2027-01-18T11:00:00+05:30").getTime();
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
/* quality tiers: shader resolution scale, noise octaves, dust count, caustics on/off, glass blur, shader fps */ const Q = {
    high: {
        scale: 0.8,
        oct: 4,
        motes: 28,
        caustics: true,
        blur: 14,
        fps: 60
    },
    mid: {
        scale: 0.55,
        oct: 3,
        motes: 14,
        caustics: false,
        blur: 8,
        fps: 45
    },
    low: {
        scale: 0,
        oct: 2,
        motes: 0,
        caustics: false,
        blur: 0,
        fps: 30
    }
};
function detectQuality() {
    const n = navigator;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || n.connection?.saveData) return "low";
    if ((n.hardwareConcurrency || 4) <= 4 || (n.deviceMemory || 4) <= 3) return "mid";
    return "high";
}
/* music energy, written by the engine loop and read by shaders */ const live = {
    energy: 0
};
/* ---------- WebGL shaders (built once at module level so they are never recompiled) ---------- */ const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const head = (oct)=>`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform float e;uniform vec4 p;
float h(vec2 u){return fract(sin(dot(u,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 u){float s=0.,a=.5;for(int i=0;i<${oct};i++){s+=a*nz(u);u*=2.03;a*=.5;}return s;}
`;
const mkOcean = (oct)=>head(oct) + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  float phase=sin(t*.16*6.2831)*.5+.5;
  float edge=.16+.36*phase+(nz(vec2(uv.x*asp*3.,t*.2))-.5)*.14+e*.03;
  float dist=uv.y-edge;
  float water=smoothstep(0.,.012,dist);
  vec2 q=vec2(uv.x*asp*4.,uv.y*6.);
  vec2 fl=vec2(t*.15,-t*.3);
  float n=fbm(q+fl);
  float nx=fbm(q+fl+vec2(.03,0.)),ny=fbm(q+fl+vec2(0.,.03));
  float n2=nz(q*2.+vec2(-t*.2,t*.25));
  vec3 shallow=vec3(.38,.82,.8),deep=vec3(.02,.34,.43);
  vec3 col=mix(shallow,deep,smoothstep(0.,.7,dist))+(n-.5)*.2;
  col+=(n-nx)*5.+(n-ny)*3.;
  col=mix(col,vec3(1.,.88,.7),(1.-smoothstep(0.,.3,dist))*.22);
  float spk=pow(smoothstep(.55,.9,n*n2*2.4),3.);
  float sx=exp(-pow((uv.x-.5)*asp*2.2,2.));
  col+=vec3(1.,.93,.72)*spk*sx*(1.5+e*2.5);
  float aw=water*mix(.55,.85,smoothstep(0.,.7,dist));
  float foam=smoothstep(0.,.04,dist)*(1.-smoothstep(.03,.1,dist))*smoothstep(.35,.65,nz(q*3.5+t*.4)*.6+n*.4+.2);
  float wet=smoothstep(.0,-.02,dist)*(1.-smoothstep(-.02,-.16,dist))*.28;
  vec2 dv=(uv-p.xy)*vec2(asp,1.);float age=t-p.z;
  float rip=smoothstep(.012,0.,abs(length(dv)-age*.2))*max(0.,1.-age/2.5)*.7;
  vec3 rgb=col*aw+vec3(1.)*foam*.9+vec3(.1,.08,.05)*wet+vec3(1.)*rip;
  float al=min(1.,aw+foam*.9+wet+rip);
  gl_FragColor=vec4(rgb,al);
}`;
const mkCaustics = (oct)=>head(oct) + `
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
  vec2 q=vec2(uv.x*asp,uv.y)*3.;
  vec2 w=q+vec2(nz(q*1.3+t*.2),nz(q*1.3-t*.17))*1.2;
  float a=1.-abs(2.*fbm(w*1.1+vec2(t*.12,-t*.1))-1.);
  float b=1.-abs(2.*fbm(w*1.9-vec2(t*.15,t*.1)+7.)-1.);
  float c=(pow(a,7.)+pow(b,9.)*.8)*(.55+e*.9);
  gl_FragColor=vec4(vec3(.75,1.,.95)*c,c*.9);
}`;
const FRAG = {
    ocean3: mkOcean(3),
    ocean4: mkOcean(4),
    caustics: mkCaustics(3)
};
/* ---------- one frame-loop hook: runs only while on screen and the tab is visible, with an fps cap ---------- */ function useFrame(ref, setup, deps, fps = 60) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFrame.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const api = setup(el);
            if (!api) return;
            const gap = 1000 / fps - 2;
            let raf = 0, vis = false, last = 0;
            const tick = {
                "useFrame.useEffect.tick": (now)=>{
                    raf = requestAnimationFrame(tick);
                    if (now - last < gap) return;
                    const dt = Math.min(0.05, (now - last) / 1000);
                    last = now;
                    api.frame(now, dt);
                }
            }["useFrame.useEffect.tick"];
            const sync = {
                "useFrame.useEffect.sync": ()=>{
                    cancelAnimationFrame(raf);
                    if (vis && !document.hidden) {
                        last = performance.now();
                        raf = requestAnimationFrame(tick);
                    }
                }
            }["useFrame.useEffect.sync"];
            const io = new IntersectionObserver({
                "useFrame.useEffect": ([e])=>{
                    vis = e.isIntersecting;
                    sync();
                }
            }["useFrame.useEffect"]);
            io.observe(el);
            document.addEventListener("visibilitychange", sync);
            return ({
                "useFrame.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    document.removeEventListener("visibilitychange", sync);
                    api.dispose?.();
                }
            })["useFrame.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useFrame.useEffect"], deps);
}
_s(useFrame, "OD7bBpZva5O2jO+Puf00hKivP7c=");
function ShaderCanvas({ frag, scale, fps, interactive = false, onSlow, className = "", style }) {
    _s1();
    var _s = __turbopack_context__.k.signature();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const slow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onSlow);
    slow.current = onSlow;
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    useFrame(ref, _s({
        "ShaderCanvas.useFrame": (canvas)=>{
            _s();
            const gl = canvas.getContext("webgl", {
                premultipliedAlpha: true,
                antialias: false,
                powerPreference: "high-performance"
            });
            if (!gl) {
                setFailed(true);
                return null;
            }
            const mk = {
                "ShaderCanvas.useFrame.mk": (type, src)=>{
                    const s = gl.createShader(type);
                    gl.shaderSource(s, src);
                    gl.compileShader(s);
                    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
                }
            }["ShaderCanvas.useFrame.mk"];
            const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, frag);
            if (!vs || !fs) {
                setFailed(true);
                return null;
            }
            const prog = gl.createProgram();
            gl.attachShader(prog, vs);
            gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
                setFailed(true);
                return null;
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
            const loc = gl.getAttribLocation(prog, "a");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.clearColor(0, 0, 0, 0);
            const U = {
                "ShaderCanvas.useFrame.U": (n)=>gl.getUniformLocation(prog, n)
            }["ShaderCanvas.useFrame.U"];
            const uR = U("r"), uT = U("t"), uE = U("e"), uP = U("p");
            const t0 = performance.now();
            let ripple = [
                0,
                0,
                -100
            ], frames = 0, acc = 0;
            const resize = {
                "ShaderCanvas.useFrame.resize": ()=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 2) * scale;
                    canvas.width = Math.max(2, Math.round(canvas.offsetWidth * dpr));
                    canvas.height = Math.max(2, Math.round(canvas.offsetHeight * dpr));
                    gl.viewport(0, 0, canvas.width, canvas.height);
                }
            }["ShaderCanvas.useFrame.resize"];
            const touch = {
                "ShaderCanvas.useFrame.touch": (ev)=>{
                    const b = canvas.getBoundingClientRect();
                    ripple = [
                        (ev.clientX - b.left) / b.width,
                        1 - (ev.clientY - b.top) / b.height,
                        (performance.now() - t0) / 1000
                    ];
                    if (ev.type === "pointerdown") navigator.vibrate?.(8);
                }
            }["ShaderCanvas.useFrame.touch"];
            const ro = new ResizeObserver(resize);
            ro.observe(canvas);
            resize();
            if (interactive) {
                canvas.addEventListener("pointerdown", touch);
                canvas.addEventListener("pointermove", touch);
            }
            return {
                frame (now, dt) {
                    gl.uniform2f(uR, canvas.width, canvas.height);
                    gl.uniform1f(uT, (now - t0) / 1000);
                    gl.uniform1f(uE, live.energy);
                    gl.uniform4f(uP, ripple[0], ripple[1], ripple[2], 0);
                    gl.clear(gl.COLOR_BUFFER_BIT);
                    gl.drawArrays(gl.TRIANGLES, 0, 3);
                    /* governor: if the average frame is slower than ~33 fps, ask the page to drop a quality tier */ if (++frames > 30) acc += dt;
                    if (frames === 150) {
                        if (acc / 120 > 0.03) slow.current?.();
                        frames = 0;
                        acc = 0;
                    }
                },
                dispose () {
                    ro.disconnect();
                    canvas.removeEventListener("pointerdown", touch);
                    canvas.removeEventListener("pointermove", touch);
                    gl.getExtension("WEBGL_lose_context")?.loseContext();
                }
            };
        }
    }["ShaderCanvas.useFrame"], "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", true), [
        frag,
        scale,
        interactive
    ], fps);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        style: style,
        className: `${className} ${failed ? "hidden" : ""}`
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 230,
        columnNumber: 10
    }, this);
}
_s1(ShaderCanvas, "fL/GkTrumLGy8kYLrq6iX7rW2FM=", false, function() {
    return [
        useFrame
    ];
});
_c = ShaderCanvas;
/* ---------- dust in the sunlight (or stars): one pre-drawn sprite, 30 fps ---------- */ function Motes({ variant = "dust", count = 20 }) {
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useFrame(ref, {
        "Motes.useFrame": (c)=>{
            const ctx = c.getContext("2d");
            const spr = document.createElement("canvas");
            spr.width = spr.height = 64;
            const sc = spr.getContext("2d");
            const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
            g.addColorStop(0, "rgba(255,244,214,1)");
            g.addColorStop(1, "rgba(255,244,214,0)");
            sc.fillStyle = g;
            sc.fillRect(0, 0, 64, 64);
            const P = Array.from({
                length: count
            }, {
                "Motes.useFrame.P": ()=>({
                        x: Math.random(),
                        y: Math.random(),
                        z: Math.random(),
                        r: 1 + Math.random() * 3,
                        ph: Math.random() * 6.28,
                        s: 0.6 + Math.random() * 1.6
                    })
            }["Motes.useFrame.P"]);
            let W = 0, H = 0;
            const resize = {
                "Motes.useFrame.resize": ()=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
                    W = c.width = c.offsetWidth * dpr;
                    H = c.height = c.offsetHeight * dpr;
                }
            }["Motes.useFrame.resize"];
            const ro = new ResizeObserver(resize);
            ro.observe(c);
            resize();
            return {
                frame (now, dt) {
                    const t = now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    ctx.globalCompositeOperation = "lighter";
                    for (const p of P){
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
                        ctx.globalAlpha = Math.min(1, a);
                        ctx.drawImage(spr, p.x * W - rad * 2, p.y * H - rad * 2, rad * 4, rad * 4);
                    }
                    ctx.globalAlpha = 1;
                },
                dispose: ({
                    "Motes.useFrame": ()=>ro.disconnect()
                })["Motes.useFrame"]
            };
        }
    }["Motes.useFrame"], [
        variant,
        count
    ], 30);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        className: "absolute inset-0 w-full h-full pointer-events-none",
        style: {
            zIndex: -5
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 283,
        columnNumber: 10
    }, this);
}
_s2(Motes, "8QVLrcMdYxPUkj6ry5zpyt6J6X8=", false, function() {
    return [
        useFrame
    ];
});
_c1 = Motes;
/* ---------- photo background via next/image: responsive sizes, WebP/AVIF, lazy except hero ---------- */ function Bg({ src, tone, fallback, priority = false, para = false, q }) {
    _s3();
    const [ok, setOk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": true,
        className: "absolute inset-0 -z-10",
        style: {
            background: fallback
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: para && q !== "low" ? {
                    transform: "translate3d(calc(var(--mx,0)*-14px),calc(var(--my,0)*-8px),0) scale(1.08)"
                } : undefined,
                children: ok && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: src,
                    alt: "",
                    fill: true,
                    sizes: "100vw",
                    quality: q === "low" ? 50 : 65,
                    priority: priority,
                    className: `object-cover ${para && q !== "low" ? "kenburns" : ""}`,
                    onError: ()=>setOk(false)
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 293,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 291,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: tone
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 305,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 290,
        columnNumber: 5
    }, this);
}
_s3(Bg, "P9Fr577aCN+Bx6CWIRzL8+Ou+Bo=");
_c2 = Bg;
function Section({ id, img, tone, fallback, para, priority, motes, rays, caustics, q, onSlow, sectionRef, className = "", children }) {
    const cfg = Q[q];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: id,
        ref: sectionRef,
        className: `relative isolate overflow-hidden ${priority ? "" : "cv"} ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bg, {
                src: img,
                tone: tone,
                fallback: fallback,
                priority: priority,
                para: para,
                q: q
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 314,
                columnNumber: 7
            }, this),
            caustics && cfg.caustics && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                frag: FRAG.caustics,
                scale: 0.35,
                fps: 30,
                onSlow: onSlow,
                className: "absolute inset-0 w-full h-full pointer-events-none opacity-70",
                style: {
                    zIndex: -6
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 316,
                columnNumber: 9
            }, this),
            rays && q !== "low" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "rays",
                style: {
                    zIndex: -5
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 318,
                columnNumber: 31
            }, this),
            motes && cfg.motes > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Motes, {
                variant: motes,
                count: motes === "stars" ? cfg.motes * 3 : cfg.motes
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 319,
                columnNumber: 34
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 313,
        columnNumber: 5
    }, this);
}
_c3 = Section;
/* ---------- small hooks and pieces ---------- */ function useInView(margin = "0px") {
    _s4();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            const io = new IntersectionObserver({
                "useInView.useEffect": ([e])=>{
                    if (e.isIntersecting) {
                        setOn(true);
                        io.disconnect();
                    }
                }
            }["useInView.useEffect"], {
                rootMargin: margin
            });
            io.observe(ref.current);
            return ({
                "useInView.useEffect": ()=>io.disconnect()
            })["useInView.useEffect"];
        }
    }["useInView.useEffect"], [
        margin
    ]);
    return [
        ref,
        on
    ];
}
_s4(useInView, "s+D2Unuz/a0d0TB1GLikAViXWaI=");
function Reveal({ children, className = "", delay = 0 }) {
    _s5();
    const [ref, on] = useInView("0px 0px -12% 0px");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        style: {
            transitionDelay: `${delay}ms`
        },
        className: `reveal ${on ? "in" : ""} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 340,
        columnNumber: 5
    }, this);
}
_s5(Reveal, "7Jnq8OKiNQUwAsW6OkrKND5d0Tc=", false, function() {
    return [
        useInView
    ];
});
_c4 = Reveal;
function Coordinates({ className = "" }) {
    _s6();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Coordinates.useEffect": ()=>{
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setText(COORDS);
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
        className: `glass rounded-3xl px-7 pt-3 pb-4 flex flex-col items-center ${className}`,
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
                    lineNumber: 361,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 360,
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
                                lineNumber: 365,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative inline-flex h-2 w-2 rounded-full bg-[#9ADBD6]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 364,
                        columnNumber: 9
                    }, this),
                    text
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 363,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 359,
        columnNumber: 5
    }, this);
}
_s6(Coordinates, "mMfSPvg3kjJBAgiHJD0l85bq0UA=");
_c5 = Coordinates;
/* tilt only for mouse; touch screens skip it */ function Tilt({ children, className = "" }) {
    const move = (e)=>{
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget;
        const b = el.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5;
        const y = (e.clientY - b.top) / b.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
        el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onPointerMove: move,
        onPointerLeave: (e)=>e.currentTarget.style.transform = "",
        className: `glass glare ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 387,
        columnNumber: 5
    }, this);
}
_c6 = Tilt;
function Countdown() {
    _s7();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Countdown.useEffect": ()=>{
            setNow(Date.now());
            const id = setInterval({
                "Countdown.useEffect.id": ()=>!document.hidden && setNow(Date.now())
            }["Countdown.useEffect.id"], 1000);
            return ({
                "Countdown.useEffect": ()=>clearInterval(id)
            })["Countdown.useEffect"];
        }
    }["Countdown.useEffect"], []);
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
        lineNumber: 407,
        columnNumber: 42
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto",
        children: units.map(([label, value, max])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass relative aspect-square overflow-hidden rounded-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 transition-transform duration-700",
                        style: {
                            transform: `translateY(${100 - Math.min(100, value / max * 100)}%)`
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
                                    lineNumber: 414,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 413,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-full bg-[rgba(154,219,214,.32)]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 416,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 412,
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
                                lineNumber: 419,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#DDF4F2]",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 420,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 418,
                        columnNumber: 11
                    }, this)
                ]
            }, label, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 411,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 409,
        columnNumber: 5
    }, this);
}
_s7(Countdown, "z7BF03mi9TSA+mHelO7IwQHRwX4=");
_c7 = Countdown;
/* blessings rotate in their own component so the page never re-renders for them */ function Blessing() {
    _s8();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Blessing.useEffect": ()=>{
            const id = setInterval({
                "Blessing.useEffect.id": ()=>!document.hidden && setI({
                        "Blessing.useEffect.id": (n)=>(n + 1) % BLESSINGS.length
                    }["Blessing.useEffect.id"])
            }["Blessing.useEffect.id"], 5000);
            return ({
                "Blessing.useEffect": ()=>clearInterval(id)
            })["Blessing.useEffect"];
        }
    }["Blessing.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
        className: "rise max-w-2xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "italic text-2xl sm:text-3xl shadow-t",
                children: [
                    "“",
                    BLESSINGS[i][0],
                    "”"
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 437,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "mt-3 text-[#F7E7BE]",
                children: BLESSINGS[i][1]
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 438,
                columnNumber: 7
            }, this)
        ]
    }, i, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 436,
        columnNumber: 5
    }, this);
}
_s8(Blessing, "hNm1BMhSwnO7hi+K19vdPn3jRII=");
_c8 = Blessing;
/* confetti is loaded only when first used */ const fire = async (opts)=>{
    const confetti = (await __turbopack_context__.A("[project]/node_modules/canvas-confetti/dist/confetti.module.mjs [app-client] (ecmascript, async loader)")).default;
    confetti({
        disableForReducedMotion: true,
        ...opts
    });
};
function Note({ q }) {
    _s9();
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
        fire({
            particleCount: q === "high" ? 60 : 30,
            spread: 70,
            origin: {
                x: 0.1,
                y: 0.95
            },
            gravity: -0.35,
            ticks: 220,
            scalar: 1.1,
            shapes: [
                "circle"
            ],
            colors: [
                "#FFFFFF",
                "#DDF4F2",
                "#9ADBD6"
            ]
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: pop,
                "aria-label": "Read a note from Sachin and Sruthy",
                className: "glass float fixed left-3 z-40 w-14 h-14 rounded-full grid place-items-center safe-b",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 464,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 463,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "dialog",
                "aria-label": "A note from Sachin and Sruthy",
                onClick: ()=>setOpen(false),
                className: "fixed inset-0 z-[90] grid place-items-center p-5 bg-[#06242E]/70",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "unroll glass arch max-w-sm w-full px-8 pt-16 pb-10 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "display foil text-2xl mb-4",
                            children: "Washed ashore"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 469,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl italic",
                            children: "Our story began by the sea, and we would love for you to be there when it becomes forever."
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 470,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 font-bold",
                            children: "Sachin & Sruthy"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 471,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpen(false),
                            className: "btn mt-6",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 472,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 468,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 467,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 462,
        columnNumber: 5
    }, this);
}
_s9(Note, "e27cRtNMdAs0U0o1oHlS6A8OEBo=");
_c9 = Note;
/* map loads only when the visitor scrolls near it */ function VenueMap() {
    _s10();
    const [ref, near] = useInView("400px");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "glass rounded-[2.5rem] p-3 sm:p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-72 sm:h-80 rounded-[2rem] overflow-hidden bg-[#0A3A4A]/60 grid place-items-center",
            children: near ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                title: "Wedding venue map",
                className: "w-full h-full border-0",
                loading: "lazy",
                referrerPolicy: "no-referrer-when-downgrade",
                src: `https://maps.google.com/maps?q=${MAP_Q}&z=15&output=embed`
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 487,
                columnNumber: 11
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                className: "w-8 h-8 text-[#9ADBD6]"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 489,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 485,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 484,
        columnNumber: 5
    }, this);
}
_s10(VenueMap, "1YJ7wHebnIsIZuR+6e+pad6lqjo=", false, function() {
    return [
        useInView
    ];
});
_c10 = VenueMap;
function WeddingCard() {
    _s11();
    const [gate, setGate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("closed");
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [touring, setTouring] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [wish, setWish] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("mid");
    const audio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const heroRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const musicBtn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const analyser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const actx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const aim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const open = gate === "open";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            setQ(detectQuality());
        }
    }["WeddingCard.useEffect"], []);
    const downgrade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WeddingCard.useCallback[downgrade]": ()=>setQ({
                "WeddingCard.useCallback[downgrade]": (p)=>p === "high" ? "mid" : "low"
            }["WeddingCard.useCallback[downgrade]"])
    }["WeddingCard.useCallback[downgrade]"], []);
    const burst = (y = 0.6)=>fire({
            particleCount: q === "high" ? 130 : q === "mid" ? 80 : 40,
            spread: 110,
            origin: {
                y
            },
            colors: GOLD
        });
    /* music drives the light: analyser feeds sun glitter, caustics and the light rays */ const initAudio = ()=>{
        try {
            if (analyser.current || !audio.current) return;
            const AC = window.AudioContext || window.webkitAudioContext;
            const ctx = new AC();
            const src = ctx.createMediaElementSource(audio.current);
            const an = ctx.createAnalyser();
            an.fftSize = 64;
            src.connect(an);
            an.connect(ctx.destination);
            actx.current = ctx;
            analyser.current = an;
            ctx.resume?.();
        } catch  {}
    };
    const askMotion = ()=>{
        const D = window.DeviceOrientationEvent;
        if (D && typeof D.requestPermission === "function") D.requestPermission().catch(()=>{});
    };
    const startShow = ()=>{
        burst();
        askMotion();
        initAudio();
        audio.current?.play().catch(()=>setPlaying(false));
    };
    const toggleMusic = ()=>{
        const a = audio.current;
        if (!a) return;
        initAudio();
        actx.current?.resume?.();
        if (a.paused) a.play().catch(()=>setPlaying(false));
        else a.pause();
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            if (!open) return;
            const id = setTimeout({
                "WeddingCard.useEffect.id": ()=>setTouring(true)
            }["WeddingCard.useEffect.id"], 2000);
            return ({
                "WeddingCard.useEffect": ()=>clearTimeout(id)
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], [
        open
    ]);
    /* scroll progress without React: a transform on one element */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            let raf = 0;
            const update = {
                "WeddingCard.useEffect.update": ()=>{
                    raf = 0;
                    const max = document.documentElement.scrollHeight - window.innerHeight;
                    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
                }
            }["WeddingCard.useEffect.update"];
            const onScroll = {
                "WeddingCard.useEffect.onScroll": ()=>{
                    if (!raf) raf = requestAnimationFrame(update);
                }
            }["WeddingCard.useEffect.onScroll"];
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "WeddingCard.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener("scroll", onScroll);
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], []);
    /* engine loop: runs only while needed (hero on screen and moving, or music playing) */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            const hero = heroRef.current, btn = musicBtn.current, a = audio.current;
            if (!hero || !a) return;
            const bins = new Uint8Array(32);
            const still = q === "low";
            let raf = 0, sx = 0, sy = 0, beat = 0, heroVis = true;
            const loop = {
                "WeddingCard.useEffect.loop": ()=>{
                    raf = 0;
                    sx += (aim.current.x - sx) * 0.08;
                    sy += (aim.current.y - sy) * 0.08;
                    if (!still) {
                        hero.style.setProperty("--mx", sx.toFixed(3));
                        hero.style.setProperty("--my", sy.toFixed(3));
                    }
                    let en = 0;
                    if (analyser.current && !a.paused) {
                        analyser.current.getByteFrequencyData(bins);
                        let s = 0;
                        for(let i = 0; i < 4; i++)s += bins[i];
                        en = s / 4 / 255;
                    }
                    live.energy += (en - live.energy) * 0.2;
                    if (Math.abs(live.energy - beat) > 0.015) {
                        beat = live.energy;
                        const v = beat.toFixed(2);
                        hero.style.setProperty("--beat", v);
                        btn?.style.setProperty("--beat", v);
                    }
                    const moving = Math.abs(aim.current.x - sx) > 0.001 || Math.abs(aim.current.y - sy) > 0.001;
                    if (heroVis && moving && !still || !a.paused || live.energy > 0.01) raf = requestAnimationFrame(loop);
                }
            }["WeddingCard.useEffect.loop"];
            const kick = {
                "WeddingCard.useEffect.kick": ()=>{
                    if (!raf) raf = requestAnimationFrame(loop);
                }
            }["WeddingCard.useEffect.kick"];
            const onMove = {
                "WeddingCard.useEffect.onMove": (e)=>{
                    aim.current.x = e.clientX / window.innerWidth - 0.5;
                    aim.current.y = e.clientY / window.innerHeight - 0.5;
                    kick();
                }
            }["WeddingCard.useEffect.onMove"];
            const onTilt = {
                "WeddingCard.useEffect.onTilt": (e)=>{
                    if (e.gamma == null || e.beta == null) return;
                    aim.current.x = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
                    aim.current.y = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
                    kick();
                }
            }["WeddingCard.useEffect.onTilt"];
            const io = new IntersectionObserver({
                "WeddingCard.useEffect": ([e])=>{
                    heroVis = e.isIntersecting;
                    if (heroVis) kick();
                }
            }["WeddingCard.useEffect"]);
            io.observe(hero);
            window.addEventListener("pointermove", onMove, {
                passive: true
            });
            window.addEventListener("deviceorientation", onTilt, {
                passive: true
            });
            a.addEventListener("play", kick);
            return ({
                "WeddingCard.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("deviceorientation", onTilt);
                    a.removeEventListener("play", kick);
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], [
        q
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            if (!touring) return;
            let step = 0;
            const go = {
                "WeddingCard.useEffect.go": ()=>document.getElementById(SECTIONS[step % SECTIONS.length][0])?.scrollIntoView({
                        behavior: "smooth"
                    })
            }["WeddingCard.useEffect.go"];
            go();
            const id = setInterval({
                "WeddingCard.useEffect.id": ()=>{
                    step += 1;
                    go();
                    if (step >= SECTIONS.length) setTouring(false);
                }
            }["WeddingCard.useEffect.id"], 3200);
            const stop = {
                "WeddingCard.useEffect.stop": ()=>setTouring(false)
            }["WeddingCard.useEffect.stop"];
            window.addEventListener("wheel", stop, {
                passive: true
            });
            window.addEventListener("touchmove", stop, {
                passive: true
            });
            return ({
                "WeddingCard.useEffect": ()=>{
                    clearInterval(id);
                    window.removeEventListener("wheel", stop);
                    window.removeEventListener("touchmove", stop);
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], [
        touring
    ]);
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
        setTimeout(()=>URL.revokeObjectURL(url), 1000);
    };
    const share = async ()=>{
        const data = {
            title: "Sachin & Sruthy",
            text: "You are invited to the wedding of Sachin & Sruthy on 18 January 2027.",
            url: window.location.href
        };
        try {
            if (navigator.share) await navigator.share(data);
            else await navigator.clipboard.writeText(data.url);
        } catch  {}
    };
    /* hero text pulls into focus once the entrance ends */ const f = (delay, extra = "")=>({
            className: `${open ? "focus-in" : "opacity-0"} ${extra}`,
            style: {
                animationDelay: `${delay}ms`
            }
        });
    const cfg = Q[q];
    const oceanFrag = cfg.oct >= 4 ? FRAG.ocean4 : FRAG.ocean3;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        "data-q": q,
        style: {
            "--blur": `${cfg.blur}px`
        },
        className: `${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cinzel_decorative_507329a6$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].variable} ${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$cormorant_garamond_69e88758$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].variable} shore min-h-screen overflow-x-hidden text-white`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        html{scroll-behavior:smooth}
        .shore{font-family:var(--f-body),Georgia,serif;font-size:clamp(1.05rem,1vw + .85rem,1.25rem);background:#06242E}
        .display{font-family:var(--f-display),Georgia,serif}
        .cv{content-visibility:auto;contain-intrinsic-size:auto 720px}
        .safe-b{bottom:calc(1.25rem + env(safe-area-inset-bottom,0px))}
        .shadow-t{text-shadow:0 2px 18px rgba(0,0,0,.5)}
        .foil{background:linear-gradient(100deg,#C9A25A 20%,#FFF1C9 40%,#E0BC6E 55%,#C9A25A 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:foil 8s linear infinite}
        @keyframes foil{to{background-position:-250% 0}}
        .glass{position:relative;background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.32);box-shadow:0 24px 50px -30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4);-webkit-backdrop-filter:blur(var(--blur)) saturate(1.3);backdrop-filter:blur(var(--blur)) saturate(1.3);transition:transform .2s;color:#fff}
        [data-q=low] .glass{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(10,58,74,.62)}
        .glare::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.3),transparent 45%)}
        .arch{border-radius:999px 999px 24px 24px}
        .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.6rem;border-radius:99px;background:linear-gradient(110deg,#A9803A,#E8C887,#A9803A);color:#2a1d05;font-weight:700;box-shadow:0 10px 25px -10px rgba(0,0,0,.6);transition:transform .2s}
        .btn:hover{transform:translateY(-3px)}
        .music{box-shadow:0 10px 25px -10px rgba(0,0,0,.6),0 0 calc(var(--beat,0)*40px) calc(var(--beat,0)*8px) rgba(255,226,150,.7)}
        button:focus-visible,a:focus-visible{outline:3px solid #9ADBD6;outline-offset:3px}
        .kenburns{animation:kb 30s ease-in-out infinite alternate}
        @keyframes kb{from{transform:scale(1)}to{transform:scale(1.07) translate(-1.2%,-.8%)}}
        .rays{position:absolute;inset:-20% -10% 30% -10%;pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 7%,rgba(255,236,190,.16) 9%,transparent 13% 20%);-webkit-mask-image:linear-gradient(to bottom,#000,transparent 75%);mask-image:linear-gradient(to bottom,#000,transparent 75%);opacity:calc(.5 + var(--beat,0)*.9);animation:rays 18s ease-in-out infinite alternate}
        @keyframes rays{from{transform:translateX(-3%)}to{transform:translateX(3%)}}
        .grain{position:fixed;inset:0;z-index:35;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
        [data-q=low] .grain{display:none}
        .vignette{position:fixed;inset:0;z-index:34;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.35))}
        .focus-in{animation:focus 2.2s cubic-bezier(.2,.7,.2,1) both}
        @keyframes focus{from{filter:blur(10px);opacity:0;transform:scale(1.04)}}
        .draw{fill:rgba(247,231,190,0);stroke:#F7E7BE;stroke-width:1.4;stroke-dasharray:600;stroke-dashoffset:600;animation:draw 3.2s .4s ease forwards}
        @keyframes draw{70%{fill:rgba(247,231,190,0)}to{stroke-dashoffset:0;fill:#F7E7BE}}
        .wave-run{animation:wave 8s linear infinite}
        [data-q=low] .wave-run{animation:none}
        @keyframes wave{to{transform:translateX(-50%)}}
        .reveal{opacity:0;transform:translateY(26px);transition:opacity .9s,transform .9s cubic-bezier(.2,.7,.2,1)}
        .reveal.in{opacity:1;transform:none}
        .rise{animation:rise .9s ease both}
        @keyframes rise{from{opacity:0;transform:translateY(12px)}}
        .unroll{animation:unroll .6s cubic-bezier(.2,.8,.2,1) both}
        @keyframes unroll{from{opacity:0;transform:scale(.8) rotate(-4deg)}}
        .float{animation:float 6s ease-in-out infinite}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .heartbeat{animation:beat 1.4s ease-in-out infinite}
        @keyframes beat{15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}}
        .shoreline{background:linear-gradient(to top,rgba(28,140,153,.85),rgba(154,219,214,.35) 55%,transparent)}
        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal{opacity:1;transform:none}.draw{stroke-dashoffset:0;fill:#F7E7BE}.focus-in{opacity:1}.grain{display:none}}
      `
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 690,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audio,
                src: "/music.mp3",
                preload: "none",
                loop: true,
                onPlay: ()=>{
                    setPlaying(true);
                    actx.current?.resume?.();
                },
                onPause: ()=>setPlaying(false)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 735,
                columnNumber: 7
            }, this),
            !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CinematicEntrance"], {
                onStart: startShow,
                onComplete: ()=>setGate("open")
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 744,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                q: q
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 745,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "grain"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 747,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "vignette"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 748,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: bar,
                    className: "h-full w-full origin-left bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]",
                    style: {
                        transform: "scaleX(0)"
                    }
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 751,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 750,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "fixed top-4 right-4 lg:right-1/2 lg:translate-x-1/2 z-40",
                style: {
                    marginTop: "env(safe-area-inset-top,0px)"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setMenu(!menu),
                        "aria-label": "Menu",
                        "aria-expanded": menu,
                        className: "lg:hidden glass rounded-full p-3",
                        children: menu ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 756,
                            columnNumber: 19
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 756,
                            columnNumber: 27
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 755,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-4 lg:gap-7 glass rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap`,
                        children: [
                            SECTIONS.map(([id, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `#${id}`,
                                    onClick: ()=>setMenu(false),
                                    className: "font-bold hover:text-[#F7E7BE]",
                                    children: label
                                }, id, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 760,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setMenu(false);
                                    setTouring(!touring);
                                },
                                className: "italic text-[#9ADBD6] font-bold",
                                children: touring ? "Stop tour" : "Take the tour"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 762,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 758,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 754,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: musicBtn,
                onClick: toggleMusic,
                "aria-label": playing ? "Pause music" : "Play music",
                className: "btn music fixed right-5 z-40 !p-4 safe-b",
                children: playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 769,
                    columnNumber: 20
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 769,
                    columnNumber: 32
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 768,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "hero",
                sectionRef: heroRef,
                img: "/image1.jpg",
                priority: true,
                para: true,
                motes: "dust",
                rays: true,
                q: q,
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
                                lineNumber: 787,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...f(200, "italic text-lg sm:text-xl shadow-t"),
                                children: "In God's eternal grace and love"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 788,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                ...f(500, "display foil text-[clamp(2.2rem,9vw,5.5rem)] leading-tight my-4"),
                                children: "Sachin & Sruthy"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 789,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...f(900, "text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t"),
                                children: "Together with our families, we joyfully invite you to witness our marriage and share in our happiness."
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 790,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...f(1300, "mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t"),
                                children: [
                                    "Monday, 18 January 2027 · 11:00 AM",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block text-base sm:text-lg text-white/90 italic",
                                        children: VENUE
                                    }, void 0, false, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 795,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 793,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 786,
                        columnNumber: 9
                    }, this),
                    open && cfg.scale > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                        frag: oceanFrag,
                        scale: cfg.scale,
                        fps: cfg.fps,
                        interactive: true,
                        onSlow: downgrade,
                        className: "absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 799,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "shoreline absolute inset-x-0 bottom-0 h-[26svh] z-[5]"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 801,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 773,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                img: "/image2.jpg",
                q: q,
                fallback: "linear-gradient(to bottom,#1C8C99,#0A3A4A)",
                tone: "linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))",
                className: "text-center px-6 py-16 min-h-[16rem] grid place-items-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Blessing, {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 813,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 806,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "countdown",
                img: "/image3.jpg",
                caustics: true,
                q: q,
                onSlow: downgrade,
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
                            lineNumber: 827,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 827,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        delay: 150,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Countdown, {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 828,
                            columnNumber: 29
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 828,
                        columnNumber: 9
                    }, this),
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
                            lineNumber: 834,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 829,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "italic min-h-[2rem] mt-3 shadow-t",
                        "aria-live": "polite",
                        children: wish ? "Sachin will hold Sruthy’s hand when the day arrives." : "Tap the heart"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 836,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 817,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "details",
                img: "/image4.jpg",
                motes: "dust",
                q: q,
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
                            lineNumber: 851,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 851,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                        children: [
                            "The marriage ceremony",
                            "The wedding reception"
                        ].map((title, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 150,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                    className: "arch px-8 pt-20 pb-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl sm:text-3xl font-bold mb-3",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 856,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Monday, 18 January 2027 at 11:00 AM"
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 857,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 italic",
                                            children: VENUE
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 858,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 855,
                                    columnNumber: 15
                                }, this)
                            }, title, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 854,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 852,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: saveDate,
                        className: "btn mt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__["CalendarPlus"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 864,
                                columnNumber: 11
                            }, this),
                            " Add to calendar"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 863,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 842,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "families",
                img: "/image5.jpg",
                motes: "dust",
                q: q,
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
                            lineNumber: 878,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 878,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                        children: FAMILIES.map((fam, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 150,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                    className: "rounded-[2.5rem] p-8 sm:p-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "italic text-[#9ADBD6]",
                                            children: fam.side
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 883,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl sm:text-3xl font-bold my-2",
                                            children: fam.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 884,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: fam.line
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 885,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 italic",
                                            children: fam.siblings
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 886,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 882,
                                    columnNumber: 15
                                }, this)
                            }, fam.name, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 881,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 879,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 869,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "location",
                img: "/image6.jpg",
                q: q,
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
                                lineNumber: 903,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 903,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            delay: 150,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VenueMap, {}, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 904,
                                columnNumber: 31
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 904,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-8 flex flex-wrap justify-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `https://maps.google.com/?q=${MAP_Q}`,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "btn",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 907,
                                            columnNumber: 15
                                        }, this),
                                        " Open in Google Maps"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 906,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: share,
                                    className: "btn",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 910,
                                            columnNumber: 15
                                        }, this),
                                        " Share invitation"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 909,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 905,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 902,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 894,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                img: "/image7.jpg",
                motes: "stars",
                q: q,
                fallback: "linear-gradient(to bottom,#0A3A4A,#06242E)",
                tone: "linear-gradient(rgba(6,36,46,.7),rgba(6,36,46,.85))",
                className: "text-center py-16 px-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "display foil text-2xl",
                        children: "Sachin & Sruthy"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 925,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "italic shadow-t mt-1",
                        children: "With love, we await you."
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 926,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-[#9ADBD6] mt-3 tabular-nums",
                        children: COORDS
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 927,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 917,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 684,
        columnNumber: 5
    }, this);
}
_s11(WeddingCard, "IR6kOxNZW0QucIYsdiGc0vCdXME=");
_c11 = WeddingCard;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ShaderCanvas");
__turbopack_context__.k.register(_c1, "Motes");
__turbopack_context__.k.register(_c2, "Bg");
__turbopack_context__.k.register(_c3, "Section");
__turbopack_context__.k.register(_c4, "Reveal");
__turbopack_context__.k.register(_c5, "Coordinates");
__turbopack_context__.k.register(_c6, "Tilt");
__turbopack_context__.k.register(_c7, "Countdown");
__turbopack_context__.k.register(_c8, "Blessing");
__turbopack_context__.k.register(_c9, "Note");
__turbopack_context__.k.register(_c10, "VenueMap");
__turbopack_context__.k.register(_c11, "WeddingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__1p7py4o._.js.map