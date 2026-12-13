// Pure SVG tire + 6-spoke alloy wheel. Rotation is applied by the parent.
export function TireWheel({ className, caliper = true }: { className?: string; caliper?: boolean }) {
  const lugs = Array.from({ length: 64 });
  const spokes = Array.from({ length: 6 });
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="tz-rubber" cx="50%" cy="45%" r="55%">
          <stop offset="70%" stopColor="#1c1c1c" />
          <stop offset="88%" stopColor="#0e0e0e" />
          <stop offset="100%" stopColor="#050505" />
        </radialGradient>
        <linearGradient id="tz-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f6f8" />
          <stop offset="35%" stopColor="#9aa0a8" />
          <stop offset="55%" stopColor="#5b6068" />
          <stop offset="75%" stopColor="#c9ced5" />
          <stop offset="100%" stopColor="#6e737b" />
        </linearGradient>
        <radialGradient id="tz-barrel" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="80%" stopColor="#1f2022" />
          <stop offset="100%" stopColor="#3a3c40" />
        </radialGradient>
        <linearGradient id="tz-spoke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7d838b" />
          <stop offset="50%" stopColor="#eef1f4" />
          <stop offset="100%" stopColor="#6a6f77" />
        </linearGradient>
      </defs>
      {/* tire */}
      <circle cx="200" cy="200" r="196" fill="url(#tz-rubber)" />
      {lugs.map((_, i) => (
        <rect key={i} x="196" y="6" width="8" height="20" rx="1.5" fill="#262626" transform={`rotate(${(i * 360) / 64} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="172" fill="none" stroke="#2a2a2a" strokeWidth="2" />
      <circle cx="200" cy="200" r="160" fill="none" stroke="#141414" strokeWidth="10" />
      {/* rim */}
      <circle cx="200" cy="200" r="138" fill="url(#tz-metal)" />
      <circle cx="200" cy="200" r="128" fill="url(#tz-barrel)" />
      {caliper && <path d="M 92 150 A 118 118 0 0 1 150 92 L 162 112 A 96 96 0 0 0 112 162 Z" fill="#E21D2B" opacity="0.95" />}
      {spokes.map((_, i) => (
        <g key={i} transform={`rotate(${i * 60} 200 200)`}>
          <path d="M 190 196 L 176 82 Q 200 72 224 82 L 210 196 Z" fill="url(#tz-spoke)" />
          <path d="M 200 196 L 200 80" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="200" cy="200" r="34" fill="url(#tz-metal)" />
      <circle cx="200" cy="200" r="22" fill="#111" />
      <circle cx="200" cy="200" r="16" fill="#E21D2B" />
      {spokes.map((_, i) => (
        <circle key={i} cx="200" cy="172" r="4" fill="#2a2a2a" transform={`rotate(${i * 60 + 30} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="138" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  );
}
