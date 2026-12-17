(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/entrance/cinematic-entrance.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CinematicEntrance",
    ()=>CinematicEntrance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.3_@babel+core@7.29.19_@opentelemetry+api@1.9.1_@types+node@24.19.5_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.3_@babel+core@7.29.19_@opentelemetry+api@1.9.1_@types+node@24.19.5_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(_s1({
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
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
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('card');
    const started = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const completeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onComplete);
    const startRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onStart);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const twine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicEntrance.useEffect": ()=>{
            completeRef.current = onComplete;
            startRef.current = onStart;
        }
    }["CinematicEntrance.useEffect"], [
        onComplete,
        onStart
    ]);
    /* lock page scroll while the entrance is up */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    /* untying -> opening -> fade -> main page */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    /* the card tilts toward the pointer (or the phone's tilt) */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    const begin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CinematicEntrance.useCallback[begin]": ()=>{
            if (started.current) return;
            started.current = true;
            startRef.current?.();
            navigator.vibrate?.(18);
        }
    }["CinematicEntrance.useCallback[begin]"], []);
    const untie = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/image1.jpg",
                alt: "",
                className: "ce-photo",
                onError: (e)=>e.currentTarget.style.display = 'none'
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 355,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-tone"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 356,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-sun"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Dust, {}, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Shore, {}, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 359,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-vig"
            }, void 0, false, {
                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                lineNumber: 360,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ce-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ce-tilt",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ce-shadow"
                            }, void 0, false, {
                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                lineNumber: 364,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ce-book",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "inside paper",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "face paper",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "frame"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                        lineNumber: 380,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex h-full flex-col items-center text-center",
                                                        style: {
                                                            padding: '13% 8% 0'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 220 64",
                                                                className: "mt-3 w-[62%]",
                                                                role: "img",
                                                                "aria-label": "S and S monogram",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: twine,
                                        className: "twine",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rope"
                                            }, void 0, false, {
                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                lineNumber: 395,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "bow",
                                                viewBox: "0 0 160 96",
                                                "aria-hidden": true,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        className: "loop",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 52 4, 6 12, 14 44 C 20 72, 60 64, 80 46"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        className: "tail",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
                                                                d: "M80 46 C 72 66, 58 80, 44 90",
                                                                w: 6
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/entrance/cinematic-entrance.tsx",
                                                                lineNumber: 402,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rope, {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.3_@babel+core@7.29.19_@opentelemetry+api@1.9.1_@types+node@24.19.5_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.3_@babel+core@7.29.19_@opentelemetry+api@1.9.1_@types+node@24.19.5_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$canvas$2d$confetti$40$1$2e$9$2e$4$2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/canvas-confetti@1.9.4/node_modules/canvas-confetti/dist/confetti.module.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/entrance/cinematic-entrance.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs [app-client] (ecmascript) <export default as CalendarPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.91.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature(), _s11 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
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
/* ======================================================================
   ENGINE: shared live values, quality tiers and ONE animation loop
   ====================================================================== */ /* hold = intro is playing (draw slowly), modal = a dialog covers the page */ const live = {
    energy: 0,
    hold: true,
    modal: false
};
const slow = ()=>live.hold || live.modal;
/* parallax layers register here; the engine moves them (no React, no CSS-variable cascade) */ const hub = {
    items: new Set(),
    dirty: true
};
/* quality tier: 2 = high, 1 = medium, 0 = low. Picked from the device, lowered automatically if frames are slow */ const Q = {
    tier: 2,
    ready: false,
    subs: new Set(),
    init () {
        if (this.ready || ("TURBOPACK compile-time value", "object") === "undefined") return this;
        this.ready = true;
        const n = navigator;
        const cores = n.hardwareConcurrency || 4;
        const mem = n.deviceMemory || 4;
        const coarse = window.matchMedia("(pointer: coarse)").matches;
        let t = 2;
        if (cores <= 4 || mem <= 4 || coarse && window.innerWidth < 700) t = 1;
        if (cores <= 2 || mem <= 2 || n.connection?.saveData) t = 0;
        this.tier = t;
        return this;
    },
    on (fn) {
        this.subs.add(fn);
        return ()=>this.subs.delete(fn);
    },
    drop () {
        if (this.tier > 0) {
            this.tier -= 1;
            this.subs.forEach((f)=>f());
        }
    },
    pick (arr) {
        return arr[this.tier];
    }
};
let _engine = null;
function engine() {
    if (_engine) return _engine;
    const subs = new Set();
    let raf = 0, last = 0, acc = 0, n = 0, cool = 2;
    const tick = (now)=>{
        raf = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        /* frame-time monitor: if the page averages under ~38fps, drop one quality tier */ if (slow()) {
            cool = 2;
            acc = 0;
            n = 0;
        } else {
            acc += dt;
            if (++n >= 90) {
                const avg = acc / n;
                acc = 0;
                n = 0;
                if (cool > 0) cool -= 1;
                else if (avg > 0.026) Q.drop();
            }
        }
        subs.forEach((fn)=>fn(now / 1000, dt, now));
    };
    const start = ()=>{
        if (!raf && subs.size && !document.hidden) {
            last = performance.now();
            raf = requestAnimationFrame(tick);
        }
    };
    const stop = ()=>{
        cancelAnimationFrame(raf);
        raf = 0;
    };
    document.addEventListener("visibilitychange", ()=>document.hidden ? stop() : start());
    _engine = {
        add (fn) {
            subs.add(fn);
            start();
            return ()=>{
                subs.delete(fn);
                if (!subs.size) stop();
            };
        }
    };
    return _engine;
}
const reduced = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* deterministic pseudo-random so decorations never cause hydration mismatches */ const rnd = (i, s = 1)=>{
    const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
    return x - Math.floor(x);
};
const burst = (y = 0.6)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$canvas$2d$confetti$40$1$2e$9$2e$4$2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        particleCount: Q.init().pick([
            45,
            85,
            130
        ]),
        spread: 110,
        origin: {
            y
        },
        colors: GOLD,
        disableForReducedMotion: true
    });
/* ---------- WebGL: shared shader plumbing ---------- */ const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
/* OCT is replaced with the noise octave count for the current quality tier */ const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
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
/* shoreline: water washes in and out, lace foam, wet sand, sun glitter that reacts to the music */ const OCEAN = HEAD + `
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
/* underwater light: ridged-noise caustics, drawn additively over a photo */ const CAUSTICS = HEAD + `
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
*/ function ShaderCanvas({ frag, className = "", style, interactive = false, dprMax = 1, res = 0.65, fps = [
    20,
    30,
    60
] }) {
    _s();
    var _s1 = __turbopack_context__.k.signature();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(_s1({
        "ShaderCanvas.useEffect": ()=>{
            _s1();
            const canvas = ref.current;
            Q.init();
            const gl = canvas.getContext("webgl", {
                premultipliedAlpha: true,
                antialias: false,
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
            const src = frag.split("OCT").join(String(Q.pick([
                2,
                3,
                4
            ])));
            const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, src);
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
            const still = reduced();
            const t0 = performance.now() / 1000;
            let ripple = [
                0,
                0,
                -100
            ], off = null, lastDraw = 0;
            const render = {
                "ShaderCanvas.useEffect.render": (tg)=>{
                    gl.uniform2f(uR, canvas.width, canvas.height);
                    gl.uniform1f(uT, tg - t0);
                    gl.uniform1f(uE, live.energy);
                    gl.uniform4f(uP, ripple[0], ripple[1], ripple[2], 0);
                    gl.clearColor(0, 0, 0, 0);
                    gl.clear(gl.COLOR_BUFFER_BIT);
                    gl.drawArrays(gl.TRIANGLES, 0, 3);
                }
            }["ShaderCanvas.useEffect.render"];
            const resize = {
                "ShaderCanvas.useEffect.resize": ()=>{
                    const s = Math.min(window.devicePixelRatio || 1, dprMax) * res * Q.pick([
                        0.6,
                        0.8,
                        1
                    ]);
                    const w = Math.max(1, Math.round(canvas.clientWidth * s));
                    const h = Math.max(1, Math.round(canvas.clientHeight * s));
                    if (canvas.width !== w || canvas.height !== h) {
                        canvas.width = w;
                        canvas.height = h;
                        gl.viewport(0, 0, w, h);
                        render(performance.now() / 1000); /* resizing clears the buffer, so repaint at once */ 
                    }
                }
            }["ShaderCanvas.useEffect.resize"];
            const frame = {
                "ShaderCanvas.useEffect.frame": (tg, dt, now)=>{
                    const gap = slow() ? 83 : 1000 / Q.pick(fps);
                    if (now - lastDraw < gap - 3) return;
                    lastDraw = now;
                    render(tg);
                }
            }["ShaderCanvas.useEffect.frame"];
            const touch = {
                "ShaderCanvas.useEffect.touch": (ev)=>{
                    const b = canvas.getBoundingClientRect();
                    ripple = [
                        (ev.clientX - b.left) / b.width,
                        1 - (ev.clientY - b.top) / b.height,
                        performance.now() / 1000 - t0
                    ];
                    if (ev.type === "pointerdown") navigator.vibrate?.(8);
                }
            }["ShaderCanvas.useEffect.touch"];
            const lost = {
                "ShaderCanvas.useEffect.lost": (e)=>{
                    e.preventDefault();
                    setFailed(true);
                }
            }["ShaderCanvas.useEffect.lost"];
            /* only animate while on screen */ const io = new IntersectionObserver({
                "ShaderCanvas.useEffect": ([en])=>{
                    if (en.isIntersecting && !still) {
                        if (!off) off = engine().add(frame);
                    } else if (off) {
                        off();
                        off = null;
                    }
                }
            }["ShaderCanvas.useEffect"], {
                rootMargin: "60px"
            });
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
            return ({
                "ShaderCanvas.useEffect": ()=>{
                    off?.();
                    io.disconnect();
                    ro.disconnect();
                    offQ();
                    canvas.removeEventListener("webglcontextlost", lost);
                    canvas.removeEventListener("pointerdown", touch);
                    canvas.removeEventListener("pointermove", touch);
                }
            })["ShaderCanvas.useEffect"];
        }
    }["ShaderCanvas.useEffect"], "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", true), [
        frag,
        interactive,
        dprMax,
        res,
        fps
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        style: {
            touchAction: "pan-y",
            ...style
        },
        className: `${className} ${failed ? "hidden" : ""}`
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 302,
        columnNumber: 10
    }, this);
}
_s(ShaderCanvas, "6BJDGAFGMmcvVJLuYD09IrjUesg=");
_c = ShaderCanvas;
/* ---------- floating dust lit by the sun (or twinkling stars at night) ---------- */ let _sprite = null;
const sprite = ()=>{
    if (_sprite) return _sprite;
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,244,214,1)");
    gr.addColorStop(1, "rgba(255,244,214,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return _sprite = c;
};
function Motes({ variant = "dust", count = 46 }) {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Motes.useEffect": ()=>{
            Q.init();
            const c = ref.current;
            const ctx = c.getContext("2d");
            const still = reduced();
            const stars = variant === "stars";
            const sp = sprite();
            const P = Array.from({
                length: count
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
            let W = 0, H = 0, K = 1, CW = 1, off = null, last = 0;
            const paint = {
                "Motes.useEffect.paint": (t, dt)=>{
                    ctx.clearRect(0, 0, W, H);
                    ctx.globalCompositeOperation = "lighter";
                    const n = Math.ceil(P.length * Q.pick([
                        0.4,
                        0.7,
                        1
                    ]));
                    const sizeK = (CW / 900 + 0.4) * K;
                    for(let i = 0; i < n; i++){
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
                }
            }["Motes.useEffect.paint"];
            const resize = {
                "Motes.useEffect.resize": ()=>{
                    /* dust is soft, so a half-resolution canvas looks identical but costs a quarter of the pixels */ K = stars ? Math.min(window.devicePixelRatio || 1, 1.5) : 0.5;
                    CW = c.clientWidth || 1;
                    W = c.width = Math.max(1, Math.round(CW * K));
                    H = c.height = Math.max(1, Math.round(c.clientHeight * K));
                    paint(performance.now() / 1000, 0);
                }
            }["Motes.useEffect.resize"];
            const frame = {
                "Motes.useEffect.frame": (t, _dt, now)=>{
                    const gap = slow() ? 100 : 1000 / Q.pick([
                        20,
                        30,
                        30
                    ]);
                    if (now - last < gap - 3) return;
                    const dt = Math.min(0.1, (now - last) / 1000);
                    last = now;
                    paint(t, dt);
                }
            }["Motes.useEffect.frame"];
            const io = new IntersectionObserver({
                "Motes.useEffect": ([en])=>{
                    if (en.isIntersecting && !still) {
                        if (!off) {
                            last = performance.now();
                            off = engine().add(frame);
                        }
                    } else if (off) {
                        off();
                        off = null;
                    }
                }
            }["Motes.useEffect"]);
            const ro = new ResizeObserver(resize);
            resize();
            io.observe(c);
            ro.observe(c);
            return ({
                "Motes.useEffect": ()=>{
                    off?.();
                    io.disconnect();
                    ro.disconnect();
                }
            })["Motes.useEffect"];
        }
    }["Motes.useEffect"], [
        variant,
        count
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        "aria-hidden": true,
        className: "absolute inset-0 w-full h-full pointer-events-none",
        style: {
            zIndex: -5
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 388,
        columnNumber: 10
    }, this);
}
_s1(Motes, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c1 = Motes;
/* ---------- photo background: scroll depth + pointer/gyro parallax, readable tint, gradient fallback ---------- */ function Bg({ src, tone, fallback, zoom = false, priority = false }) {
    _s2();
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const layer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const img = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Bg.useEffect": ()=>{
            const im = img.current;
            if (im && im.complete && im.naturalWidth) im.classList.add("ld"); /* cached images fire onLoad before hydration */ 
            if (reduced()) return;
            const host = wrap.current?.parentElement;
            if (!host || !layer.current) return;
            const it = {
                host,
                layer: layer.current,
                dx: zoom ? 22 : 10,
                dy: zoom ? 12 : 6,
                vis: false
            };
            const io = new IntersectionObserver({
                "Bg.useEffect": ([en])=>{
                    it.vis = en.isIntersecting;
                    it.layer.style.willChange = it.vis ? "transform" : "auto"; /* GPU layer only while visible = far less memory */ 
                    hub.dirty = true;
                }
            }["Bg.useEffect"], {
                rootMargin: "120px"
            });
            io.observe(host);
            hub.items.add(it);
            return ({
                "Bg.useEffect": ()=>{
                    io.disconnect();
                    hub.items.delete(it);
                }
            })["Bg.useEffect"];
        }
    }["Bg.useEffect"], [
        zoom
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrap,
        "aria-hidden": true,
        className: "absolute inset-0 -z-10",
        style: {
            background: fallback
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: layer,
                className: "absolute inset-0",
                style: {
                    transform: "scale(1.14)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    ref: img,
                    src: src,
                    alt: "",
                    loading: priority ? "eager" : "lazy",
                    decoding: "async",
                    draggable: false,
                    className: `bgimg w-full h-full object-cover ${zoom ? "kenburns" : ""}`,
                    onLoad: (e)=>e.currentTarget.classList.add("ld"),
                    onError: (e)=>e.currentTarget.style.display = "none"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 415,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 414,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: tone
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 427,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 413,
        columnNumber: 5
    }, this);
}
_s2(Bg, "VGGL0J7B4f48x99ff+50aJJnaqU=");
_c2 = Bg;
function Section({ id, img, tone, fallback, zoom, priority, motes, rays, caustics, deco, className = "", children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: id,
        className: `relative isolate overflow-hidden ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bg, {
                src: img,
                tone: tone,
                fallback: fallback,
                zoom: zoom,
                priority: priority
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 435,
                columnNumber: 7
            }, this),
            caustics && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                frag: CAUSTICS,
                dprMax: 1,
                res: 0.4,
                fps: [
                    12,
                    20,
                    30
                ],
                className: "absolute inset-0 w-full h-full pointer-events-none mbs opacity-70",
                style: {
                    zIndex: -6
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 437,
                columnNumber: 9
            }, this),
            rays && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                "data-beat": true,
                className: "rays",
                style: {
                    zIndex: -5
                }
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 439,
                columnNumber: 16
            }, this),
            motes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Motes, {
                variant: motes,
                count: motes === "stars" ? 90 : 46
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 440,
                columnNumber: 17
            }, this),
            deco,
            children
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 434,
        columnNumber: 5
    }, this);
}
_c3 = Section;
/* ======================================================================
   REALISTIC DECORATIONS: gulls, clouds, palm fronds, petals, bubbles, fish,
   sailboat, shells, moon + shooting stars. All CSS transform/opacity animation
   (runs on the GPU) and automatically paused while off screen.
   ====================================================================== */ /* palm frond drawn procedurally: a curved stem with tapered leaflets on both sides */ function frondPath() {
    let d = "";
    const N = 28;
    for(let i = 0; i < N; i++){
        const t = 0.1 + i / (N - 1) * 0.88;
        const x = 330 * t, y = 60 * t + 170 * t * t;
        const dx = 330, dy = 60 + 340 * t, l = Math.hypot(dx, dy);
        const tx = dx / l, ty = dy / l;
        const len = 18 + 118 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.8) * (1 - 0.3 * t);
        for (const s of [
            -1,
            1
        ]){
            let vx = tx * 0.55 - ty * s * 0.85, vy = ty * 0.55 + tx * s * 0.85 + 0.45;
            const vl = Math.hypot(vx, vy);
            vx /= vl;
            vy /= vl;
            const ex = x + vx * len, ey = y + vy * len + len * 0.18;
            const mx = (x + ex) / 2, my = (y + ey) / 2 + len * 0.12;
            const nx = -vy * len * 0.07, ny = vx * len * 0.07;
            d += `M${x.toFixed(1)} ${y.toFixed(1)}Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`;
        }
    }
    return d;
}
const FROND_D = frondPath();
/* mounts decorations after first paint (faster load) and pauses their animation when off screen */ function Deco({ children, z = -4 }) {
    _s3();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Deco.useEffect": ()=>{
            const el = ref.current;
            const id = setTimeout({
                "Deco.useEffect.id": ()=>setOn(true)
            }["Deco.useEffect.id"], 500);
            const io = new IntersectionObserver({
                "Deco.useEffect": ([e])=>e.isIntersecting ? el.setAttribute("data-run", "") : el.removeAttribute("data-run")
            }["Deco.useEffect"]);
            io.observe(el);
            return ({
                "Deco.useEffect": ()=>{
                    clearTimeout(id);
                    io.disconnect();
                }
            })["Deco.useEffect"];
        }
    }["Deco.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        "aria-hidden": true,
        className: "deco",
        style: {
            zIndex: z
        },
        children: on && children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 488,
        columnNumber: 10
    }, this);
}
_s3(Deco, "s+D2Unuz/a0d0TB1GLikAViXWaI=");
_c4 = Deco;
function Frond({ side = "left", sw = "8s", dl = "0s", w = "clamp(240px,44vw,600px)", top = "-3%" }) {
    const right = side === "right";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute",
        style: {
            top,
            [right ? "right" : "left"]: "-2%",
            width: w,
            transform: right ? "scaleX(-1)" : undefined
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "frondw",
            style: {
                "--sw": sw,
                "--dl": dl
            },
            children: " //coconut leaves"
        }, void 0, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 495,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 494,
        columnNumber: 5
    }, this);
}
_c5 = Frond;
function Gull({ y, s, d, dl, fl = ".55s" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gull mv",
        style: {
            "--y": y,
            "--s": s,
            "--d": d,
            "--dl": dl,
            "--fl": fl
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 60 24",
            fill: "#fff",
            fillOpacity: ".92",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "wl",
                    d: "M30 12Q18 2 2 8Q16 8 30 13Z"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 512,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "wr",
                    d: "M30 12Q42 2 58 8Q44 8 30 13Z"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 513,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M24 12.5Q30 9 36 12.5Q30 15.5 24 12.5Z"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 514,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 511,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 510,
        columnNumber: 5
    }, this);
}
_c6 = Gull;
const Cloud = ({ y, w, h, o, d, dl })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
        className: "cloud mv fx",
        style: {
            "--y": y,
            "--w": w,
            "--h": h,
            "--o": o,
            "--d": d,
            "--dl": dl
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 521,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c7 = Cloud;
function Petals({ n = 14 }) {
    return Array.from({
        length: n
    }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "petal mv thin",
            style: {
                "--x": `${(rnd(i, 1) * 100).toFixed(1)}%`,
                "--s": `${(14 + rnd(i, 2) * 14).toFixed(0)}px`,
                "--d": `${(14 + rnd(i, 3) * 14).toFixed(1)}s`,
                "--dl": `-${(rnd(i, 4) * 26).toFixed(1)}s`,
                "--dx": `${(rnd(i, 5) * 160 - 80).toFixed(0)}px`,
                "--w": `${(2.4 + rnd(i, 6) * 2.4).toFixed(1)}s`,
                color: i % 3 === 0 ? "#FFE3E8" : "#FFF6E0"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 20 28",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 0C17 8 19 19 10 28 1 19 3 8 10 0Z",
                        fill: "currentColor",
                        opacity: ".92"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 540,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 3V25",
                        stroke: "rgba(150,110,60,.35)",
                        strokeWidth: ".8"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 541,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 539,
                columnNumber: 7
            }, this)
        }, i, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 526,
            columnNumber: 5
        }, this));
}
_c8 = Petals;
function Bubbles({ n = 12 }) {
    return Array.from({
        length: n
    }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
            className: "bub mv thin",
            style: {
                "--x": `${(4 + rnd(i, 1) * 92).toFixed(1)}%`,
                "--s": `${(5 + rnd(i, 2) * 12).toFixed(0)}px`,
                "--d": `${(7 + rnd(i, 3) * 8).toFixed(1)}s`,
                "--dl": `-${(rnd(i, 4) * 14).toFixed(1)}s`,
                "--dx": `${(rnd(i, 5) * 40 - 20).toFixed(0)}px`
            }
        }, i, false, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 549,
            columnNumber: 5
        }, this));
}
_c9 = Bubbles;
function Fish({ y, s, d, dl, rev }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `fish mv fx ${rev ? "rev" : ""}`,
        style: {
            "--y": y,
            "--s": s,
            "--d": d,
            "--dl": dl
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 40 20",
            fill: "rgba(222,255,250,.5)",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M2 10Q14-2 30 10Q14 22 2 10Z"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 567,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "tail",
                    d: "M28 10L40 2L37 10L40 18Z"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 568,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "9",
                    cy: "8.5",
                    r: "1.1",
                    fill: "rgba(6,36,46,.6)"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 569,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 566,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 565,
        columnNumber: 5
    }, this);
}
_c10 = Fish;
function Boat({ y, s, d, dl }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "boat mv",
        style: {
            "--y": y,
            "--s": s,
            "--d": d,
            "--dl": dl
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 90 80",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "45",
                    cy: "74",
                    rx: "34",
                    ry: "3",
                    fill: "rgba(0,0,0,.18)"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 579,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 58H82L70 70H20Z",
                    fill: "#F7EBD3"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 580,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 58H82",
                    stroke: "#B88A4A",
                    strokeWidth: "3"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 581,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M44 6V56H14Z",
                    fill: "#fff",
                    fillOpacity: ".95"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 582,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M48 16V56H76Z",
                    fill: "#FFF1D2",
                    fillOpacity: ".95"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 583,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M44 4V58",
                    stroke: "#6B5230",
                    strokeWidth: "1.6"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 584,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/wedding-card.jsx",
            lineNumber: 578,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 577,
        columnNumber: 5
    }, this);
}
_c11 = Boat;
function Starfish({ style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 100",
        className: "absolute",
        style: style,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "50",
                cy: "90",
                rx: "38",
                ry: "6",
                fill: "rgba(0,0,0,.22)"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 593,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 6L61 38L95 38L67 58L78 92L50 71L22 92L33 58L5 38L39 38Z",
                fill: "#E9967A",
                stroke: "#E9967A",
                strokeWidth: "9",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 594,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                fill: "#F8CBA8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "50",
                        cy: "40",
                        r: "2.6"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 596,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "50",
                        cy: "22",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 596,
                        columnNumber: 43
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "72",
                        cy: "42",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 596,
                        columnNumber: 75
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "28",
                        cy: "42",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 597,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "66",
                        cy: "72",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 597,
                        columnNumber: 41
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "34",
                        cy: "72",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 597,
                        columnNumber: 73
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 595,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 592,
        columnNumber: 5
    }, this);
}
_c12 = Starfish;
function Scallop({ style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 100",
        className: "absolute",
        style: style,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "50",
                cy: "94",
                rx: "40",
                ry: "5",
                fill: "rgba(0,0,0,.22)"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 606,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 90L6 42Q50-14 94 42Z",
                fill: "#F4DDBB",
                stroke: "#D9AE82",
                strokeWidth: "2.5",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 607,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 90L20 34M50 90L35 24M50 90L50 20M50 90L65 24M50 90L80 34",
                stroke: "#D9AE82",
                strokeWidth: "2",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 608,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "38",
                y: "86",
                width: "24",
                height: "8",
                rx: "3",
                fill: "#D9AE82"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 609,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 605,
        columnNumber: 5
    }, this);
}
_c13 = Scallop;
function Moon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "moonw",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "moonglow"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 617,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "moon"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 618,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 616,
        columnNumber: 5
    }, this);
}
_c14 = Moon;
const Shoot = ({ x, y, d, dl })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
        className: "shoot mv fx",
        style: {
            "--x": x,
            "--y": y,
            "--d": d,
            "--dl": dl
        }
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 623,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
_c15 = Shoot;
/* ---------- seal: monogram writes itself, venue coordinates type out ---------- */ function Coordinates({ className = "" }) {
    _s4();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Coordinates.useEffect": ()=>{
            if (reduced()) return setText(COORDS);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `glass rounded-3xl px-7 pt-3 pb-4 flex flex-col items-center ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 220 64",
                className: "w-40 sm:w-52",
                role: "img",
                "aria-label": "S and S monogram",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: "110",
                    y: "50",
                    textAnchor: "middle",
                    className: "draw display",
                    fontSize: "46",
                    children: "S & S"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 641,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 640,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "flex items-center gap-2 text-sm sm:text-base tracking-wide tabular-nums min-h-[1.5rem] text-[#F7E7BE]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative flex h-2 w-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inline-flex h-full w-full rounded-full bg-[#9ADBD6] opacity-75 animate-ping"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 645,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative inline-flex h-2 w-2 rounded-full bg-[#9ADBD6]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 646,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 644,
                        columnNumber: 9
                    }, this),
                    text
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 643,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 639,
        columnNumber: 5
    }, this);
}
_s4(Coordinates, "mMfSPvg3kjJBAgiHJD0l85bq0UA=");
_c16 = Coordinates;
/* ---------- reveal on scroll ---------- */ function Reveal({ children, className = "", delay = 0 }) {
    _s5();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Reveal.useEffect": ()=>{
            const io = new IntersectionObserver({
                "Reveal.useEffect": ([e])=>{
                    if (e.isIntersecting) {
                        setOn(true);
                        io.disconnect();
                    }
                }
            }["Reveal.useEffect"], {
                threshold: 0.15
            });
            io.observe(ref.current);
            return ({
                "Reveal.useEffect": ()=>io.disconnect()
            })["Reveal.useEffect"];
        }
    }["Reveal.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        style: {
            transitionDelay: `${delay}ms`
        },
        className: `reveal ${on ? "in" : ""} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 666,
        columnNumber: 5
    }, this);
}
_s5(Reveal, "s+D2Unuz/a0d0TB1GLikAViXWaI=");
_c17 = Reveal;
/* ---------- frosted-glass card that tilts toward the pointer with a moving glare (mouse only, rAF-throttled) ---------- */ function Tilt({ children, className = "" }) {
    _s6();
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const move = (e)=>{
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget, cx = e.clientX, cy = e.clientY;
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(()=>{
            const b = el.getBoundingClientRect();
            const x = (cx - b.left) / b.width - 0.5;
            const y = (cy - b.top) / b.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
            el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
            el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
        });
    };
    const leave = (e)=>{
        cancelAnimationFrame(raf.current);
        e.currentTarget.style.transform = "";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onPointerMove: move,
        onPointerLeave: leave,
        className: `glass glare ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 693,
        columnNumber: 5
    }, this);
}
_s6(Tilt, "1WdRIeIyHRl4gfahK7+kckdLhgU=");
_c18 = Tilt;
function Countdown() {
    _s7();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Countdown.useEffect": ()=>{
            setNow(Date.now());
            const id = setInterval({
                "Countdown.useEffect.id": ()=>setNow(Date.now())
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
    if (now !== null && left === 0) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "display text-3xl",
        children: "Today, two hearts become one."
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 713,
        columnNumber: 42
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-[22rem] sm:max-w-2xl mx-auto",
        children: units.map(([label, value, max])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass relative aspect-square overflow-hidden rounded-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 transition-transform duration-700 ease-out",
                        style: {
                            transform: `translate3d(0,${100 - Math.min(100, value / max * 100)}%,0)`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 1200 40",
                                preserveAspectRatio: "none",
                                className: "wave-run absolute -top-3 h-4 w-[200%]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M0 20Q150 0 300 20T600 20T900 20T1200 20V40H0Z",
                                    fill: "rgba(154,219,214,.45)"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 721,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 720,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-full bg-[rgba(154,219,214,.32)]"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 723,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 719,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex flex-col items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "display text-3xl sm:text-4xl tabular-nums shadow-t",
                                children: now === null ? "··" : value
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 726,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#DDF4F2]",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 727,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 725,
                        columnNumber: 11
                    }, this)
                ]
            }, label, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 717,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 715,
        columnNumber: 5
    }, this);
}
_s7(Countdown, "z7BF03mi9TSA+mHelO7IwQHRwX4=");
_c19 = Countdown;
/* own state, so changing quote or wish never re-renders the whole page */ function Blessings() {
    _s8();
    const [quote, setQuote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
        className: "rise max-w-2xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "italic text-2xl sm:text-3xl shadow-t",
                children: [
                    "“",
                    BLESSINGS[quote][0],
                    "”"
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 744,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "mt-3 text-[#F7E7BE]",
                children: BLESSINGS[quote][1]
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 745,
                columnNumber: 7
            }, this)
        ]
    }, quote, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 743,
        columnNumber: 5
    }, this);
}
_s8(Blessings, "qinsiGU/xM2imnwInxODBGJVYKM=");
_c20 = Blessings;
function Wish() {
    _s9();
    const [wish, setWish] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Wish.useEffect": ()=>{
            if (!wish) return;
            const id = setTimeout({
                "Wish.useEffect.id": ()=>setWish(false)
            }["Wish.useEffect.id"], 3500);
            return ({
                "Wish.useEffect": ()=>clearTimeout(id)
            })["Wish.useEffect"];
        }
    }["Wish.useEffect"], [
        wish
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>{
                    setWish(true);
                    burst(0.7);
                },
                className: "glass heartbeat mt-10 w-16 h-16 rounded-full inline-grid place-items-center",
                "aria-label": "Make a wish for the couple",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                    className: "w-7 h-7",
                    fill: "currentColor"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 764,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 759,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "italic min-h-[2rem] mt-3 shadow-t",
                "aria-live": "polite",
                children: wish ? "Sachin will hold Sruthy’s hand when the day arrives." : "Tap the heart"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 766,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 758,
        columnNumber: 5
    }, this);
}
_s9(Wish, "mi7Yp8PNx6kep7mgAziFyJR2wpk=");
_c21 = Wish;
/* ---------- floating note: opens a short invitation message ---------- */ function Note() {
    _s10();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Note.useEffect": ()=>{
            live.modal = open; /* page animations slow down while the dialog is open */ 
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$canvas$2d$confetti$40$1$2e$9$2e$4$2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
            particleCount: Q.init().pick([
                25,
                40,
                60
            ]),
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: pop,
                "aria-label": "Read a note from Sachin and Sruthy",
                className: "glass float fixed z-40 w-14 h-14 rounded-full grid place-items-center",
                style: {
                    left: "max(.75rem, env(safe-area-inset-left))",
                    bottom: "max(1.25rem, env(safe-area-inset-bottom))"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 795,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 789,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "dialog",
                "aria-label": "A note from Sachin and Sruthy",
                onClick: ()=>setOpen(false),
                className: "scrim fixed inset-0 z-[90] grid place-items-center p-5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "unroll glass arch max-w-sm w-full px-8 pt-16 pb-10 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "display foil text-2xl mb-4",
                            children: "Washed ashore"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 800,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl italic",
                            children: "Our story began by the sea, and we would love for you to be there when it becomes forever."
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 801,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 font-bold",
                            children: "Sachin & Sruthy"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 802,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpen(false),
                            className: "btn mt-6",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 803,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 799,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 798,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 788,
        columnNumber: 5
    }, this);
}
_s10(Note, "e27cRtNMdAs0U0o1oHlS6A8OEBo=");
_c22 = Note;
function WeddingCard() {
    _s11();
    const [gate, setGate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("closed");
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [touring, setTouring] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const audio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const analyser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const actx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const aim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    /* music drives the light: an analyser feeds sun glitter, caustics and the light rays */ const initAudio = ()=>{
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
        } catch  {}
    };
    const askMotion = ()=>{
        const D = window.DeviceOrientationEvent;
        if (D && typeof D.requestPermission === "function") D.requestPermission().catch(()=>{});
    };
    const startShow = ()=>{
        askMotion();
        initAudio();
        audio.current?.play().catch(()=>setPlaying(false));
        requestAnimationFrame(()=>burst()); /* confetti after audio starts so the tap never stutters */ 
    };
    /* quality tier -> data-q on the root, which CSS uses to scale blur, blend modes and effects */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            Q.init();
            const apply = {
                "WeddingCard.useEffect.apply": ()=>{
                    if (root.current) root.current.dataset.q = String(Q.tier);
                }
            }["WeddingCard.useEffect.apply"];
            apply();
            return Q.on(apply);
        }
    }["WeddingCard.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            live.hold = gate !== "open";
            if (gate !== "open") return;
            const id = setTimeout({
                "WeddingCard.useEffect.id": ()=>setTouring(true)
            }["WeddingCard.useEffect.id"], 2000);
            return ({
                "WeddingCard.useEffect": ()=>clearTimeout(id)
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], [
        gate
    ]);
    const toggleMusic = ()=>{
        const a = audio.current;
        if (!a) return;
        initAudio();
        actx.current?.resume?.();
        if (a.paused) a.play().catch(()=>setPlaying(false));
        else a.pause();
    };
    /*
    ONE engine step per frame: smooths pointer / phone-tilt, moves the parallax photo layers,
    writes scroll progress, and pushes music energy to the few elements that use it.
    Nothing here touches React state, and nothing changes CSS variables on the page root.
  */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingCard.useEffect": ()=>{
            const el = root.current;
            const still = reduced();
            const bins = new Uint8Array(64);
            const beatEls = el.querySelectorAll("[data-beat]");
            let sx = 0, sy = 0, shown = 0, sdirty = true;
            const onMove = {
                "WeddingCard.useEffect.onMove": (e)=>{
                    if (e.pointerType === "touch") return;
                    aim.current.x = e.clientX / window.innerWidth - 0.5;
                    aim.current.y = e.clientY / window.innerHeight - 0.5;
                }
            }["WeddingCard.useEffect.onMove"];
            const onTilt = {
                "WeddingCard.useEffect.onTilt": (e)=>{
                    if (e.gamma == null || e.beta == null) return;
                    const nx = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
                    const ny = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
                    if (Math.abs(nx - aim.current.x) + Math.abs(ny - aim.current.y) < 0.004) return;
                    aim.current.x = nx;
                    aim.current.y = ny;
                }
            }["WeddingCard.useEffect.onTilt"];
            const onScroll = {
                "WeddingCard.useEffect.onScroll": ()=>{
                    hub.dirty = true;
                    sdirty = true;
                }
            }["WeddingCard.useEffect.onScroll"];
            const step = {
                "WeddingCard.useEffect.step": ()=>{
                    if (!still) {
                        sx += (aim.current.x - sx) * 0.08;
                        sy += (aim.current.y - sy) * 0.08;
                        const moving = Math.abs(aim.current.x - sx) + Math.abs(aim.current.y - sy) > 0.0008;
                        if (moving || hub.dirty) {
                            hub.dirty = false;
                            const vh = window.innerHeight, rects = [];
                            hub.items.forEach({
                                "WeddingCard.useEffect.step": (it)=>{
                                    if (it.vis) rects.push([
                                        it,
                                        it.host.getBoundingClientRect()
                                    ]);
                                }
                            }["WeddingCard.useEffect.step"]); /* all reads first */ 
                            for (const [it, b] of rects){
                                const k = (b.top + b.height / 2 - vh / 2) / vh;
                                it.layer.style.transform = `translate3d(${(-sx * it.dx).toFixed(2)}px,${(k * -48 - sy * it.dy).toFixed(2)}px,0) scale(1.14)`;
                            }
                        }
                        let en = 0;
                        const a = audio.current;
                        if (analyser.current && a && !a.paused) {
                            analyser.current.getByteFrequencyData(bins);
                            let s = 0;
                            for(let i = 0; i < 8; i++)s += bins[i];
                            en = s / 8 / 255;
                        }
                        live.energy += (en - live.energy) * 0.2;
                        if (Math.abs(live.energy - shown) > 0.025 || live.energy < 0.01 && shown !== 0) {
                            shown = live.energy < 0.01 ? 0 : live.energy;
                            const v = shown.toFixed(2);
                            beatEls.forEach({
                                "WeddingCard.useEffect.step": (n)=>n.style.setProperty("--beat", v)
                            }["WeddingCard.useEffect.step"]);
                        }
                    }
                    if (sdirty) {
                        sdirty = false;
                        const max = document.documentElement.scrollHeight - window.innerHeight;
                        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : 0})`;
                    }
                }
            }["WeddingCard.useEffect.step"];
            const off = engine().add(step);
            window.addEventListener("pointermove", onMove, {
                passive: true
            });
            window.addEventListener("deviceorientation", onTilt);
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            window.addEventListener("resize", onScroll);
            return ({
                "WeddingCard.useEffect": ()=>{
                    off();
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("deviceorientation", onTilt);
                    window.removeEventListener("scroll", onScroll);
                    window.removeEventListener("resize", onScroll);
                }
            })["WeddingCard.useEffect"];
        }
    }["WeddingCard.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
        URL.revokeObjectURL(url);
    };
    /* hero text pulls into focus like a camera rack-focus once the entrance ends */ const focus = (delay = 0)=>({
            className: gate === "open" ? "focus-in" : "opacity-0",
            style: {
                animationDelay: `${delay}ms`
            }
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        "data-q": "2",
        className: "shore min-h-screen text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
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
        .glass{position:relative;background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.32);box-shadow:0 30px 60px -30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4);-webkit-backdrop-filter:blur(var(--blur)) saturate(1.3);backdrop-filter:blur(var(--blur)) saturate(1.3);transition:transform .2s;color:#fff}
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

        /* ---------- responsive ---------- */
        @media (max-height:540px) and (orientation:landscape){.hero{padding-top:5rem!important;padding-bottom:22svh!important}}
        @media (max-width:380px){.shore{font-size:1rem}}

        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal{opacity:1;transform:none;filter:none}.draw{stroke-dashoffset:0;fill:#F7E7BE}.focus-in{opacity:1}.grain{display:none}.deco .mv{display:none}.bgimg{opacity:1}}
      `
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 994,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audio,
                src: "/music.mp3",
                loop: true,
                preload: "metadata",
                onPlay: ()=>{
                    setPlaying(true);
                    actx.current?.resume?.();
                },
                onPause: ()=>setPlaying(false)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1118,
                columnNumber: 7
            }, this),
            gate !== "open" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$entrance$2f$cinematic$2d$entrance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CinematicEntrance"], {
                onStart: startShow,
                onComplete: ()=>setGate("open")
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1127,
                columnNumber: 27
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {}, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "grain"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "vignette"
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-0 inset-x-0 h-1 z-50 bg-white/10 pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: bar,
                    className: "h-full w-full origin-left bg-gradient-to-r from-[#9ADBD6] to-[#F7E7BE]",
                    style: {
                        transform: "scaleX(0)"
                    }
                }, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1136,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "fixed right-4 lg:right-1/2 lg:translate-x-1/2 z-40",
                style: {
                    top: "max(1rem, env(safe-area-inset-top))"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setMenu(!menu),
                        "aria-label": "Menu",
                        "aria-expanded": menu,
                        className: "lg:hidden glass rounded-full p-3",
                        children: menu ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1141,
                            columnNumber: 19
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1141,
                            columnNumber: 27
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${menu ? "flex" : "hidden"} lg:flex flex-col lg:flex-row items-center gap-3 lg:gap-7 glass rounded-3xl lg:rounded-full px-7 py-4 lg:py-3 absolute right-0 top-14 lg:static whitespace-nowrap max-h-[calc(100svh-6rem)] overflow-y-auto`,
                        children: [
                            SECTIONS.map(([id, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `#${id}`,
                                    onClick: ()=>setMenu(false),
                                    className: "font-bold hover:text-[#F7E7BE] py-1.5 lg:py-0",
                                    children: label
                                }, id, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1145,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setMenu(false);
                                    setTouring(!touring);
                                },
                                className: "italic text-[#9ADBD6] font-bold py-1.5 lg:py-0",
                                children: touring ? "Stop tour" : "Take the tour"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1143,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1139,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: toggleMusic,
                "data-beat": true,
                "aria-label": playing ? "Pause music" : "Play music",
                className: "btn music fixed z-40 !p-4",
                style: {
                    right: "max(1.25rem, env(safe-area-inset-right))",
                    bottom: "max(1.25rem, env(safe-area-inset-bottom))"
                },
                children: playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1160,
                    columnNumber: 20
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1160,
                    columnNumber: 32
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "hero",
                img: "/image1.jpg",
                zoom: true,
                priority: true,
                motes: "dust",
                rays: true,
                fallback: "linear-gradient(to bottom,#F6D9A0,#9ADBD6 60%,#1C8C99)",
                tone: "linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.2) 45%,rgba(6,36,46,.55))",
                className: "hero min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-28 pb-[32svh]",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cloud, {
                            y: "6%",
                            w: "46vw",
                            h: "16vh",
                            o: ".5",
                            d: "120s",
                            dl: "-30s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1176,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cloud, {
                            y: "22%",
                            w: "36vw",
                            h: "12vh",
                            o: ".35",
                            d: "160s",
                            dl: "-95s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1177,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "14%",
                            s: "38px",
                            d: "34s",
                            dl: "-6s",
                            fl: ".55s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1178,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "22%",
                            s: "26px",
                            d: "42s",
                            dl: "-24s",
                            fl: ".7s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1179,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "9%",
                            s: "20px",
                            d: "50s",
                            dl: "-38s",
                            fl: ".8s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1180,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Frond, {
                            side: "left",
                            sw: "8s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1181,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Frond, {
                            side: "right",
                            sw: "9.5s",
                            dl: "-3s",
                            w: "clamp(200px,36vw,500px)",
                            top: "-5%"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1182,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1175,
                    columnNumber: 11
                }, this),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 flex flex-col items-center w-full max-w-3xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Coordinates, {
                                className: "mb-8"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...focus(200),
                                className: `${focus(200).className} italic text-lg sm:text-xl shadow-t`,
                                children: "In God's eternal grace and love"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                ...focus(500),
                                className: `${focus(500).className} display foil text-[clamp(2.2rem,9vw,5.5rem)] leading-tight my-4 drop-shadow-[0_4px_24px_rgba(0,0,0,.5)]`,
                                children: "Sachin & Sruthy"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...focus(900),
                                className: `${focus(900).className} text-xl sm:text-2xl max-w-xl leading-relaxed shadow-t`,
                                children: "Together with our families, we joyfully invite you to witness our marriage and share in our happiness."
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                ...focus(1300),
                                className: `${focus(1300).className} mt-6 text-lg sm:text-xl text-[#F7E7BE] shadow-t`,
                                children: [
                                    "Monday, 18 January 2027 · 11:00 AM",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block text-base sm:text-lg text-white/90 italic [overflow-wrap:anywhere]",
                                        children: VENUE
                                    }, void 0, false, {
                                        fileName: "[project]/components/wedding-card.jsx",
                                        lineNumber: 1197,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1195,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShaderCanvas, {
                        frag: OCEAN,
                        interactive: true,
                        dprMax: 1,
                        res: 0.65,
                        fps: [
                            20,
                            30,
                            60
                        ],
                        className: "absolute inset-x-0 bottom-0 w-full h-[34svh] z-[5]"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1200,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                img: "/image2.jpg",
                fallback: "linear-gradient(to bottom,#1C8C99,#0A3A4A)",
                tone: "linear-gradient(rgba(6,36,46,.6),rgba(6,36,46,.6))",
                className: "text-center px-5 sm:px-6 py-16 min-h-[16rem] grid place-items-center",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cloud, {
                            y: "10%",
                            w: "50vw",
                            h: "60%",
                            o: ".28",
                            d: "140s",
                            dl: "-60s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1211,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "30%",
                            s: "30px",
                            d: "38s",
                            dl: "-12s",
                            fl: ".65s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1212,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "52%",
                            s: "22px",
                            d: "46s",
                            dl: "-30s",
                            fl: ".75s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1213,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1210,
                    columnNumber: 11
                }, this),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Blessings, {}, void 0, false, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1217,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "countdown",
                img: "/image3.jpg",
                caustics: true,
                fallback: "linear-gradient(to bottom,#1C8C99,#0A3A4A)",
                tone: "linear-gradient(to bottom,rgba(6,36,46,.5),rgba(6,36,46,.7))",
                className: "text-center px-5 py-16 sm:py-24",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bubbles, {
                            n: 12
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1230,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fish, {
                            y: "22%",
                            s: "46px",
                            d: "46s",
                            dl: "-10s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1231,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fish, {
                            y: "58%",
                            s: "34px",
                            d: "58s",
                            dl: "-33s",
                            rev: true
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1232,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fish, {
                            y: "76%",
                            s: "26px",
                            d: "64s",
                            dl: "-48s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1233,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1229,
                    columnNumber: 11
                }, this),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "display text-2xl sm:text-3xl mb-10 shadow-t",
                            children: "Until we say “I do”"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1237,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        delay: 150,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Countdown, {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1238,
                            columnNumber: 29
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1238,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Wish, {}, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1221,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "details",
                img: "/image4.jpg",
                motes: "dust",
                fallback: "linear-gradient(to bottom,#0A3A4A,#C98F5B)",
                tone: "linear-gradient(to bottom,rgba(6,36,46,.65),rgba(40,22,8,.4) 50%,rgba(6,36,46,.7))",
                className: "px-5 py-16 sm:py-24 text-center",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Frond, {
                            side: "left",
                            sw: "9s",
                            dl: "-2s",
                            w: "clamp(200px,34vw,460px)",
                            top: "-4%"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1252,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Frond, {
                            side: "right",
                            sw: "7.5s",
                            dl: "-5s",
                            w: "clamp(200px,34vw,460px)",
                            top: "-4%"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1253,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Petals, {
                            n: 14
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1254,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1251,
                    columnNumber: 11
                }, this),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "display foil text-3xl sm:text-4xl mb-12",
                            children: "The celebration"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1258,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1258,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                        children: [
                            "The marriage ceremony",
                            "The wedding reception"
                        ].map((title, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 180,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                    className: "arch px-6 sm:px-8 pt-16 sm:pt-20 pb-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl sm:text-3xl font-bold mb-3",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1263,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Monday, 18 January 2027 at 11:00 AM"
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1264,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 italic",
                                            children: VENUE
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1265,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1262,
                                    columnNumber: 15
                                }, this)
                            }, title, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1261,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1259,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: saveDate,
                        className: "btn mt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__["CalendarPlus"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1271,
                                columnNumber: 11
                            }, this),
                            " Add to calendar"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1270,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1243,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "families",
                img: "/image5.jpg",
                motes: "dust",
                fallback: "linear-gradient(to bottom,#C98F5B,#EAD9B0)",
                tone: "linear-gradient(to bottom,rgba(40,22,8,.6),rgba(40,22,8,.45),rgba(40,22,8,.65))",
                className: "px-5 py-16 sm:py-24 text-center",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Starfish, {
                            style: {
                                left: "4%",
                                bottom: "1.5%",
                                width: "clamp(46px,8vw,84px)",
                                transform: "rotate(-18deg)",
                                opacity: 0.95
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1285,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Scallop, {
                            style: {
                                right: "5%",
                                bottom: "1%",
                                width: "clamp(46px,8vw,88px)",
                                transform: "rotate(12deg)",
                                opacity: 0.95
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1286,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Starfish, {
                            style: {
                                right: "22%",
                                top: "3%",
                                width: "clamp(28px,4.5vw,46px)",
                                transform: "rotate(28deg)",
                                opacity: 0.8
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1287,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Petals, {
                            n: 8
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1288,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1284,
                    columnNumber: 11
                }, this),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "display foil text-3xl sm:text-4xl mb-12",
                            children: "Our families"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1292,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1292,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto",
                        children: FAMILIES.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 180,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tilt, {
                                    className: "rounded-[2.5rem] p-6 sm:p-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "italic text-[#9ADBD6]",
                                            children: f.side
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1297,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl sm:text-3xl font-bold my-2",
                                            children: f.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1298,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: f.line
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1299,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 italic",
                                            children: f.siblings
                                        }, void 0, false, {
                                            fileName: "[project]/components/wedding-card.jsx",
                                            lineNumber: 1300,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1296,
                                    columnNumber: 15
                                }, this)
                            }, f.name, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1295,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1293,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                id: "location",
                img: "/image6.jpg",
                fallback: "linear-gradient(to bottom,#EAD9B0,#1C8C99)",
                tone: "linear-gradient(to bottom,rgba(6,36,46,.6),rgba(6,36,46,.5),rgba(6,36,46,.7))",
                className: "px-5 py-16 sm:py-24 text-center",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cloud, {
                            y: "2%",
                            w: "44vw",
                            h: "14vh",
                            o: ".3",
                            d: "150s",
                            dl: "-70s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1316,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boat, {
                            y: "5%",
                            s: "clamp(46px,7vw,84px)",
                            d: "150s",
                            dl: "-45s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1317,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boat, {
                            y: "14%",
                            s: "clamp(28px,4vw,48px)",
                            d: "210s",
                            dl: "-150s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1318,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Gull, {
                            y: "10%",
                            s: "24px",
                            d: "44s",
                            dl: "-20s",
                            fl: ".7s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1319,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1315,
                    columnNumber: 11
                }, this),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "display foil text-3xl sm:text-4xl mb-10",
                                children: "Find your way"
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1324,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1324,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            delay: 150,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass rounded-[2.5rem] p-3 sm:p-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                    title: "Wedding venue map",
                                    className: "w-full h-64 sm:h-80 md:h-96 rounded-[2rem] border-0",
                                    loading: "lazy",
                                    src: `https://maps.google.com/maps?q=${MAP_Q}&z=15&output=embed`
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1327,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/wedding-card.jsx",
                                lineNumber: 1326,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1325,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `https://maps.google.com/?q=${MAP_Q}`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "btn mt-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$91$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/components/wedding-card.jsx",
                                    lineNumber: 1331,
                                    columnNumber: 13
                                }, this),
                                " Open in Google Maps"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1330,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1323,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1308,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                img: "/image7.jpg",
                motes: "stars",
                fallback: "linear-gradient(to bottom,#0A3A4A,#06242E)",
                tone: "linear-gradient(rgba(6,36,46,.7),rgba(6,36,46,.85))",
                className: "text-center py-16 px-5",
                deco: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Deco, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Moon, {}, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1345,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Shoot, {
                            x: "8%",
                            y: "10%",
                            d: "13s",
                            dl: "-4s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1346,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Shoot, {
                            x: "46%",
                            y: "4%",
                            d: "19s",
                            dl: "-12s"
                        }, void 0, false, {
                            fileName: "[project]/components/wedding-card.jsx",
                            lineNumber: 1347,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/wedding-card.jsx",
                    lineNumber: 1344,
                    columnNumber: 11
                }, this),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "display foil text-2xl",
                        children: "Sachin & Sruthy"
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1351,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "italic shadow-t mt-1",
                        children: "With love, we await you."
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1352,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$3_$40$babel$2b$core$40$7$2e$29$2e$19_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$24$2e$19$2e$5_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-[#9ADBD6] mt-3 tabular-nums",
                        children: COORDS
                    }, void 0, false, {
                        fileName: "[project]/components/wedding-card.jsx",
                        lineNumber: 1353,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/wedding-card.jsx",
                lineNumber: 1337,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/wedding-card.jsx",
        lineNumber: 993,
        columnNumber: 5
    }, this);
}
_s11(WeddingCard, "m0ORb03gG0L7W0xEtY0yQ7n6cvE=");
_c23 = WeddingCard;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16, _c17, _c18, _c19, _c20, _c21, _c22, _c23;
__turbopack_context__.k.register(_c, "ShaderCanvas");
__turbopack_context__.k.register(_c1, "Motes");
__turbopack_context__.k.register(_c2, "Bg");
__turbopack_context__.k.register(_c3, "Section");
__turbopack_context__.k.register(_c4, "Deco");
__turbopack_context__.k.register(_c5, "Frond");
__turbopack_context__.k.register(_c6, "Gull");
__turbopack_context__.k.register(_c7, "Cloud");
__turbopack_context__.k.register(_c8, "Petals");
__turbopack_context__.k.register(_c9, "Bubbles");
__turbopack_context__.k.register(_c10, "Fish");
__turbopack_context__.k.register(_c11, "Boat");
__turbopack_context__.k.register(_c12, "Starfish");
__turbopack_context__.k.register(_c13, "Scallop");
__turbopack_context__.k.register(_c14, "Moon");
__turbopack_context__.k.register(_c15, "Shoot");
__turbopack_context__.k.register(_c16, "Coordinates");
__turbopack_context__.k.register(_c17, "Reveal");
__turbopack_context__.k.register(_c18, "Tilt");
__turbopack_context__.k.register(_c19, "Countdown");
__turbopack_context__.k.register(_c20, "Blessings");
__turbopack_context__.k.register(_c21, "Wish");
__turbopack_context__.k.register(_c22, "Note");
__turbopack_context__.k.register(_c23, "WeddingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_1ksiqgd._.js.map