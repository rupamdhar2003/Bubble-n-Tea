export default function Logo({ size = 40, light = false }) {
  const fill = light ? '#F5E6D3' : '#1A0F08'
  const accent = '#C2410C'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="logoG" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#F5B57B" />
            <stop offset="60%" stopColor={accent} />
            <stop offset="100%" stopColor="#5A1F08" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#logoG)" />
        <circle cx="22" cy="44" r="4" fill={fill} />
        <circle cx="34" cy="48" r="3.5" fill={fill} />
        <circle cx="44" cy="42" r="3" fill={fill} />
        <path d="M22 22 Q 32 12 42 22" stroke="#FAF3E7" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
        <path d="M26 16 Q 32 10 38 16" stroke="#FAF3E7" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
      </svg>
      <span style={{
        fontFamily: 'Fraunces, serif',
        fontWeight: 500,
        fontSize: size * 0.45,
        letterSpacing: '-0.02em',
        color: fill,
        lineHeight: 1,
      }}>
        Bubble <span style={{ color: accent, fontStyle: 'italic' }}>N</span> Tea
      </span>
    </span>
  )
}
