/**
 * File: src/pages/Region.tsx
 * Purpose: Regional hub for Bydgoszcz & Toruń (BiT) plus the Solec Kujawski – Zławieś Wielka corridor.
 *          Prepared for full expansion in Krok 3 (SP2 repeaters, propagation notes, community table).
 */

import React from 'react'
import { NavLink } from 'react-router'
import { MapPin, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { BIT_CONFIG_META, CB_KEY_CHANNELS, MESH_PRESETS } from '../data/bit-config'

export default function RegionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <PageHeader
        title="Region BiT — Bydgoszcz, Toruń, Solec Kujawski, Zławieś Wielka"
        subtitle="Lokalna specyfika łączności w Dolinie Dolnej Wisły. Sekcja w trakcie rozbudowy o zweryfikowane dane terenowe (Krok 3)."
      />

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <div className="rounded-xl border border-field-border bg-field-card p-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-signal-amber mb-2">
            <MapPin size={14} aria-hidden="true" />
            <span>Korytarz nadwiślański BiT</span>
          </div>
          <h2 className="text-lg font-bold font-display text-field-text">
            {BIT_CONFIG_META.corridorLabel}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-field-muted list-disc pl-5">
            <li><strong className="text-field-text">Solec Kujawski (południowy brzeg, DK10):</strong> otoczenie Puszczy Bydgoskiej silnie tłumi pasma 446 i 868 MHz. W łączności mobilnej niezawodnym uzupełnieniem jest CB Radio (27 MHz PL).</li>
            <li><strong className="text-field-text">Zławieś Wielka (północny brzeg, DK80):</strong> otwarta dolina Wisły i pobliska krawędź wysoczyzny sprzyjają łączności bezpośredniej i potencjalnym węzłom przekaźnikowym.</li>
            <li><strong className="text-field-text">Bydgoszcz &amp; Toruń:</strong> przy odległości rzędu ~40 km łączność 868 MHz wymaga dobrej ekspozycji anten lub przeskoku przez węzeł pośredni.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-field-border bg-field-card p-5">
          <h2 className="text-lg font-bold font-display text-field-text mb-3">
            Ustawienia regionalne (stan: {BIT_CONFIG_META.updatedAt})
          </h2>
          <ul className="space-y-2 text-xs font-mono">
            <li className="flex justify-between gap-2 p-2 rounded bg-field-recessed border border-field-border/60">
              <span className="text-field-muted">Meshtastic</span>
              <span className="text-mesh-green font-semibold">{MESH_PRESETS.meshtastic.summary}</span>
            </li>
            <li className="flex justify-between gap-2 p-2 rounded bg-field-recessed border border-field-border/60">
              <span className="text-field-muted">MeshCore ({MESH_PRESETS.meshcore.regionCode})</span>
              <span className="text-rf-cyan font-semibold">{MESH_PRESETS.meshcore.summary}</span>
            </li>
            <li className="flex justify-between gap-2 p-2 rounded bg-field-recessed border border-field-border/60">
              <span className="text-field-muted">CB Regionalny (K28)</span>
              <span className="text-signal-amber font-semibold">{CB_KEY_CHANNELS[2].plMhz} MHz AM (PL)</span>
            </li>
          </ul>
          <p className="mt-3 text-xs text-field-faint">
            Pełna tabela przemienników SP2 (SR2BG, SR2T, SR2K, SR2SWR) oraz szablon zgłaszania węzłów bez danych prywatnych zostaną dodane w Kroku 3 po weryfikacji terenowej.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <NavLink
          to="/poradniki"
          className="inline-flex items-center gap-1.5 rounded-md bg-signal-amber px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-signal-amber-rich transition-colors"
        >
          <span>Systemy i poradniki</span>
          <ArrowRight size={14} aria-hidden="true" />
        </NavLink>
        <NavLink
          to="/sciagawka"
          className="inline-flex items-center gap-1.5 rounded-md border border-field-border bg-field-card px-4 py-2 text-sm font-medium text-field-text hover:border-signal-amber/50 transition-colors"
        >
          <span>Ściągawka polowa A4</span>
        </NavLink>
      </div>
    </div>
  )
}
