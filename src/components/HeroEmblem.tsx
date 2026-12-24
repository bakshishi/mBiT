/**
 * File: src/components/HeroEmblem.tsx
 * Purpose: Theme-adaptive Tactical RF hero SVG emblem matching Logo.tsx and favicon.svg.
 *          Represents the mBiT hexagonal mesh cell, radio mast, RF waves and BiT corridor nodes.
 */

import React from 'react'

export default function HeroEmblem() {
  return (
    <div
      className="w-full h-64 md:h-80 rounded-lg bg-field-recessed border border-field-border/70 flex flex-col items-center justify-center relative overflow-hidden p-4 select-none"
      role="img"
      aria-label="Emblemat sieci mBiT: heksagon z masztem radiowym, falami RF i węzłami Bydgoszcz, Solec Kujawski, Zławieś Wielka, Toruń"
    >
      {/* Subtle tactical coordinate grid background */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="rf-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              style={{ stroke: 'var(--hairline)' }}
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rf-grid)" opacity="0.65" />
      </svg>

      {/* Core emblem */}
      <svg
        viewBox="0 0 280 220"
        className="relative w-full max-w-[260px] h-auto"
        aria-hidden="true"
      >
        {/* Outer Hexagon (matches Logo.tsx) */}
        <polygon
          points="140,12 222,56 222,150 140,194 58,150 58,56"
          style={{ fill: 'var(--bg-card)', stroke: 'var(--signal-amber)' }}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Inner RF Mesh Hexagon */}
        <polygon
          points="140,28 206,64 206,142 140,178 74,142 74,64"
          fill="none"
          style={{ stroke: 'var(--signal-amber)', strokeOpacity: 0.35 }}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Concentric RF waves */}
        <path
          d="M116 74 A 34 34 0 0 1 164 74"
          fill="none"
          style={{ stroke: 'var(--signal-amber)', strokeOpacity: 0.45 }}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M104 86 A 50 50 0 0 1 176 86"
          fill="none"
          style={{ stroke: 'var(--signal-amber)', strokeOpacity: 0.72 }}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M124 88 A 22 22 0 0 1 156 88"
          fill="none"
          style={{ stroke: 'var(--signal-amber)' }}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Lattice Radio Mast */}
        <line x1="140" y1="98" x2="112" y2="162" style={{ stroke: 'var(--text-primary)' }} strokeWidth="3" strokeLinecap="round" />
        <line x1="140" y1="98" x2="168" y2="162" style={{ stroke: 'var(--text-primary)' }} strokeWidth="3" strokeLinecap="round" />
        <line x1="127" y1="128" x2="153" y2="128" style={{ stroke: 'var(--text-primary)' }} strokeWidth="2.2" />
        <line x1="119" y1="146" x2="161" y2="146" style={{ stroke: 'var(--text-primary)' }} strokeWidth="2.2" />
        <line x1="127" y1="128" x2="161" y2="146" style={{ stroke: 'var(--text-primary)', strokeOpacity: 0.7 }} strokeWidth="1.8" />
        <line x1="153" y1="128" x2="119" y2="146" style={{ stroke: 'var(--text-primary)', strokeOpacity: 0.7 }} strokeWidth="1.8" />
        <line x1="140" y1="98" x2="127" y2="128" style={{ stroke: 'var(--text-primary)', strokeOpacity: 0.7 }} strokeWidth="1.8" />
        <line x1="140" y1="98" x2="153" y2="128" style={{ stroke: 'var(--text-primary)', strokeOpacity: 0.7 }} strokeWidth="1.8" />

        {/* Corridor Mesh Links (Bydgoszcz – Solec Kujawski – Zławieś Wielka – Toruń) */}
        <line x1="78" y1="144" x2="116" y2="156" style={{ stroke: 'var(--mesh-green)', strokeOpacity: 0.75 }} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="116" y1="156" x2="140" y2="132" style={{ stroke: 'var(--mesh-green)', strokeOpacity: 0.75 }} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="140" y1="132" x2="168" y2="154" style={{ stroke: 'var(--mesh-green)', strokeOpacity: 0.75 }} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="168" y1="154" x2="202" y2="144" style={{ stroke: 'var(--mesh-green)', strokeOpacity: 0.75 }} strokeWidth="2" strokeDasharray="3 3" />

        {/* Active Beacon Tip */}
        <circle cx="140" cy="96" r="6.5" style={{ fill: 'var(--mesh-green)', stroke: 'var(--bg-card)' }} strokeWidth="2.5" />

        {/* Regional Nodes */}
        <circle cx="78" cy="144" r="4" style={{ fill: 'var(--rf-cyan)', stroke: 'var(--bg-card)' }} strokeWidth="1.5" />
        <circle cx="116" cy="156" r="3.5" style={{ fill: 'var(--signal-amber)', stroke: 'var(--bg-card)' }} strokeWidth="1.5" />
        <circle cx="168" cy="154" r="3.5" style={{ fill: 'var(--signal-amber)', stroke: 'var(--bg-card)' }} strokeWidth="1.5" />
        <circle cx="202" cy="144" r="4" style={{ fill: 'var(--rf-cyan)', stroke: 'var(--bg-card)' }} strokeWidth="1.5" />

        {/* Minimalist label */}
        <text
          x="140"
          y="214"
          textAnchor="middle"
          fontFamily="ui-monospace, Consolas, monospace"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2"
          style={{ fill: 'var(--text-muted)' }}
        >
          mBiT · EU_868 · MESH
        </text>
      </svg>
    </div>
  )
}
