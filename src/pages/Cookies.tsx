/**
 * File: Cookies.tsx
 * Purpose: Cookie policy page aligned with GDPR, using PageContainer for consistent styling.
 */

import React from 'react'
import PageContainer from '../components/PageContainer'
import Section from '../components/Section'

/**
 * CookiesPage
 * Describes cookie types used and choices available to users (strictly necessary only).
 * Uses Section to ensure proper scroll offset under sticky header.
 */
export default function CookiesPage() {
  return (
    <PageContainer
      title="Polityka Cookies"
      intro="Serwis mBiT.pm nie ustawia plików cookies i nie wyświetla banera zgody. W pamięci przeglądarki (localStorage) zapisujemy wyłącznie Twój wybór motywu graficznego."
    >
      <Section id="what" title="Co zapisujemy w przeglądarce?">
        <ul className="list-disc pl-6 space-y-2">
          <li>Zapisujemy wyłącznie jeden klucz w <code className="font-mono text-sm">localStorage</code> (<code className="font-mono text-sm">mbit_theme</code>) z wyborem motywu jasny/ciemny. Nie jest on wysyłany na żaden serwer.</li>
          <li>Nie używamy plików cookies, analityki, pikselów śledzących ani zewnętrznych czcionek czy skryptów.</li>
          <li>Zgodnie z art. 399 ust. 3 ustawy – Prawo komunikacji elektronicznej (Dz.U. 2024 poz. 1221) przechowywanie wyłącznie ustawień niezbędnych dla usługi żądanej przez użytkownika nie wymaga zgody ani banera cookies.</li>
        </ul>
      </Section>

      <Section id="control" title="Jak wyczyścić dane strony?">
        <ul className="list-disc pl-6 space-y-2">
          <li>W każdej chwili możesz usunąć dane witryny w ustawieniach przeglądarki.</li>
          <li>Usunięcie <code className="font-mono text-sm">localStorage</code> przywróci motyw zgodny z ustawieniem systemu operacyjnego.</li>
        </ul>
      </Section>

      <Section id="contact" title="Kontakt">
        <p>
          Pytania dotyczące cookies i prywatności:{' '}
          <a
            className="text-signal-amber hover:underline underline underline-offset-2"
            href="mailto:kontakt@mbit.pm"
          >
            kontakt@mbit.pm
          </a>
        </p>
      </Section>
    </PageContainer>
  )
}
