// Pure SVG tire + split-spoke chrome wheel in the Tire Zone logo style
// (chrome rim, neon-green tread). Rotation is applied by the parent.
export function TireWheel({ className, caliper = true, glow = true }: { className?: string; caliper?: boolean; glow?: boolean }) {
  const treads = Array.from({ length: 36 });
  const spokes = Array.from({ length: 6 });
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="tz-rubber" cx="50%" cy="45%" r="55%">
          <stop offset="70%" stopColor="#141414" />
          <stop offset="90%" stopColor="#0a0a0a" />
          <stop offset="100%" stopColor="#030303" />
        </radialGradient>
        <linearGradient id="tz-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#c9ced5" />
          <stop offset="50%" stopColor="#5d626a" />
          <stop offset="70%" stopColor="#e6e9ed" />
          <stop offset="100%" stopColor="#7a8089" />
        </linearGradient>
        <linearGradient id="tz-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dff6e" />
          <stop offset="45%" stopColor="#22d41e" />
          <stop offset="100%" stopColor="#0c9a1c" />
        </linearGradient>
        <radialGradient id="tz-barrel" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#060606" />
          <stop offset="78%" stopColor="#17181a" />
          <stop offset="100%" stopColor="#34363a" />
        </radialGradient>
        <linearGradient id="tz-spoke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#80868e" />
          <stop offset="50%" stopColor="#f4f6f8" />
          <stop offset="100%" stopColor="#686d75" />
        </linearGradient>
        {glow && (
          <filter id="tz-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      {/* tire */}
      <circle cx="200" cy="200" r="196" fill="url(#tz-rubber)" />
      <g filter={glow ? 'url(#tz-glow)' : undefined}>
        <circle cx="200" cy="200" r="193" fill="none" stroke="url(#tz-green)" strokeWidth="3" />
        {treads.map((_, i) => (
          <path
            key={i}
            d="M 200 10 L 208 22 L 202 36 L 210 50"
            fill="none"
            stroke="#22d41e"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
            transform={`rotate(${(i * 360) / treads.length} 200 200)`}
          />
        ))}
        <circle cx="200" cy="200" r="160" fill="none" stroke="#22d41e" strokeOpacity="0.55" strokeWidth="1.4" />
      </g>
      <circle cx="200" cy="200" r="154" fill="none" stroke="#0d0d0d" strokeWidth="10" />

      {/* chrome rim lip */}
      <circle cx="200" cy="200" r="142" fill="url(#tz-metal)" />
      <circle cx="200" cy="200" r="131" fill="#0b0b0b" />
      <circle cx="200" cy="200" r="126" fill="url(#tz-metal)" opacity="0.35" />
      <circle cx="200" cy="200" r="122" fill="url(#tz-barrel)" />
      {caliper && <path d="M 92 150 A 118 118 0 0 1 150 92 L 162 112 A 96 96 0 0 0 112 162 Z" fill="url(#tz-green)" opacity="0.95" />}

      {/* split spokes */}
      {spokes.map((_, i) => (
        <g key={i} transform={`rotate(${i * 60} 200 200)`}>
          <path d="M 193 168 Q 178 130 170 84 Q 182 78 190 80 Q 194 128 203 166 Z" fill="url(#tz-spoke)" />
          <path d="M 207 168 Q 222 130 230 84 Q 218 78 210 80 Q 206 128 197 166 Z" fill="url(#tz-spoke)" opacity="0.85" />
          <path d="M 200 168 L 200 86" stroke="#000" strokeOpacity="0.55" strokeWidth="2" />
        </g>
      ))}

      {/* hub */}
      <circle cx="200" cy="200" r="38" fill="url(#tz-metal)" />
      <circle cx="200" cy="200" r="28" fill="#141414" />
      <circle cx="200" cy="200" r="24" fill="url(#tz-metal)" opacity="0.8" />
      <circle cx="200" cy="200" r="11" fill="url(#tz-green)" />
      {Array.from({ length: 5 }).map((_, i) => (
        <circle key={i} cx="200" cy="182" r="3.4" fill="#0e0e0e" transform={`rotate(${i * 72} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="142" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
    </svg>
  );
}
