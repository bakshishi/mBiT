/**
 * File: MeshCore.tsx
 * Purpose: MeshCore overview for PL/EU with EU/UK Narrow preset and differences vs Meshtastic, unified styling and extended sections.
 */

import React from 'react'
import CopyField from '../components/CopyField'
import PageHeader from '../components/PageHeader'
import PageToc from '../components/PageToc'
import Section from '../components/Section'
import ScrollToTopButton from '../components/ScrollToTopButton'

/**
 * MeshCorePage
 * Describes MeshCore basics, configuration, use cases, etiquette and resources for PL/EU.
 */
export default function MeshCorePage() {
  const toc = [
    { id: 'intro', label: 'Wprowadzenie' },
    { id: 'law', label: 'Prawo i ograniczenia (PL/EU)' },
    { id: 'use', label: 'Zastosowania' },
    { id: 'config', label: 'Konfiguracja EU/UK Narrow' },
    { id: 'hashmode', label: 'Path Hash Mode (2 bajty)' },
    { id: 'diff', label: 'Różnice vs Meshtastic' },
    { id: 'start', label: 'Jak zacząć' },
    { id: 'netiquette', label: 'Etykieta' },
    { id: 'glossary', label: 'Słowniczek' },
    { id: 'links', label: 'Linki' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <PageHeader
        title="MeshCore — EU/PL"
        subtitle="Lekkie rozwiązanie mesh z direct‑path routingiem i niskim zużyciem energii. Aktualna konfiguracja dla Polski: EU/UK Narrow."
      />

      <PageToc items={toc} />

      <div className="grid gap-8">
        <Section id="intro" title="Wprowadzenie — czym jest MeshCore?">
          <p>
            MeshCore to lekka biblioteka i protokół komunikacji mesh oparty na LoRa, zaprojektowany pod niskie zużycie
            energii i prostotę wdrożenia. Zamiast zalewania (flood) stosuje direct‑path routing, co ogranicza nadmiar
            pakietów i poprawia efektywność w gęstych sieciach.
          </p>
        </Section>

        <Section id="law" title="Prawo i ograniczenia w Polsce/UE">
          <ul className="list-disc pl-5 space-y-1">
            <li>Zakres EU_868 (podpasmo 869.4–869.65 MHz). Należy zachować zgodność z regulacjami UE/UKE dla urządzeń SRD.</li>
            <li><strong>Duty cycle ≤ 10% (okno 1 h):</strong> zwróć uwagę, że domyślne ustawienia w niektórych konfiguracjach MeshCore potrafią pozwalać na 50% airtime — dla Europy koryguj limit pod ≤ 10% i unikaj nadmiarowych beaconów.</li>
            <li><strong>ERP vs EIRP (500 mW ERP = 29,14 dBm EIRP):</strong> przy zewnętrznej antenie bazowej 6–10 dBi obniż moc TX w konfiguracji urządzenia (szczegóły w tabeli na stronie <a className="text-signal-amber hover:underline" href="#/meshtastic#law">Meshtastic</a>).</li>
          </ul>
        </Section>

        <Section id="use" title="Zastosowania">
          <ul className="list-disc pl-5">
            <li>Sieci niskomocowe off‑grid (czujniki, powiadomienia, komunikacja tekstowa).</li>
            <li>Repetery/węzły stałe na wysokościach do pokrycia miast/pasm górskich.</li>
            <li>Alternatywa dla przepełnionych sieci flood‑based.</li>
          </ul>
        </Section>

        <Section id="config" title="Konfiguracja EU/UK Narrow">
          <ul className="list-disc pl-5">
            <li>Frequency: 869.618 MHz</li>
            <li>Bandwidth: 62.5 kHz</li>
            <li>Spreading Factor: 8</li>
            <li>Coding Rate: 8</li>
          </ul>
        </Section>

        <Section id="hashmode" title="Path Hash Mode — dlaczego i jak włączyć tryb 2 bajtów?">
          <div className="space-y-4 text-field-muted text-sm">
            <p>
              W sieci MeshCore każdy repeater dopisuje do nagłówka przesyłanego pakietu skrót (prefiks) swojego klucza
              publicznego, tworząc zapisaną ścieżkę (path hash). Pozwala to na śledzenie trasy pakietów na mapach (np.
              MeshMapper) oraz zapobiega powtórnym retransmisjom.
            </p>

            <div className="rounded-lg border border-rf-cyan/30 bg-rf-cyan/5 p-4 text-field-text">
              <h4 className="font-display font-semibold text-rf-cyan mb-1">Dlaczego społeczność oczekuje trybu 2 bajtów?</h4>
              <ul className="list-disc pl-5 space-y-1 text-field-muted">
                <li>
                  <strong className="text-field-text">Problem 1 bajta (1-byte hash):</strong> Domyślny w starszych wersjach tryb 1-bajtowy dawał zaledwie 254
                  unikalne identyfikatory. W rozwijających się sieciach prowadzi to do częstych <em>kolizji adresów</em> (dwa różne
                  węzły w okolicy mają ten sam hash, co uniemożliwia poprawne mapowanie tras).
                </li>
                <li>
                  <strong className="text-field-text">Tryb 2 bajtów (2-byte hash / Mode 1):</strong> Zwiększa przestrzeń identyfikatorów do <strong>65 536</strong>,
                  praktycznie eliminując kolizje w sieci regionalnej.
                </li>
                <li>
                  <strong className="text-field-text">Limit skoków (hops):</strong> Pole ścieżki ma limit 64 bajtów, co w trybie 2-bajtowym pozwala na aż <strong>32 przeskoki</strong> — w zupełności wystarczające dla topologii regionalnej.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-signal-amber/40 bg-signal-amber-soft p-3 text-xs text-field-text space-y-1">
              <p>
                ⚠️ <strong>Wymaganie firmware i kolejność wdrożenia:</strong> Obsługa trybu 2-bajtowego wymaga oprogramowania układowego w wersji <strong>1.14.1 lub nowszej</strong>. Starsze repeatery (&lt; v1.14) mogą cicho odrzucać pakiety wielobajtowe.
              </p>
              <p>
                Wartością w CLI jest <em>liczba bajtów minus jeden</em>: <code className="font-mono">0</code> = 1 bajt, <code className="font-mono">1</code> = 2 bajty (nie 2!), <code className="font-mono">2</code> = 3 bajty. Ustawienie na repeaterze dotyczy tylko jego advertów; dla wiadomości przełącz tryb w aplikacji Companion (z resetem zapisanych ścieżek kontaktów).
              </p>
            </div>

            <div>
              <h4 className="font-display font-semibold text-field-text mb-2">Instrukcja włączenia trybu 2-bajtowego:</h4>
              <div className="space-y-3">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-field-text block mb-1">1. Konsola szeregowa / CLI (port USB lub remote admin):</span>
                  <div className="space-y-2">
                    <p className="text-xs text-field-muted">Sprawdzenie aktualnego trybu:</p>
                    <CopyField label="Kopiuj polecenie sprawdzające" command="get path.hash.mode" />
                    <p className="text-xs text-field-muted">Ustawienie trybu 2 bajtów (wartość <code>1</code> = 2 bajty; <code>0</code> = 1 bajt, <code>2</code> = 3 bajty):</p>
                    <CopyField label="Kopiuj polecenie ustawiające 2 bajty" command="set path.hash.mode 1" />
                  </div>
                </div>

                <div className="mt-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-field-text block mb-1">2. W aplikacji mobilnej (MeshCore Companion App):</span>
                  <p className="text-xs text-field-muted">
                    Połącz się z węzłem przez Bluetooth ➔ wejdź w <strong>Settings</strong> (Ustawienia) ➔ <strong>Radio / Network Settings</strong> ➔ znajdź opcję <strong>Path Hash Mode</strong> ➔ wybierz <strong>2 bytes (Mode 1)</strong> i zatwierdź (Save/Apply).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="diff" title="Różnice vs Meshtastic">
          <ul className="list-disc pl-5">
            <li>MeshCore: pierwszy kontakt przez flood, potem zapamiętane ścieżki bezpośrednie (direct); Meshtastic opiera się głównie na floodingu.</li>
            <li>Niższe zużycie energii i lżejszy stos.</li>
            <li>Mniejsza, ale rosnąca społeczność i ekosystem.</li>
          </ul>
        </Section>

        <Section id="start" title="Jak zacząć">
          <ol className="list-decimal pl-5">
            <li>Wybierz kompatybilny moduł (Heltec V3, RAK4631, LilyGo, itp.).</li>
            <li>Wgraj firmware MeshCore i wybierz preset EU/UK Narrow.</li>
            <li>Skonfiguruj częstotliwość, SF, CR, oraz identyfikację węzła.</li>
            <li>Uzgodnij parametry z lokalną grupą, wykonaj testy terenowe.</li>
          </ol>
        </Section>

        <Section id="netiquette" title="Etykieta i dobre praktyki">
          <ul className="list-disc pl-5">
            <li>Uzgadniaj zmiany parametrów (węzły muszą słyszeć się nawzajem).</li>
            <li>Minimalizuj ruch okresowy; testuj jak najkrótsze paczki danych.</li>
            <li>Dokumentuj wdrożenia (lokalizacja, moc, anteny) dla reproducji.</li>
          </ul>
        </Section>

        <Section id="glossary" title="Słowniczek">
          <ul className="list-disc pl-5">
            <li><strong>Direct‑path routing</strong> — wybór trasy na podstawie bezpośrednich ścieżek między węzłami.</li>
            <li><strong>Preset EU/UK Narrow</strong> — parametry zoptymalizowane pod EU_868 i mniejsze BW.</li>
          </ul>
        </Section>

        <Section id="links" title="Linki i zasoby">
          <ul className="list-disc pl-5 space-y-1">
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://lorameshcore.pl">lorameshcore.pl — portal PL</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://diver.net.pl/meshcore">diver.net.pl/meshcore — przewodniki</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://github.com/meshcore">MeshCore — GitHub</a></li>
          </ul>
        </Section>
      </div>

      {/* Floating action button to quickly return to top */}
      <ScrollToTopButton threshold={300} />
    </div>
  )
}
