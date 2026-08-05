export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role="img"
      aria-label="ClipSaver logo"
    >
      <defs>
        <linearGradient id="lg-tile" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#16121F" />
          <stop offset="1" stopColor="#0A0812" />
        </linearGradient>
        <linearGradient id="lg-glyph" x1="150" y1="90" x2="360" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9D8CFF" />
          <stop offset="0.6" stopColor="#7C6BFF" />
          <stop offset="1" stopColor="#46C8FF" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill="url(#lg-tile)" />
      <rect x="2" y="2" width="508" height="508" rx="114" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="4" fill="none" />
      {/* Video clip: a frame with a play triangle */}
      <rect x="152" y="96" width="208" height="152" rx="24" stroke="url(#lg-glyph)" strokeWidth="26" fill="none" />
      <path d="M236 144 L236 200 L292 172 Z" fill="#46C8FF" />
      {/* Save arrow: shaft + chevron feeding into a catch tray */}
      <path d="M256 276 L256 340" stroke="url(#lg-glyph)" strokeWidth="40" strokeLinecap="round" />
      <path
        d="M196 318 L256 378 L316 318"
        stroke="url(#lg-glyph)"
        strokeWidth="40"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M168 412 L344 412" stroke="#F2F2F8" strokeOpacity="0.9" strokeWidth="30" strokeLinecap="round" />
    </svg>
  );
}
