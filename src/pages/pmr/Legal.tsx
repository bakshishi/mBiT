/**
 * File: pmr/Legal.tsx
 * Purpose: Legal and compliance aspects of PMR446 in Poland/EU.
 */

import React from 'react'

/**
 * PMRLegal
 * Summarizes legal constraints and compliance requirements (PL/EU).
 */
export default function PMRLegal() {
  return (
    <section id="prawo" aria-labelledby="pmr-legal-title" className="mb-10">
      <h2 id="pmr-legal-title" className="text-lg font-display font-bold text-field-text">Prawo i zgodność (PL/EU)</h2>
      <div className="mt-3 space-y-2 text-sm text-field-muted rounded-lg border border-field-border bg-field-card p-5">
        <p>
          Użytkowanie PMR446 w Polsce jest legalne bez pozwolenia pod warunkiem spełnienia wymogów UE:
          16 kanałów FM (446.00625–446.19375 MHz), szerokość 12.5 kHz, maks. <strong className="text-field-text">500 mW ERP</strong> oraz
          fabrycznie zintegrowana, niewymienna antena.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Zakaz użycia zewnętrznych anten, stacji bazowych i pracy przez przemienniki/repeatery.</li>
          <li><strong className="text-field-text">Zakaz „duobanderów”:</strong> nie wolno nadawać na 446 MHz z krótkofalarskich radiotelefonów z odkręcaną anteną — nawet posiadając pozwolenie krótkofalarskie.</li>
          <li><strong className="text-field-text">Kody CTCSS/DCS a szyfrowanie:</strong> w analogowym PMR446 kody CTCSS/DCS filtrują wyłącznie odsłuch i <em>nie zapewniają tajności rozmowy</em>. W cyfrowych radiach DMR446/dPMR446 przepisy PMR446 (ECC/DEC/(15)05) nie zakazują funkcji szyfrowania, lecz w łączności kryzysowej nie stosuje się go ze względów współdziałania.</li>
        </ul>
        <p className="italic text-xs text-field-faint pt-1">
          W razie wątpliwości sprawdź wytyczne UKE (BIP UKE — urządzenia niewymagające pozwolenia) i deklarację zgodności producenta (ETSI EN 303 405). W UE procedowana jest aktualizacja ECC/DEC/(15)05 dotycząca limitu mocy — do czasu wdrożenia w Polsce obowiązuje 500 mW ERP.
        </p>
      </div>
    </section>
  )
}
