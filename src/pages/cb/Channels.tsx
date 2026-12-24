/**
 * File: src/pages/cb/Channels.tsx
 * Purpose: Channels overview and common community conventions.
 */

import React from 'react'
import { CB_KEY_CHANNELS } from '../../data/bit-config'

/**
 * CbChannels
 * Lists key CB channels from shared bit-config.ts.
 */
export default function CbChannels() {
  return (
    <div className="rounded-lg border border-field-border bg-field-card p-5 shadow-sm">
      <h3 className="text-xl font-bold font-display text-field-text">Kanały i typowe zastosowania w Polsce (raster PL „zera”)</h3>
      <p className="mt-2 text-xs text-field-muted">
        W Polsce na AM stosujemy standard <strong className="text-field-text">„zer” (PL)</strong> — końcówka częstotliwości <code className="font-mono">.xx0</code>. W nawiasach podano europejski raster CEPT („piątki”). W radiu multistandardowym wybierz region <strong className="text-field-text">PL</strong>.
      </p>
      <ul className="mt-4 grid gap-3 text-sm">
        {CB_KEY_CHANNELS.map((ch) => {
          const boxClass =
            ch.tone === 'sos'
              ? 'bg-emergency-red/10 border-emergency-red/30'
              : ch.tone === 'amber'
                ? 'bg-signal-amber/10 border-signal-amber/30'
                : 'bg-field-recessed border-field-border'
          const titleClass =
            ch.tone === 'sos'
              ? 'text-emergency-red'
              : ch.tone === 'amber'
                ? 'text-signal-amber'
                : 'text-field-text'
          return (
            <li
              key={ch.channel}
              className={`p-2.5 rounded border flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${boxClass}`}
            >
              <span className={`font-mono font-bold ${titleClass}`}>
                {ch.channel} · {ch.plMhz} MHz {ch.mode}
                {ch.ceptMhz ? ` (CEPT: ${ch.ceptMhz})` : ''}
              </span>
              <span className={`${ch.tone === 'sos' ? 'text-emergency-red font-medium' : 'text-field-muted'} text-xs sm:text-sm`}>
                {ch.description}
              </span>
            </li>
          )
        })}
        <li className="p-2.5 rounded bg-field-recessed border border-field-border flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span className="font-mono font-bold text-field-text">Kanały 12 i 30 (FM)</span>
          <span className="text-field-muted text-xs sm:text-sm">Praca w modulacji FM (czystszy dźwięk bez szumów AM)</span>
        </li>
        <li className="p-2.5 rounded bg-field-recessed border border-field-border flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span className="font-mono font-bold text-rf-cyan">Kanały 16, 36–40 (SSB USB)</span>
          <span className="text-field-muted text-xs sm:text-sm">Łączności dalekosiężne DX (wymaga radia z SSB)</span>
        </li>
      </ul>
      <p className="mt-4 text-xs font-mono text-field-muted border-t border-field-border/60 pt-3">
        Zasada operacyjna: Poza kanałem 9, przeznaczenia to zwyczaje środowiskowe. Zwyczajowo rozmowy przenosi się poza kanał wywoławczy 28 lub drogowy 19. Zanim naciśniesz PTT — nasłuchaj przez 5 sekund!
      </p>
    </div>
  )
}
