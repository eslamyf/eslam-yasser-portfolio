import React from 'react';

export const Logo = ({ size = 36, className = '', showText = false, animated = true }) => {
  return (
    <div className={`ey-brand-logo ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? 'ey-logo-svg animated' : 'ey-logo-svg'}
        style={{ flexShrink: 0, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="ey-primary-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--primary-strong)" />
          </linearGradient>

          <linearGradient id="ey-secondary-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>

        {/* Poster Squircle Badge Container */}
        <rect
          x="6"
          y="6"
          width="88"
          height="88"
          rx="22"
          fill="var(--ink)"
          stroke="var(--ink)"
          strokeWidth="4"
        />

        {/* Letter 'E' Path (Sunset Pink) */}
        <path
          d="M 46 28 H 27 C 23.5 28 21 30.5 21 34 V 66 C 21 69.5 23.5 72 27 72 H 46"
          stroke="url(#ey-primary-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 23 50 H 41"
          stroke="url(#ey-primary-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Letter 'Y' (Sun Yellow) */}
        <path
          d="M 54 28 L 66 48 L 78 28"
          stroke="url(#ey-secondary-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 66 48 V 72"
          stroke="url(#ey-secondary-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Terminal Accent Dot */}
        <circle cx="78" cy="72" r="4" fill="var(--accent)" />

        {/* Subtle Star at Top Right */}
        <path
          d="M 83 18 L 84.5 22.5 L 89 24 L 84.5 25.5 L 83 30 L 81.5 25.5 L 77 24 L 81.5 22.5 Z"
          fill="var(--accent)"
        />
      </svg>

      {showText && (
        <div className="ey-logo-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{
            fontSize: `${Math.round(size * 0.44)}px`,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--text)',
            fontFamily: 'var(--font-body)'
          }}>
            Eslam Yaser
          </span>
          <span style={{
            fontSize: `${Math.round(size * 0.22)}px`,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginTop: '2px'
          }}>
            Full-Stack Dev
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
