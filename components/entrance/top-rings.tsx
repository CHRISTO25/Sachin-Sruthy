export function TopRings() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Two interlocked wedding rings" className="relative mb-3 w-32 overflow-visible">
      <defs>
        <linearGradient id="goldRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a6420" />
          <stop offset="40%" stopColor="#f3dc9b" />
          <stop offset="70%" stopColor="#c9a24b" />
          <stop offset="100%" stopColor="#8a6420" />
        </linearGradient>
        <clipPath id="weave">
          <rect x="74" y="52" width="16" height="44" />
        </clipPath>
      </defs>

      <g className="ring-l">
        <circle cx="62" cy="52" r="30" fill="none" stroke="url(#goldRing)" strokeWidth="7" />
      </g>
      <g className="ring-r">
        <circle cx="98" cy="52" r="30" fill="none" stroke="url(#goldRing)" strokeWidth="7" />
      </g>
      {/* left ring passes over the right one at the bottom crossing */}
      <g className="ring-l" clipPath="url(#weave)">
        <circle cx="62" cy="52" r="30" fill="none" stroke="url(#goldRing)" strokeWidth="7" />
      </g>

      <path
        className="animate-twinkle [transform-box:fill-box] [transform-origin:center]"
        d="M62 12 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"
        fill="#fff6d6"
        stroke="#c9a24b"
        strokeWidth="0.8"
      />
      <path d="M40 92 q10-8 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#3fb4bd" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}