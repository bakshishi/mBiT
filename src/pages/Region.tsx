/**
 * File: src/pages/Region.tsx
 * Purpose: Regional operational hub for Bydgoszcz & Toruń (BiT) and the
 *          Solec Kujawski (DK10) – Zławieś Wielka (DK80) corridor.
 */

import React from 'react'
import { NavLink } from 'react-router'
import { MapPin, Radio, ShieldAlert, ArrowRight, ExternalLink, Printer } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageToc, { TocItem } from '../components/PageToc'
import { BIT_CONFIG_META, CB_KEY_CHANNELS, MESH_PRESETS } from '../data/bit-config'

interface Sp2Repeater {
  callsign: string
  qth: string
  bandMode: string
  txOut: string
  rxIn: string
  ctcss: string
  status: string
}

/**
 * Repeater parameters compiled from public listings — EVERY entry must be verified on air.
 * Historic SR2B (145.750 MHz) is intentionally excluded from active operational plans.
 */
const sp2Repeaters: Sp2Repeater[] = [
  { callsign: 'SR2BG', qth: 'Bydgoszcz (JO93AC)', bandMode: '2 m / FM', txOut: '145.725', rxIn: '145.125 (−0,6)', ctcss: '67,0 / 67,0 Hz', status: 'DO POTWIERDZENIA' },
  { callsign: 'SR2BY', qth: 'Bydgoszcz (JO83XC)', bandMode: '70 cm / FM', txOut: '438.725', rxIn: '431.125 (−7,6)', ctcss: '67,0 / brak', status: 'DO POTWIERDZENIA (raporty o wyłączaniu)' },
  { callsign: 'SR2UVF', qth: 'Bydgoszcz (JO93BD)', bandMode: '70 cm / C4FM, DMR, D-STAR', txOut: '438.9375', rxIn: '431.3375 (−7,6)', ctcss: 'cyfrowy', status: 'DO POTWIERDZENIA' },
  { callsign: 'SR2BC', qth: 'Bydgoszcz', bandMode: '70 cm / DMR, C4FM', txOut: '439.2875', rxIn: '431.6875 (−7,6)', ctcss: 'cyfrowy', status: 'DO POTWIERDZENIA' },
  { callsign: 'SR2T', qth: 'Toruń (JO93IA)', bandMode: '2 m / FM + FM-Poland', txOut: '145.775', rxIn: '145.175 (−0,6)', ctcss: 'brak', status: 'DO POTWIERDZENIA' },
  { callsign: 'SR2K', qth: 'Toruń (JO93HB)', bandMode: '2 m / FM', txOut: '145.7125', rxIn: '145.1125 (−0,6)', ctcss: '88,5 / 88,5 Hz', status: 'DO POTWIERDZENIA' },
  { callsign: 'SR2SWR', qth: 'Toruń (JO93HA)', bandMode: '70 cm / FM + FM-Poland', txOut: '438.775', rxIn: '431.175 (−7,6)', ctcss: '88,5 / 88,5 Hz', status: 'DO POTWIERDZENIA' },
]

export default function RegionPage() {
  const toc: TocItem[] = [
    { id: 'korytarz', label: 'Korytarz BiT (Solec Kuj. / Zławieś W.)' },
    { id: 'ustawienia', label: 'Ustawienia regionalne' },
    { id: 'przemienniki', label: 'Przemienniki SP2' },
    { id: 'rtv', label: 'Obiekty RTV (nasłuch)' },
    { id: 'szablon', label: 'Szablon tabeli lokalnej' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <PageHeader
        title="Region BiT — Bydgoszcz, Toruń, Solec Kujawski, Zławieś Wielka"
        subtitle="Lokalna specyfika łączności w Dolinie Dolnej Wisły: teren, korytarz między miastami, przemienniki SP2 i szablon tabeli węzłów bez danych prywatnych."
      />

      <PageToc items={toc} />

      {/* 1. Korytarz między miastami */}
      <section id="korytarz" aria-labelledby="korytarz-title" className="scroll-mt-24 mb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-signal-amber mb-1">
          <MapPin size={14} aria-hidden="true" />
          <span>Topografia i propagacja</span>
        </div>
        <h2 id="korytarz-title" className="text-xl sm:text-2xl font-bold font-display text-field-text mb-3">
          Korytarz {BIT_CONFIG_META.corridorLabel}
        </h2>
        <p className="text-sm text-field-muted max-w-3xl mb-4">
          Odległość w linii prostej między centrami Bydgoszczy i Torunia to ponad 40 km (z Fordonu do Torunia ok. 33 km).
          W pasmach 446 MHz i 868 MHz o łączności decydują nie tylko moc nadajnika, ale przede wszystkim <strong className="text-field-text">wysokość anteny, czysta strefa Fresnela oraz tłumienie lasów</strong>.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-field-border bg-field-card p-5">
            <span className="inline-block rounded bg-signal-amber/15 text-signal-amber text-[11px] font-mono font-semibold px-2 py-0.5 mb-2">
              POŁUDNIOWY BRZEG · DK10
            </span>
            <h3 className="text-lg font-bold font-display text-field-text">Solec Kujawski i Puszcza Bydgoska</h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-field-muted list-disc pl-5">
              <li>Zwarte lasy sosnowe i wydmy na wschód od Solca silnie tłumią fale 446 MHz i 868 MHz na trasie przyziemnej w stronę Torunia.</li>
              <li>Dla łączności LoRa lepszym kierunkiem jest otwarty przeskok <strong className="text-field-text">przez koryto Wisły</strong> (ku Fordonowi lub Złejwsi Wielkiej).</li>
              <li>W łączności mobilnej wzdłuż zalesionych odcinków DK10 niezastąpionym uzupełnieniem jest <strong className="text-field-text">CB Radio (27 MHz PL, K19 / K28)</strong>.</li>
            </ul>
          </article>

          <article className="rounded-xl border border-field-border bg-field-card p-5">
            <span className="inline-block rounded bg-mesh-green/15 text-mesh-green text-[11px] font-mono font-semibold px-2 py-0.5 mb-2">
              PÓŁNOCNY BRZEG · DK80
            </span>
            <h3 className="text-lg font-bold font-display text-field-text">Zławieś Wielka i krawędź wysoczyzny</h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-field-muted list-disc pl-5">
              <li>Miejscowość leży nisko w pradolinie, ale na północ od DK80 wznosi się krawędź wysoczyzny — naturalny punkt z dobrą ekspozycją na dolinę.</li>
              <li>Węzeł przekaźnikowy umieszczony wysoko na tym odcinku może jednocześnie obsłużyć Fordon, Solec Kujawski i zachodni Toruń.</li>
              <li>Przy budowie stałych stacji 868 MHz (zwłaszcza w pobliżu nadajników komórkowych) warto rozważyć <strong className="text-field-text">filtr pasmowy SAW 868/869 MHz</strong> i pilnować limitu 500 mW ERP.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 2. Ustawienia regionalne */}
      <section id="ustawienia" aria-labelledby="ustawienia-title" className="scroll-mt-24 mb-10">
        <h2 id="ustawienia-title" className="text-xl font-bold font-display text-field-text mb-3">
          Ustawienia regionalne (stan: {BIT_CONFIG_META.updatedAt})
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-field-border bg-field-card p-4">
            <p className="text-[11px] font-mono uppercase text-mesh-green font-semibold">Meshtastic ({MESH_PRESETS.meshtastic.region})</p>
            <p className="mt-1 font-mono text-sm font-bold text-field-text">{MESH_PRESETS.meshtastic.summary}</p>
            <p className="mt-1 text-xs text-field-muted">
              Domyślnie zostawiamy {MESH_PRESETS.meshtastic.preset}; w części kraju testowany jest {MESH_PRESETS.meshtastic.altPreset} (presety się nie słyszą).
            </p>
          </div>
          <div className="rounded-lg border border-field-border bg-field-card p-4">
            <p className="text-[11px] font-mono uppercase text-rf-cyan font-semibold">MeshCore (region: {MESH_PRESETS.meshcore.regionCode})</p>
            <p className="mt-1 font-mono text-sm font-bold text-field-text">{MESH_PRESETS.meshcore.summary}</p>
            <p className="mt-1 text-xs text-field-muted">
              CLI: <code className="font-mono">{MESH_PRESETS.meshcore.hashModeCli}</code> (firmware ≥ 1.14.1). Mapa pokrycia:{' '}
              <a className="text-signal-amber hover:underline" href="https://bzg.meshmapper.net" target="_blank" rel="noopener noreferrer">bzg.meshmapper.net</a>.
            </p>
          </div>
          <div className="rounded-lg border border-field-border bg-field-card p-4">
            <p className="text-[11px] font-mono uppercase text-signal-amber font-semibold">CB Radio (PL „zera”)</p>
            <p className="mt-1 font-mono text-sm font-bold text-field-text">K19: {CB_KEY_CHANNELS[1].plMhz} · K28: {CB_KEY_CHANNELS[2].plMhz} AM</p>
            <p className="mt-1 text-xs text-field-muted">
              [ZWYCZAJ] K9 ({CB_KEY_CHANNELS[0].plMhz} AM) wyłącznie ratunkowy; nie zastępuje 112.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Przemienniki SP2 */}
      <section id="przemienniki" aria-labelledby="przemienniki-title" className="scroll-mt-24 mb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-rf-cyan mb-1">
          <Radio size={14} aria-hidden="true" />
          <span>Służba amatorska SP2</span>
        </div>
        <h2 id="przemienniki-title" className="text-xl font-bold font-display text-field-text mb-2">
          Przemienniki SP2 — Bydgoszcz i Toruń
        </h2>
        <p className="text-xs sm:text-sm text-field-muted mb-3">
          <strong>Prawo:</strong> nadawanie (TX) wymaga ważnego pozwolenia radiowego UKE. Sam nasłuch (RX) jest w Polsce legalny bez pozwolenia.
          Historyczny przemiennik <strong>SR2B (145.750 MHz)</strong> nie powinien być uwzględniany w aktualnych planach awaryjnych jako czynna stacja.
          Bieżące statusy zawsze sprawdzaj na{' '}
          <a className="text-signal-amber hover:underline inline-flex items-center gap-0.5" href="https://przemienniki.eu" target="_blank" rel="noopener noreferrer">
            przemienniki.eu <ExternalLink size={12} aria-hidden="true" />
          </a>.
        </p>

        <div className="overflow-x-auto rounded-lg border border-field-border bg-field-card shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
            <thead className="bg-field-recessed text-field-text border-b border-field-border font-mono text-[11px] uppercase">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Znak</th>
                <th className="py-2.5 px-3 font-semibold">QTH</th>
                <th className="py-2.5 px-3 font-semibold">Pasmo / tryb</th>
                <th className="py-2.5 px-3 font-semibold">Wyjście (słuchasz)</th>
                <th className="py-2.5 px-3 font-semibold">Wejście (nadajesz)</th>
                <th className="py-2.5 px-3 font-semibold">CTCSS</th>
                <th className="py-2.5 px-3 font-semibold">Weryfikacja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-field-border/60 font-mono text-xs">
              {sp2Repeaters.map((r) => (
                <tr key={r.callsign}>
                  <td className="py-2 px-3 font-bold text-rf-cyan">{r.callsign}</td>
                  <td className="py-2 px-3 font-sans text-field-text">{r.qth}</td>
                  <td className="py-2 px-3 font-sans text-field-muted">{r.bandMode}</td>
                  <td className="py-2 px-3 text-field-text font-semibold">{r.txOut} MHz</td>
                  <td className="py-2 px-3 text-field-muted">{r.rxIn}</td>
                  <td className="py-2 px-3 text-field-muted">{r.ctcss}</td>
                  <td className="py-2 px-3 font-sans text-[11px] text-signal-amber font-medium">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Obiekty RTV (nasłuch) */}
      <section id="rtv" aria-labelledby="rtv-title" className="scroll-mt-24 mb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-field-muted mb-1">
          <ShieldAlert size={14} aria-hidden="true" />
          <span>Odbiór komunikatów</span>
        </div>
        <h2 id="rtv-title" className="text-xl font-bold font-display text-field-text mb-3">
          Obiekty nadawcze RTV (nie mylić z przemiennikami amatorskimi)
        </h2>
        <div className="grid gap-4 md:grid-cols-2 text-sm text-field-muted">
          <div className="rounded-lg border border-field-border bg-field-card p-4">
            <h3 className="font-bold text-field-text">RTCN Trzeciewiec (gm. Dobrcz)</h3>
            <p className="mt-1 text-xs leading-relaxed">
              Główny obiekt nadawczy FM/TV regionu (maszt ok. 320 m). Służy do odbioru oficjalnych komunikatów radiowych i telewizyjnych — nie posiada czynnego amatorskiego przemiennika głosowego w aktualnych wykazach (DO POTWIERDZENIA dla ewentualnych bramek APRS/Mesh).
            </p>
          </div>
          <div className="rounded-lg border border-field-border bg-field-card p-4">
            <h3 className="font-bold text-field-text">RCN Solec Kujawski (fale długie 225 kHz)</h3>
            <p className="mt-1 text-xs leading-relaxed">
              Nadajnik Programu I Polskiego Radia na falach długich (LW 225 kHz). Niezawodne źródło informacji państwowych w trakcie rozległego blackoutu (wymaga prostego radia bateryjnego z zakresem LW).
            </p>
          </div>
        </div>
      </section>

      {/* 5. Szablon tabeli lokalnej */}
      <section id="szablon" aria-labelledby="szablon-title" className="scroll-mt-24 mb-10">
        <h2 id="szablon-title" className="text-xl font-bold font-display text-field-text mb-2">
          Szablon tabeli węzłów do uzupełnienia przez społeczność
        </h2>
        <p className="text-xs sm:text-sm text-field-muted mb-3">
          Dla prywatności i bezpieczeństwa <strong className="text-field-text">nie podajemy adresów prywatnych, nazwisk ani dokładnych współrzędnych domów</strong> — wyłącznie strefę/dzielnicę i 4–6-znakowy lokator QTH.
        </p>
        <div className="overflow-x-auto rounded-lg border border-field-border bg-field-card">
          <table className="w-full text-left text-xs border-collapse min-w-[680px]">
            <thead className="bg-field-recessed text-field-text border-b border-field-border font-mono text-[11px] uppercase">
              <tr>
                <th className="py-2 px-3">Strefa / gmina</th>
                <th className="py-2 px-3">System</th>
                <th className="py-2 px-3">Nazwa / prefix</th>
                <th className="py-2 px-3">Parametry</th>
                <th className="py-2 px-3">Zasilanie</th>
                <th className="py-2 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-field-border/60 text-field-muted">
              <tr>
                <td className="py-2 px-3 font-medium text-field-text">Bydgoszcz — Fordon</td>
                <td className="py-2 px-3">MeshCore / Meshtastic</td>
                <td className="py-2 px-3 font-mono">[2B prefix / ShortName]</td>
                <td className="py-2 px-3 font-mono">869.618 / 869.525 MHz</td>
                <td className="py-2 px-3">[UPS / Solar]</td>
                <td className="py-2 px-3 text-signal-amber">DO POTWIERDZENIA</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-field-text">Toruń</td>
                <td className="py-2 px-3">MeshCore / Meshtastic</td>
                <td className="py-2 px-3 font-mono">[do uzupełnienia]</td>
                <td className="py-2 px-3 font-mono">region bzg / EU_868</td>
                <td className="py-2 px-3">[UPS / Solar]</td>
                <td className="py-2 px-3 text-signal-amber">DO POTWIERDZENIA</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-field-text">Solec Kujawski (DK10)</td>
                <td className="py-2 px-3">LoRa / CB</td>
                <td className="py-2 px-3 font-mono">[poszukiwany węzeł]</td>
                <td className="py-2 px-3 font-mono">kierunek Wisła / CB 27.180 AM</td>
                <td className="py-2 px-3">[Solar / Aku]</td>
                <td className="py-2 px-3 text-signal-amber">STREFA PRIORYTETOWA</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-field-text">Zławieś Wielka (DK80)</td>
                <td className="py-2 px-3">LoRa przekaźnik</td>
                <td className="py-2 px-3 font-mono">[poszukiwany węzeł]</td>
                <td className="py-2 px-3 font-mono">869.618 (2B) / 869.525, filtr SAW</td>
                <td className="py-2 px-3">[Solar + LiFePO4]</td>
                <td className="py-2 px-3 text-signal-amber">STREFA PRIORYTETOWA</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-xs text-field-faint">
          Chcesz zgłosić sprawdzony węzeł lub wyniki testu terenowego? Napisz:{' '}
          <a className="text-signal-amber hover:underline font-mono" href="mailto:kontakt@mbit.pm">kontakt@mbit.pm</a>.
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <NavLink
          to="/poradniki"
          className="inline-flex items-center gap-1.5 rounded-md bg-signal-amber px-4 py-2 text-sm font-semibold text-white dark:text-slate-950 hover:bg-signal-amber-rich transition-colors"
        >
          <span>Systemy i poradniki</span>
          <ArrowRight size={14} aria-hidden="true" />
        </NavLink>
        <NavLink
          to="/sciagawka"
          className="inline-flex items-center gap-1.5 rounded-md border border-field-border bg-field-card px-4 py-2 text-sm font-medium text-field-text hover:border-signal-amber/50 transition-colors"
        >
          <Printer size={15} aria-hidden="true" />
          <span>Ściągawka polowa A4</span>
        </NavLink>
      </div>
    </div>
  )
}
