/**
 * File: systems/LicensingPL.tsx
 * Purpose: Section describing the Polish amateur radio licensing process per UKE.
 */

import React from 'react'

/**
 * SystemsLicensingPL
 * Outlines exam structure (post 2024 changes) and application steps for Polish permits.
 */
export default function SystemsLicensingPL() {
  return (
    <section id="licencje" aria-labelledby="lic-title" className="mb-10">
      <h2 id="lic-title" className="text-lg font-display font-bold text-field-text">Licencje w Polsce (UKE)</h2>
      <div className="mt-2 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-field-border bg-field-card p-4">
          <h3 className="text-sm font-semibold text-field-text">Jak uzyskać uprawnienia (TX)</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-field-muted space-y-1">
            <li>Rejestracja na egzamin: portal UKE — egzaminy.uke.gov.pl.</li>
            <li>Po zdaniu: otrzymujesz zaświadczenie o zdaniu egzaminu (od 12.11.2024 zamiast dawnego świadectwa operatora; wcześniejsze świadectwa zachowują ważność).</li>
            <li>Wniosek o pozwolenie radiowe przez PUE UKE (pue.uke.gov.pl) z zaświadczeniem i dowodem opłaty skarbowej (82 zł). Do czasu otrzymania pozwolenia i znaku wywoławczego <strong className="text-field-text">nie wolno nadawać (TX)</strong>.</li>
            <li>W służbie amatorskiej obowiązuje <strong className="text-field-text">zakaz ruchu komercyjnego oraz utajniania treści</strong>.</li>
          </ul>
        </div>
        <div className="rounded-lg border border-field-border bg-field-card p-4">
          <h3 className="text-sm font-semibold text-field-text">Struktura egzaminu i nasłuch (RX)</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-field-muted space-y-1">
            <li>Test pisemny: 4 przedmioty (technika i radioelektronika, bezpieczeństwo pracy, procedury operatorskie, przepisy), po 8 pytań z 3 odpowiedziami; do zaliczenia min. 6/8 z każdego przedmiotu.</li>
            <li>Brak części ustnej w opisanym formacie (zasady stosowane od 1.05.2026 wg egzaminkf.pl).</li>
            <li>Bazy pytań i trening: egzaminkf.pl, test.sp6dlv.pl. Aktualne zasady (w tym limity mocy i okres ważności pozwoleń) zawsze sprawdź w BIP UKE.</li>
            <li><strong className="text-field-text">Sam nasłuch (RX)</strong> pasm amatorskich jest w Polsce legalny bez pozwolenia radiowego.</li>
          </ul>
        </div>
      </div>
      <p className="mt-2 text-xs text-field-faint">
        Uwaga: sam fakt zdania egzaminu nie uprawnia do nadawania — wymagana jest decyzja administracyjna (pozwolenie radiowe UKE).
      </p>
    </section>
  )
}
