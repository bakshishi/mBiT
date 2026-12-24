/**
 * File: src/pages/Guides.tsx
 * Purpose: Unified hub grouping all radio systems & technical guides into 3 clear families.
 */

import React from 'react'
import { NavLink } from 'react-router'
import { ArrowRight, Radio, Wifi, Layers } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { MESH_PRESETS, CB_KEY_CHANNELS } from '../data/bit-config'

interface GuideCardItem {
  to: string
  title: string
  badge: string
  desc: string
  meta: string
}

const voiceGuides: GuideCardItem[] = [
  {
    to: '/pmr446',
    title: 'PMR446 (krótkofalówki)',
    badge: 'Bez licencji · 446 MHz',
    desc: '16 kanałów, max 500 mW ERP, niewymienna antena. Najprostszy start dla rodziny i sąsiadów.',
    meta: 'K1 SOS [zwyczaj] · K2 Testy · K8 EU',
  },
  {
    to: '/cb',
    title: 'CB Radio (27 MHz)',
    badge: 'Bez licencji · PL „zera”',
    desc: '40 kanałów AM/FM/SSB. Dobry zasięg w samochodzie, lesie i wzdłuż tras DK10 / DK80.',
    meta: `K19 ${CB_KEY_CHANNELS[1].plMhz} AM · K28 ${CB_KEY_CHANNELS[2].plMhz} AM`,
  },
]

const meshGuides: GuideCardItem[] = [
  {
    to: '/meshtastic',
    title: 'Meshtastic LoRa',
    badge: `${MESH_PRESETS.meshtastic.region} · Domyślny BiT`,
    desc: 'Szyfrowane wiadomości tekstowe i pozycja GPS przy minimalnym poborze energii.',
    meta: MESH_PRESETS.meshtastic.summary,
  },
  {
    to: '/meshcore',
    title: 'MeshCore (EU/UK Narrow)',
    badge: 'Direct-Path · 2-Byte Hash',
    desc: 'Wąskopasmowa sieć z routingiem przez stałe repeatery i instrukcją path.hash.mode 1.',
    meta: MESH_PRESETS.meshcore.summary,
  },
  {
    to: '/reticulum',
    title: 'Reticulum Network (RNode)',
    badge: 'Zaawansowane · E2E',
    desc: 'Suwerenny stos sieciowy dla entuzjastów i prywatnych łączy punkt-punkt.',
    meta: `Pasmo ${MESH_PRESETS.subband} · airtime_limit_long ≤ 10%`,
  },
]

const advancedGuides: GuideCardItem[] = [
  {
    to: '/systems',
    title: 'Krótkofalarstwo SP2 i Winlink',
    badge: 'TX: pozwolenie UKE · RX: wolny',
    desc: 'Pasma amatorskie VHF/UHF/HF NVIS, procedura egzaminacyjna UKE oraz poczta Winlink.',
    meta: '145.500 / 433.500 MHz FM · zakaz utajniania',
  },
]

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <PageHeader
        title="Systemy i poradniki"
        subtitle="Wszystkie technologie łączności zgrupowane w trzech rodzinach: głos bez licencji, cyfrowe sieci mesh oraz służba amatorska."
      />

      <div className="space-y-10">
        <GuideGroup
          icon={<Radio size={18} className="text-signal-amber" aria-hidden="true" />}
          title="1. Głos bez licencji (start najszybszy)"
          items={voiceGuides}
        />
        <GuideGroup
          icon={<Wifi size={18} className="text-mesh-green" aria-hidden="true" />}
          title="2. Cyfrowe sieci Mesh (868 MHz, bez licencji)"
          items={meshGuides}
        />
        <GuideGroup
          icon={<Layers size={18} className="text-rf-cyan" aria-hidden="true" />}
          title="3. Krótkofalarstwo i systemy dalekosiężne"
          items={advancedGuides}
        />
      </div>
    </div>
  )
}

function GuideGroup({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode
  title: string
  items: GuideCardItem[]
}) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h2 className="text-xl font-bold font-display text-field-text">{title}</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className="group rounded-xl border border-field-border bg-field-card p-5 flex flex-col justify-between hover:border-signal-amber/60 hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-amber"
          >
            <div>
              <span className="inline-block rounded bg-field-recessed border border-field-border px-2 py-0.5 text-[11px] font-mono text-signal-amber mb-3">
                {item.badge}
              </span>
              <h3 className="text-lg font-bold font-display text-field-text group-hover:text-signal-amber transition-colors">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-field-muted leading-relaxed">{item.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-field-border/60 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-field-faint truncate">{item.meta}</span>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-mono font-semibold text-signal-amber group-hover:underline">
                Otwórz
                <ArrowRight size={13} aria-hidden="true" />
              </span>
            </div>
          </NavLink>
        ))}
      </div>
    </section>
  )
}
