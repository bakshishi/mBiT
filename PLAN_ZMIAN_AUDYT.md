# Plan zmian po audycie mBiT.pm (stan na 24.12.2026)

Dokument roboczy pozwalający płynnie kontynuować wdrożenie zmian z audytu Gemini Neon po przerwaniu sesji lub przez innego agenta.

## Ustalenia właściciela projektu (obowiązujące)
0. **Git**: domyślna praktyka — po zakończeniu i zweryfikowaniu każdego kroku (`typecheck` + `build`) od razu wykonujemy commit i `git push origin main`.
1. **Baner cookies**: usunąć, ponieważ serwis **nie używa plików cookies**, analityki ani zewnętrznych skryptów/fontów — jedyny wpis w `localStorage` po usunięciu banera to `mbit_theme` (wybór jasny/ciemny na żądanie użytkownika). W Polsce podlega to wyłączeniu zgody (art. 399 ust. 3 PKE, Dz.U. 2024 poz. 1221). Zaktualizować teksty w `Privacy.tsx` i `Cookies.tsx`.
2. **Meshtastic dla Bydgoszczy/Torunia**: zostawić **`LONG_FAST`** jako preset domyślny (z wyraźną uwagą o `MEDIUM_FAST`, niekompatybilności obu presetów oraz tym, że widzenie węzłów na liście nie gwarantuje dwukierunkowej łączności).
3. **Z-067**: nie kopiować ślepo numerów świeżych aktów prawnych ani statusów przemienników bez weryfikacji. Elementy wymagające sprawdzenia lokalnego lub prawnego oznaczać jako `DO POTWIERDZENIA`.

---

## Krok 1 — Krytyczne poprawki P0 + higiena prawna (ukończone 24.12.2026)
- [x] Zweryfikować `localStorage`, cookies i zewnętrzne skrypty w kodzie (brak śledzenia i Google Fonts).
- [x] **CB Radio — polskie „zera” jako domyślne (CEPT „piątki” w nawiasie)**:
  - `src/pages/Home.tsx`
  - `src/pages/cb/Channels.tsx` (+ poprawka literówki `"mobilit"` → `"mobilki"`)
  - `src/pages/CheatSheet.tsx`
  - `src/pages/Tests.tsx`
- [x] **Rozdzielenie `[PRAWO]` vs `[ZWYCZAJ]`**:
  - `src/pages/Home.tsx` (PMR K1 SOS, K2 Testy, CB K9/K19/K28)
  - `src/pages/cb/Channels.tsx` (dopisać tryb PL i różnicę K9/K19/K28)
  - `src/pages/CheatSheet.tsx` (ostrzeżenie, że CTCSS na kanale alarmowym blokuje odbiór wołań bez tonu)
- [x] **LoRa 868 MHz — ERP vs EIRP (500 mW ERP) i Duty Cycle ≤ 10%**:
  - `src/pages/Meshtastic.tsx` (tabela redukcji mocy TX dla anten 2–10 dBi, notatka `LONG_FAST` vs `MEDIUM_FAST`, widoczność węzłów ≠ gwarancja odbioru wiadomości, naprawa klas `bg-white` na `<details>`)
  - `src/pages/MeshCore.tsx` (ostrzeżenie ERP/EIRP, domyślne 50% duty cycle → korekta ≤ 10%, doprecyzowanie `path.hash.mode 1` = 2 bajty oraz kolejności aktualizacji: repeater v1.14+ → `set path.hash.mode 1` → Companion App + reset ścieżek)
  - `src/pages/Reticulum.tsx` (parametry UE + ręczny limit `airtime_limit_long` ≤ 10%, współdzielenie pasma z Meshtastic)
  - `src/pages/Home.tsx` (pełny opis MeshCore: `869.618 MHz · BW 62.5 · SF8 · CR8 · 2B` i `Duty Cycle ≤ 10% (okno 1 h)`)
- [x] **Higiena prawna i tryb ciemny podstron**:
  - Usunięto `<CookieBanner />` z `src/components/Layout.tsx` i plik `src/components/CookieBanner.tsx`.
  - Zaktualizowano `src/pages/Privacy.tsx` i `src/pages/Cookies.tsx` (tylko `mbit_theme` w `localStorage`, podstawa art. 399 ust. 3 PKE).
  - `src/pages/pmr/Legal.tsx` (naprawa klas trybu ciemnego + rozdzielenie analogowego CTCSS/DCS od cyfrowego DMR446/dPMR446 + zakaz nadawania z „duobanderów” na 446 MHz).
  - `src/pages/cb/Legal.tsx` (naprawa klas trybu ciemnego + info o rastrze PL „zera” vs CEPT „piątki” i multistandardzie).
  - `src/pages/systems/LicensingPL.tsx` (naprawa klas trybu ciemnego + wyraźne rozdzielenie TX [wymagane pozwolenie UKE] vs RX [legalny nasłuch bez pozwolenia] + wzmianka o zakazie ruchu komercyjnego i utajniania treści).
  - `src/components/Footer.tsx` (poprawka opisu linku cookies).
- [x] Weryfikacja: `npm run typecheck` i `npm run build` (0 błędów).

---

## Krok 2 — Wspólne dane, uproszczenie menu i ścieżka dla początkujących (ukończone 24.12.2026)
- [x] Wydzielono jedno źródło prawdy: `src/data/bit-config.ts` (częstotliwości CB PL/CEPT, PMR446, presety Meshtastic/MeshCore, terminy testów, daty weryfikacji).
- [x] Podpięto `Home.tsx`, `CheatSheet.tsx`, `Tests.tsx`, `cb/Channels.tsx` do `src/data/bit-config.ts`.
- [x] Uproszczono nawigację główną `Header.tsx` z **11 → 6 sekcji** (`Start`, `Poradniki`, `Region BiT`, `Plan i Testy`, `Ściągawka`, `Zasoby`) oraz stopkę z 4 → 2 linków prawnych (stare ścieżki haszowe w `App.tsx` nadal działają).
- [x] Dodano hub `src/pages/Guides.tsx` (`/poradniki`) oraz szkielet `src/pages/Region.tsx` (`/region` pod Krok 3).
- [x] Dodano na `Home.tsx` sekcję **„Zaczynam od zera — co wybrać w 2 minuty?”** (tabela porównawcza PMR446 / CB / Meshtastic / MeshCore / Reticulum + checklista przed pierwszym wyjściem w teren).
- [x] Przepisano statyczną tabelę w `src/pages/pmr/Channels.tsx` na mapowanie z `PMR_CHANNELS` (`src/data/bit-config.ts`), usunięto stare klasy `text-slate-*` i dodano ostrzeżenie o braku CTCSS na K1 SOS.

---

## Krok 3 — Sekcja regionalna BiT i odporność offline (ukończone 24.12.2026)
- [x] Rozbudowano `/#/region` ([`src/pages/Region.tsx`](src/pages/Region.tsx)) o opis **Bydgoszczy, Torunia** oraz korytarza **Solec Kujawski (DK10, Puszcza Bydgoska) ↔ Zławieś Wielka (DK80, krawędź wysoczyzny)**:
  - tabela przemienników SP2 (SR2BG, SR2BY, SR2UVF, SR2BC, SR2T, SR2K, SR2SWR — wszystkie statusy oznaczone `DO POTWIERDZENIA`, wzmianka o wykreśleniu historycznego SR2B),
  - sekcja obiektów RTV do nasłuchu (RTCN Trzeciewiec FM/TV, RCN Solec Kujawski LW 225 kHz),
  - analiza wpływu Doliny Dolnej Wisły i lasów na 868 / 446 / 27 MHz + wzmianka o filtrze SAW 868/869 MHz,
  - prywatnościowo bezpieczny szablon tabeli lokalnych węzłów do uzupełnienia przez społeczność (bez adresów domowych i nazwisk).
- [x] Odświeżono linki w `Resources.tsx` i `Footer.tsx` (`bzg.meshmapper.net`, `loranet.pl`, `meshcore.io`, `meshcorepolska.org`, `przemienniki.eu`, BIP UKE, SP2PUT).
- [x] Dodano statyczny fallback [`public/sciagawka.html`](public/sciagawka.html) (działa bez JS i offline; kopiowany do `dist/sciagawka.html`).
- [x] Weryfikacja: `npm run typecheck` i `npm run build` (0 błędów).

---

## Punkty do weryfikacji terenowej przez właściciela
- Wynik testu **`MEDIUM_FAST` vs `LONG_FAST`** w Bydgoszczy/Toruniu (czy po przełączeniu jednego urządzenia pojawiają się wiadomości na kanale publicznym).
- Aktywność linku zaproszeniowego `https://t.me/meshtasticbdg` oraz lokalnej grupy dla Torunia/MeshCore.
- Status i częstotliwości przemienników SP2 (np. SR2BG, SR2T, SR2K, SR2SWR) oraz godzin testów lokalnych.
- W ustawieniach GitHub Pages: `Settings → Pages → Source = GitHub Actions`.
