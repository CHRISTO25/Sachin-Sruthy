// Usage: node speed-up.js path/to/your-wedding-card-file
const fs = require("fs");
const file = process.argv[2];
if (!file) { console.error("Usage: node speed-up.js <component file>"); process.exit(1); }
const original = fs.readFileSync(file, "utf8");
const crlf = original.includes("\r\n");
let code = original.replace(/\r\n/g, "\n");
const missing = [];
const swap = (find, make) => {
  const hit = typeof find === "string" ? code.includes(find) : find.test(code);
  if (!hit) return missing.push(String(find));
  code = code.replace(find, typeof make === "function" ? make : () => make);
};
if (code.includes("touchDevice")) { console.log("Already applied."); process.exit(0); }

// helpers
swap("const reduced = () =>", `const touchDevice = () => window.matchMedia("(pointer: coarse)").matches;
const busy = (now) => touchDevice() && now - (live.scrolledAt || 0) < 150; /* rest canvases during a swipe */
const reduced = () =>`);

// 1. optimised, correctly sized photos
swap('} from "lucide-react";', '} from "lucide-react";\nimport Image from "next/image";');
swap(/<img\n[\s\S]*?\/>/, `<Image
          ref={img}
          src={src}
          alt=""
          fill
          sizes="(max-width: 700px) 150vw, 115vw"
          priority={priority}
          draggable={false}
          className={\`bgimg object-cover \${zoom ? "kenburns" : ""}\`}
          onLoad={(e) => e.currentTarget.classList.add("ld")}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />`);

// 2. no JavaScript parallax or music analyser on phones
swap(/if \(reduced\(\)\) return;\n(\s*)const host/, (m, s) => `if (reduced() || touchDevice()) return;\n${s}const host`);
swap(/const still = reduced\(\);\n(\s*)const bins/, (m, s) => `const still = reduced() || touchDevice();\n${s}const bins`);
swap("if (analyser.current || !audio.current) return;", "if (analyser.current || !audio.current || touchDevice()) return;");

// 3. canvases pause while scrolling; hidden ones never start
swap("const gap = slow() ? 83", "if (busy(now)) return;\n      const gap = slow() ? 83");
swap("const gap = slow() ? 100", "if (busy(now)) return;\n      const gap = slow() ? 100");
swap("const onScroll = () => { hub.dirty = true;", "const onScroll = () => { live.scrolledAt = performance.now(); hub.dirty = true;");
swap("Q.init();\n    const gl =", 'Q.init();\n    if (getComputedStyle(canvas).display === "none") return;\n    const gl =');

// 4. no automatic tour on phones (it fights the finger)
swap('if (gate !== "open") return;', 'if (gate !== "open" || touchDevice()) return;');

// 5. music downloads only when played
swap('preload="metadata"', 'preload="none"');

// 6. remove the stray "//coconut leaves" text that shows on the page
swap("} //coconut leaves", "}");

// 7. lighter effects on touch screens
swap("        /* ---------- responsive ---------- */", `        @media (pointer:coarse){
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

        /* ---------- responsive ---------- */`);

if (missing.length) {
  console.error("Nothing changed. These parts were not found:\n" + missing.join("\n"));
  process.exit(1);
}
fs.writeFileSync(file + ".backup", original);
fs.writeFileSync(file, crlf ? code.replace(/\n/g, "\r\n") : code);
console.log("Done. Backup saved as " + file + ".backup");