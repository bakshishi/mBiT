/**
 * File: pmr/Channels.tsx
 * Purpose: Channels, frequencies, tones (CTCSS/DCS), and recommended use-cases for PMR446.
 *          Table rows are driven by the shared PMR_CHANNELS source in src/data/bit-config.ts.
 */

import React from 'react'
import { PMR_CHANNELS, TEST_SCHEDULE, type PmrChannelDef } from '../../data/bit-config'

/** Row styling mapped to channel tone */
const rowClassByTone: Record<NonNullable<PmrChannelDef['tone']>, string> = {
  sos: 'bg-emergency-red/10',
  test: 'bg-signal-amber/10',
  backup: 'bg-signal-amber/10',
  mount: 'bg-mesh-green/10',
  call: 'bg-rf-cyan/10',
}

/** Text accent mapped to channel tone */
const textClassByTone: Record<NonNullable<PmrChannelDef['tone']>, string> = {
  sos: 'text-emergency-red',
  test: 'text-signal-amber',
  backup: 'text-signal-amber',
  mount: 'text-mesh-green',
  call: 'text-rf-cyan',
}

/** Badge label for highlighted channels */
const badgeByTone: Record<NonNullable<PmrChannelDef['tone']>, string> = {
  sos: 'SOS / RATUNKOWY',
  test: 'TESTY KRYZYSOWE',
  backup: 'ZAPASOWY TESTOWY',
  mount: 'GÓRY / TURYSTYKA',
  call: 'WYWOŁAWCZY EU',
}

/**
 * PMRChannels
 * Provides channel ranges, key community conventions and tone basics.
 */
export default function PMRChannels() {
  return (
    <section id="kanaly" aria-labelledby="pmr-channels-title" className="mb-10">
      <h2 id="pmr-channels-title" className="text-lg font-display font-bold text-field-text">
        Kanały i tony
      </h2>

      <div className="mt-3 text-sm text-field-muted">
        <p>
          Zakres PMR446: 446.0–446.2 MHz. Kanały 1–8: 446.00625–446.09375 MHz; kanały 9–16: 446.10625–446.19375 MHz
          (odstęp 12.5 kHz).
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card title="Alarm/SOS [zwyczaj środowiskowy]">
            <li>
              Kanał 1 — <span className="font-mono">{PMR_CHANNELS[0].mhz} MHz</span>. <strong className="text-field-text">Bez CTCSS/DCS!</strong> Włączony subton blokuje odbiór wołań bez tonu. Nie zastępuje 112.
            </li>
          </Card>

          <Card title="Kryzys i testy [zwyczaj]">
            <li>Kanał 2 — testy łączności awaryjnej ({TEST_SCHEDULE.dates.join(' / ')}).</li>
            <li>Kanał 12 — zapasowy kanał testowy.</li>
          </Card>

          <Card title="Góry i turystyka [zwyczaj]">
            <li>Kanał 3 — wywoławczy w górach; popularny subton 14 (107.2 Hz) dla ratunkowych scenariuszy.</li>
          </Card>

          <Card title="Rozmowy rodzinne/sąsiedzkie">
            <li>Kanały 7, 11, 14, 16 — zwyczajowo luźne rozmowy i koordynacja lokalna.</li>
          </Card>
        </div>

        {/* Tabela wszystkich 16 kanałów PMR446 generowana z bit-config.ts */}
        <div className="mt-6 overflow-x-auto rounded-lg border border-field-border bg-field-card shadow-sm">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-field-recessed text-field-text border-b border-field-border font-mono text-xs">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Kanał</th>
                <th className="py-2.5 px-3 font-semibold">Częstotliwość</th>
                <th className="py-2.5 px-3 font-semibold">Krok</th>
                <th className="py-2.5 px-3 font-semibold">Zwyczajowe przeznaczenie w PL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-field-border/60 text-field-text">
              {PMR_CHANNELS.map((ch) => {
                const rowCls = ch.tone
                  ? rowClassByTone[ch.tone]
                  : ch.n >= 9
                    ? 'bg-field-recessed/40'
                    : ''
                const numCls = ch.tone ? `font-bold ${textClassByTone[ch.tone]}` : 'font-medium text-field-text'
                const badgeCls = ch.tone ? textClassByTone[ch.tone] : ''
                return (
                  <tr key={ch.n} className={rowCls}>
                    <td className={`py-2 px-3 font-mono ${numCls}`}>{ch.n}</td>
                    <td className={`py-2 px-3 font-mono ${numCls}`}>{ch.mhz} MHz</td>
                    <td className="py-2 px-3 text-xs font-mono text-field-faint">12.5 kHz</td>
                    <td className="py-2 px-3 text-field-muted">
                      {ch.tone ? (
                        <span
                          className={`inline-block rounded border border-current/30 bg-field-card/60 px-1.5 py-0.5 text-xs font-semibold mr-2 font-mono ${badgeCls}`}
                        >
                          {badgeByTone[ch.tone]}
                        </span>
                      ) : null}
                      <span>{ch.note ? `${ch.role} — ${ch.note}` : ch.role}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <ToneBox />

        <p className="mt-3 text-xs text-field-faint">
          Uwaga: powyższe przeznaczenia to praktyki społeczności — nie są urzędowo przypisane. Zawsze najpierw
          nasłuchaj kanału, aby nie przeszkadzać trwającym korespondencjom.
        </p>
      </div>
    </section>
  )
}

/** Simple bordered card list wrapper */
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-field-border bg-field-card p-4 shadow-sm">
      <h3 className="text-sm font-semibold font-display text-field-text">{title}</h3>
      <ul className="mt-2 list-disc pl-5 text-sm text-field-muted space-y-1">{children}</ul>
    </div>
  )
}

/** Tone basics box (CTCSS/DCS) */
function ToneBox() {
  return (
    <div className="mt-5 rounded-lg border border-field-border bg-field-recessed p-4">
      <h3 className="text-sm font-semibold font-display text-field-text">CTCSS/DCS — co to jest?</h3>
      <ul className="mt-2 list-disc pl-5 text-sm text-field-muted space-y-1">
        <li>CTCSS — analogowy ton (67–254 Hz) dodawany do głosu; otwiera squelch tylko przy zgodnym tonie.</li>
        <li>DCS — cyfrowy odpowiednik (ciąg bitów) działający podobnie do CTCSS.</li>
        <li>To filtracja odsłuchu, nie szyfrowanie — każdy może podsłuchać przy wyłączonej blokadzie (Monitor).</li>
      </ul>
    </div>
  )
}
