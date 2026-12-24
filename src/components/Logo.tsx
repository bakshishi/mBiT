/**
 * File: Logo.tsx
 * Purpose: Brand logo component with hexagon + radio waves motif, accessible title/desc.
 */

import React from 'react'

/**
 * Logo
 * Renders an inline SVG logo using Tactical RF palette (Signal Amber + Mesh Green node).
 */
export default function Logo(props: { className?: string; title?: string }) {
  const { className, title = 'Mesh Bydgoszcz i Toruń' } = props
  return (
    <span className={className} aria-label={title} role="img">
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        aria-hidden="true"
        focusable="false"
      >
        {/* Tactical Outer Hexagon (subtle tinted fill so waves stay razor sharp) */}
        <polygon
          points="32,4 56,16 56,48 32,60 8,48 8,16"
          style={{ fill: 'var(--signal-amber)', fillOpacity: 0.14, stroke: 'var(--signal-amber)' }}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Inner RF geometric mesh */}
        <polygon
          points="32,13 49,21.5 49,42.5 32,51 15,42.5 15,21.5"
          fill="none"
          style={{ stroke: 'var(--signal-amber)', strokeOpacity: 0.45 }}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Radio Waves */}
        <path
          d="M22 26c3.5-2 6.5-2 10 0s6.5 2 10 0"
          style={{ stroke: 'var(--signal-amber)' }}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M19 33c4.5-2.2 8.5-2.2 13 0s8.5 2.2 13 0"
          style={{ stroke: 'var(--signal-amber)', strokeOpacity: 0.85 }}
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
        />
        {/* Active Node Core */}
        <circle
          cx="32"
          cy="42"
          r="4.5"
          style={{ fill: 'var(--mesh-green)', stroke: 'var(--bg-card)' }}
          strokeWidth="1.5"
        />
      </svg>
    </span>
  )
}
