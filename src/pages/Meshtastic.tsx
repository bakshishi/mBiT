/**
 * File: Meshtastic.tsx
 * Purpose: Detailed Meshtastic page for EU/PL configuration, presets, roles, etiquette, with unified styling and extended sections.
 */

import React from 'react'
import CopyField from '../components/CopyField'
import PageHeader from '../components/PageHeader'
import PageToc from '../components/PageToc'
import Section from '../components/Section'
import ScrollToTopButton from '../components/ScrollToTopButton'

/**
 * MeshtasticPage
 * Presents practical configuration for EU_868 with LONG_FAST and key operational guidance.
 * Extended with: Intro, Law in PL, Use cases, Getting started, Glossary, Links.
 */
export default function MeshtasticPage() {
  const toc = [
    { id: 'intro', label: 'Wprowadzenie' },
    { id: 'law', label: 'Prawo i ograniczenia (PL/EU)' },
    { id: 'use', label: 'Zastosowania' },
    { id: 'start', label: 'Jak zacząć' },
    { id: 'cli', label: 'Konfiguracja CLI' },
    { id: 'presets', label: 'Presety modemów' },
    { id: 'roles', label: 'Role nodów' },
    { id: 'netiquette', label: 'Netykieta' },
    { id: 'glossary', label: 'Słowniczek' },
    { id: 'links', label: 'Linki' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <PageHeader
        title="Meshtastic — EU/PL"
        subtitle="Region EU_868, domyślnie preset LONG_FAST (Bydgoszcz). Szyfrowanie AES, bardzo niskie zużycie energii i messaging bez sieci komórkowej."
      />

      <PageToc items={toc} />

      <Section id="intro" title="Wprowadzenie — czym jest Meshtastic?">
        <p>
          Meshtastic to otwarto-źródłowa platforma komunikacji typu mesh na bazie LoRa. Urządzenia (nody) tworzą
          samonaprawiającą się sieć, przekazując wiadomości dalej bez konieczności używania sieci komórkowej czy Wi‑Fi.
          Wspiera szyfrowanie end-to-end (AES) oraz pracę bateryjną przez wiele dni lub tygodni.
        </p>
      </Section>

      <div className="mt-8 grid gap-8">
        <Section id="law" title="Prawo i ograniczenia w Polsce/UE">
          <ul className="list-disc pl-5 space-y-1">
            <li>Zakres: EU_868 (869.40–869.65 MHz). Domyślna częstotliwość LONG_FAST: 869.525 MHz.</li>
            <li>Duty cycle: <strong>≤ 10% w ruchomym oknie 1 h</strong> (maks. 6 min nadawania/h). Przekroczenie powoduje wstrzymanie TX w oprogramowaniu; wyłączenie limitu (np. tryb HAM / <code className="font-mono text-xs">override_duty_cycle</code>) nie legalizuje przekraczania limitu SRD.</li>
            <li><strong>ERP vs EIRP:</strong> limit <strong>500 mW ERP</strong> (26,99 dBm ERP) odpowiada <strong>29,14 dBm EIRP</strong>. Z anteną zewnętrzną o większym zysku trzeba obniżyć moc TX w firmware (przy założeniu ~1 dB strat kabla: 6 dBi → maks. ~24 dBm TX, 8 dBi → ~22 dBm TX, 10 dBi → ~20 dBm TX).</li>
            <li>Wspólny preset i parametry radiowe są wymagane dla łączności z innymi węzłami w regionie.</li>
          </ul>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full max-w-xl border-collapse text-xs font-mono border border-field-border">
              <thead>
                <tr className="bg-field-recessed text-field-text">
                  <th className="border border-field-border px-2 py-1.5 text-left">Zysk anteny</th>
                  <th className="border border-field-border px-2 py-1.5 text-left">Maks. TX (straty 1 dB)</th>
                  <th className="border border-field-border px-2 py-1.5 text-left">Uwaga dla 22 / 27 dBm</th>
                </tr>
              </thead>
              <tbody className="text-field-muted">
                <tr>
                  <td className="border border-field-border px-2 py-1">2,15 dBi (dipol)</td>
                  <td className="border border-field-border px-2 py-1 text-mesh-green">~28,0 dBm</td>
                  <td className="border border-field-border px-2 py-1">OK bez redukcji</td>
                </tr>
                <tr>
                  <td className="border border-field-border px-2 py-1">5 dBi</td>
                  <td className="border border-field-border px-2 py-1 text-mesh-green">~25,1 dBm</td>
                  <td className="border border-field-border px-2 py-1">Płytki 27 dBm: obniżyć</td>
                </tr>
                <tr>
                  <td className="border border-field-border px-2 py-1">6 dBi</td>
                  <td className="border border-field-border px-2 py-1 text-signal-amber">~24,1 dBm</td>
                  <td className="border border-field-border px-2 py-1">Płytki 27 dBm: obniżyć</td>
                </tr>
                <tr>
                  <td className="border border-field-border px-2 py-1">8 dBi</td>
                  <td className="border border-field-border px-2 py-1 text-signal-amber">~22,1 dBm</td>
                  <td className="border border-field-border px-2 py-1">Granica dla SX1262 (22 dBm)</td>
                </tr>
                <tr>
                  <td className="border border-field-border px-2 py-1">10 dBi</td>
                  <td className="border border-field-border px-2 py-1 text-emergency-red">~20,1 dBm</td>
                  <td className="border border-field-border px-2 py-1">Obniżyć także na SX1262!</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-1.5 text-[11px] text-field-faint">
              Wzór: <code className="font-mono">TX_max = 29,14 dBm − zysk_dBi + straty_kabla_dB</code>. Większy zysk daje wysokość montażu anteny (i filtr SAW 868 MHz) niż przekraczanie mocy.
            </p>
          </div>
        </Section>

        <Section id="use" title="Zastosowania">
          <ul className="list-disc pl-5">
            <li>Łączność terenowa i wydarzenia (tracking, krótkie wiadomości, koordynacja).</li>
            <li>Backup komunikacji w sytuacjach kryzysowych bez infrastruktury operatorów.</li>
            <li>Mosty między dzielnicami/miastami poprzez stacjonarne routery wysokościowe.</li>
            <li>Telemetria i powiadomienia (czujniki, alerty) przy minimalnym poborze mocy.</li>
          </ul>
        </Section>

        <Section id="start" title="Jak zacząć (krok po kroku)">
          <ol className="list-decimal pl-5">
            <li>Wybierz sprzęt: T‑Beam, T‑Echo, Heltec V3, itp. Upewnij się, że to wersja 868 MHz.</li>
            <li>Wgraj stabilny firmware Meshtastic (instrukcje na stronie projektu).</li>
            <li>Skonfiguruj region i preset (EU_868 + LONG_FAST); ustaw hop limit 3.</li>
            <li>Sparuj z aplikacją (Android/iOS/desktop), ustaw nazwę noda i kanały.</li>
            <li>Test: wyślij wiadomość, sprawdź zasięg w terenie i sąsiedztwo routerów.</li>
          </ol>
        </Section>

        <Section id="cli" title="Konfiguracja CLI (EU/PL)">
          <div className="mt-3 grid gap-2">
            <CopyField command="meshtastic --set lora.region EU_868" />
            <CopyField command="meshtastic --set lora.modem_preset LONG_FAST" />
            <CopyField command="meshtastic --set lora.hop_limit 3" />
            <CopyField command="meshtastic --set lora.ignore_mqtt true" />
          </div>
          <p className="mt-3">
            Domyślna częstotliwość LONG_FAST: 869.525 MHz. Duty cycle w UE: 10%/h (rolling window).
          </p>
        </Section>

        <Section id="presets" title="Presety modemów (skrót)">
          <div className="mt-3 grid gap-3">
            <details className="rounded-lg bg-field-card border border-field-border p-4 text-field-text">
              <summary className="font-medium cursor-pointer">LONG_FAST — domyślny (Bydgoszcz / Toruń)</summary>
              <ul className="mt-2 list-disc pl-5 text-sm text-field-muted">
                <li>Bandwidth: 250 kHz</li>
                <li>SF: 11</li>
                <li>Data rate: ~1.07 kbps</li>
                <li>Link budget: ~151–153 dB</li>
                <li>Balans zasięg/prędkość; wciąż pozostawiamy jako domyślny w mBiT.pm dla regionu BiT.</li>
              </ul>
            </details>
            <details className="rounded-lg bg-field-card border border-field-border p-4 text-field-text">
              <summary className="font-medium cursor-pointer">MEDIUM_FAST — gęste sieci (testowane w PL)</summary>
              <ul className="mt-2 list-disc pl-5 text-sm text-field-muted">
                <li>Bandwidth: 250 kHz</li>
                <li>SF: 9</li>
                <li>Data rate: ~3.52 kbps (~3× krótszy czas w eterze niż LONG_FAST).</li>
                <li>Wyższa przepustowość, mniejszy zasięg; w części dużych miast w Polsce trwa migracja na MEDIUM_FAST.</li>
              </ul>
            </details>
          </div>
          <div className="mt-3 rounded-lg border border-signal-amber/40 bg-signal-amber-soft p-3 text-xs text-field-text space-y-1.5">
            <p>
              <strong>Uwaga o kompatybilności:</strong> węzły na <code className="font-mono">LONG_FAST</code> i <code className="font-mono">MEDIUM_FAST</code> <strong>wzajemnie się nie słyszą</strong>. Presetów Turbo (500 kHz) nie używaj w EU_868 (podpasmo ma szerokość 250 kHz).
            </p>
            <p>
              <strong>Dlaczego widzę nody, ale brak wiadomości?</strong> Lista węzłów często wypełnia się z rzadkich pakietów pozycji/NodeInfo (albo przez mosty), podczas gdy rzeczywisty ruch na kanale publicznym w danym mieście bywa mały lub część lokalnej sieci testuje inny preset (np. MEDIUM_FAST). Najlepiej sprawdzić oba w terenie i uzgodnić ustawienie z lokalną grupą.
            </p>
          </div>
        </Section>

        <Section id="roles" title="Role nodów">
          <ul className="mt-2 grid gap-2">
            <li><strong>CLIENT</strong> — standardowy węzeł użytkownika (urządzenia przenośne).</li>
            <li><strong>ROUTER</strong> — retransmisja wszystkich pakietów (stacje stałe/repetery).</li>
            <li><strong>CLIENT_BASE</strong> — domowa stacja bazowa (np. antena na dachu), przekazuje pakiety z Twoich słabszych węzłów.</li>
            <li><strong>CLIENT_MUTE</strong> — węzeł nie retransmituje cudzych pakietów.</li>
          </ul>
          <p className="mt-2">
            Role <strong>ROUTER_CLIENT</strong> (wycofana w firmware 2.3.15) i <strong>REPEATER</strong> (wycofana w 2.7.11) nie są już zalecane — sprawdź aktualną listę w dokumentacji.
          </p>
          <p className="mt-2">
            Rekomendacja: większość użytkowników jako CLIENT; węzły wysokościowe tylko w porozumieniu jako ROUTER.
          </p>
        </Section>

        <Section id="netiquette" title="Netykieta i dobre praktyki">
          <ul className="list-disc pl-5">
            <li>Szanuj airtime — unikaj spamu; aktualizacje pozycji co 1–5 min.</li>
            <li>Hop limit 3 dla większości przypadków.</li>
            <li>Nie używaj MQTT na kanale głównym bez potrzeby.</li>
            <li>Koordynuj zmiany presetów i uruchamianie routerów.</li>
          </ul>
        </Section>

        <Section id="glossary" title="Słowniczek">
          <ul className="list-disc pl-5">
            <li><strong>Preset</strong> — zestaw parametrów modułu radiowego (BW, SF, CR, częstotliwość).</li>
            <li><strong>Hop limit</strong> — maksymalna liczba przeskoków pakietu w sieci mesh.</li>
            <li><strong>MQTT bridge</strong> — mostowanie ruchu przez Internet między meshami.</li>
            <li><strong>E2E (end-to-end)</strong> — szyfrowanie wiadomości pomiędzy nadawcą i odbiorcą.</li>
          </ul>
        </Section>

        <Section id="links" title="Linki i zasoby">
          <ul className="list-disc pl-5 space-y-1">
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://meshtastic.org/">Meshtastic — oficjalna strona</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://meshtastic.org/docs/">Meshtastic — dokumentacja</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://meshtastic.org/blog/why-your-mesh-should-switch-from-longfast/">Blog: LongFast vs MediumFast</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://lorastats.pl/">lorastats.pl — statystyki</a></li>
            <li><a className="text-signal-amber hover:underline" target="_blank" rel="noopener noreferrer" href="https://meshmap.net/">meshmap.net — mapa sieci</a></li>
          </ul>
        </Section>
      </div>

      {/* Floating action button to quickly return to top */}
      <ScrollToTopButton threshold={300} />
    </div>
  )
}
