/**
 * File: src/pages/cb/Legal.tsx
 * Purpose: Legal framework for CB in Poland (power, modes, channels, compliance).
 */

import React from 'react'

/**
 * CbLegal
 * Summarizes Polish/EU rules for legal CB usage.
 */
export default function CbLegal() {
  return (
    <div className="rounded-lg border border-field-border bg-field-card p-5 shadow-sm">
      <h3 className="text-xl font-bold font-display text-field-text">Prawo i ograniczenia (Polska/EU)</h3>
      <ul className="mt-3 space-y-2 text-sm text-field-muted list-disc pl-5">
        <li>
          Pasmo: ok. 26.960–27.410 MHz (40 kanałów, odstęp 10 kHz z przerwami 20 kHz po kanałach 3, 7, 11, 15 i 19). Legalność bez pozwoleń pod
          warunkiem zgodności urządzenia z normami i posiadania deklaracji zgodności producenta.
        </li>
        <li>
          <strong className="text-field-text">Standard „zer” (PL) vs „piątek” (CEPT):</strong> w Polsce na AM pracujemy w „zerach” (np. K19 = <code className="font-mono text-xs">27.180 MHz</code>, K28 = <code className="font-mono text-xs">27.280 MHz</code>). W radiu multistandardowym ustaw region <strong className="text-field-text">PL</strong>.
        </li>
        <li>Moc: do 4 W (AM/FM). Dla SSB: do 12 W PEP.</li>
        <li>Modulacje: AM, FM oraz SSB (LSB/USB w kanałach DX).</li>
        <li>
          Unikaj modyfikacji zwiększających moc lub pracy poza pasmem — grożą kary administracyjne.
        </li>
      </ul>
      <p className="mt-3 text-xs text-field-faint">
        Dla kierowców korzystanie z CB w ruchu drogowym jest dozwolone. Aktualne brzmienie krajowego rozporządzenia o urządzeniach bez pozwolenia zawsze weryfikuj w BIP UKE.
      </p>
    </div>
  )
}
