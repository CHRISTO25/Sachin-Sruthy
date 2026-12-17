// Usage (from the project folder, after speed-up.js): node speed-up-2.js
const fs = require("fs");
const path = require("path");
const find = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  if (["node_modules", ".next", ".git"].includes(e.name)) return [];
  const p = path.join(dir, e.name);
  return e.isDirectory() ? find(p) : /\.(t|j)sx$/.test(e.name) ? [p] : [];
});
const stop = (msg) => { console.error(msg + "\nNothing was changed."); process.exit(1); };
const files = find(".");
const one = (marker) => {
  const hits = files.filter((f) => fs.readFileSync(f, "utf8").includes(marker));
  if (hits.length !== 1) stop(`Expected one file with "${marker}", found: ${hits.join(", ") || "none"}`);
  return hits[0];
};
const main = one("export default function WeddingCard");
const entrance = one("export function CinematicEntrance");

const patch = (file, edits) => {
  const original = fs.readFileSync(file, "utf8");
  let code = original.replace(/\r\n/g, "\n");
  for (const [a, b] of edits) {
    if (!code.includes(a)) stop(`Not found in ${file}: ${a}`);
    code = code.replace(a, () => b);
  }
  return [file, original.includes("\r\n") ? code.replace(/\n/g, "\r\n") : code];
};

const mainText = fs.readFileSync(main, "utf8");
if (!mainText.includes("const busy")) stop(`speed-up.js has NOT been applied to ${main}. Run: node speed-up.js "${main}"`);
if (fs.readFileSync(entrance, "utf8").includes("const isPhone")) stop("Already applied.");

const out = [
  patch(main, [
    // main page does no drawing on phones while the entrance covers it
    ["touchDevice() && now - (live.scrolledAt || 0) < 150;", "touchDevice() && (live.hold || now - (live.scrolledAt || 0) < 150);"],
    ["askMotion();\n    initAudio();", "if (!touchDevice()) askMotion();\n    initAudio();"],
    ["Q.init().pick([45, 85, 130])", "(touchDevice() ? 40 : Q.init().pick([45, 85, 130]))"],
  ]),
  patch(entrance, [
    ["import type { PointerEvent as ReactPointerEvent } from 'react'", "import type { PointerEvent as ReactPointerEvent } from 'react'\nimport Image from 'next/image'\n\nconst isPhone = () => window.matchMedia('(pointer: coarse)').matches"],
    // water: smaller, lighter, 24 frames a second on phones
    ["gl.shaderSource(s, src)", "gl.shaderSource(s, isPhone() ? src.replace('i<4', 'i<3') : src)"],
    ["const dpr = Math.min(window.devicePixelRatio || 1, 1.5)\n      canvas.width", "const dpr = isPhone() ? 0.6 : Math.min(window.devicePixelRatio || 1, 1.5)\n      canvas.width"],
    ["let raf = 0\n\n    const resize", "let raf = 0\n    let drawn = 0\n\n    const resize"],
    ["const draw = () => {\n      gl.uniform2f", "const draw = () => {\n      if (!still) raf = requestAnimationFrame(draw)\n      const now = performance.now()\n      if (isPhone() && now - drawn < 40) return\n      drawn = now\n      gl.uniform2f"],
    ["gl.drawArrays(gl.TRIANGLES, 0, 3)\n      if (!still) raf = requestAnimationFrame(draw)", "gl.drawArrays(gl.TRIANGLES, 0, 3)"],
    // no dust or tilt on phones
    ["if (!c || !ctx) return\n", "if (!c || !ctx || isPhone()) return\n"],
    ["const el = root.current\n    if (!el) return", "const el = root.current\n    if (!el || isPhone()) return"],
    // optimised opening photo
    [`<img src="/image1.jpg" alt="" className="ce-photo" onError={(e) => (e.currentTarget.style.display = 'none')} />`,
     `<div className="ce-photo">\n        <Image src="/image1.jpg" alt="" fill priority sizes="(max-width: 700px) 150vw, 115vw" style={{ objectFit: 'cover' }} />\n      </div>`],
    // remove the costly effects on phones
    ["        @media (prefers-reduced-motion:reduce){.ce *", `        @media (pointer:coarse){
          .ce-photo,.ce-sun{animation:none}
          .ce-sun{mix-blend-mode:normal}
          .paper::before,.glare{display:none}
          .ce-shadow,.foil{filter:none}
          .ce-tilt{animation-name:ce-rise}
          .ce[data-stage=opening] .rk,.ce[data-stage=fade] .rk{animation-name:ce-show}
        }
        @keyframes ce-rise{from{opacity:0;margin-top:3rem}}
        @keyframes ce-show{from{opacity:0;transform:scale(1.05)}to{opacity:1}}
        @media (prefers-reduced-motion:reduce){.ce *`],
  ]),
];
for (const [file, code] of out) { fs.writeFileSync(file, code); console.log("Updated " + file); }
console.log("Done.");