# Plan zmian — jedna skala odstępów mBiT.pm (Wariant A: Atlassian-like)

Data utworzenia: 2026-12-26
Status: **wdrożone 2026-12-26 (Wariant A: skala 4/8 px, 0 naruszeń w `scripts/check-spacing.mjs`).**
Materiały źródłowe:
- `D:/Antigravity/WWW/katalog/materialy/szesc-systemow-projektowych.md`
- `D:/Antigravity/WWW/katalog/materialy/pattern-craft.md`
- powiązany opis formatu: `D:/Antigravity/WWW/katalog/materialy/google-design-md.md`

Cel: ustalić jedną skalę odstępów dla serwisu mBiT, zapisać ją w `DESIGN.md`
oraz w zmiennych CSS, a następnie ograniczyć kod do tej skali bez zmiany charakteru
wizualnego „Tactical RF & Topo-Grid”.

---

## 1. Ustalenia i decyzje

1. Wybrano **Wariant A** — skala wzorowana na Atlassian (4/8 px, zakres 0–80 px,
   z mikro-krokami 2 i 6 px oraz średnimi 12 i 20 px).
2. Nie łączymy skal Atlassian i Carbon w jednym projekcie.
3. Nie kopiujemy znaków firmowych, komponentów ani tokenów nazwowych 1:1 —
   własne zmienne `--space-*` i własne reguły użycia.
4. **Pattern Craft**: poza zakresem tego planu. Opcjonalny, odłożony pomysł:
   jeden lekki, statyczny wzór CSS (siatka topo/kropki) poza tabelami i tekstem,
   ukryty w druku, bez JS i bez instalowania zewnętrznej paczki. Decyzja osobna.
5. Nic nie zmieniamy w kodzie do osobnego polecenia właściciela.

---

## 2. Stan obecny (rozpoznanie)

### `DESIGN.md`
- Sekcja front-matter `spacing` zawiera tylko: 4, 8, 16, 24, 32, 48, 64 px
  (`xs`…`3xl`).
- Sekcja 5 mówi o rytmie 8, 16, 24, 32 px.
- Brakuje 2, 6, 10, 12, 20, 40, 80 px oraz reguł, gdzie stosować poszczególne zakresy.

### `src/shadcn.css`
- Zdefiniowane są tokeny kolorów (jasny/ciemny) i promienie, **brak tokenów odstępów**.

### Kod (`src/`)
Skan klas odstępów (p/m/gap/space, ok. 1016 wystąpień):

| px | klasy Tailwind | liczba |
|---:|---|---:|
| 2 | `0.5` | 22 |
| 4 | `1` | 110 |
| 6 | `1.5` | 34 |
| 8 | `2` | 244 |
| 10 | `2.5` | 58 |
| 12 | `3` | 157 |
| 16 | `4` | 151 |
| 20 | `5` | 106 |
| 24 | `6` | 28 |
| 32 | `8` | 19 |
| 40 | `10` | 52 |
| 48 | `12` | 3 |
| 64 | `16` | 2 |
| 80 | `20` | 1 |

Najczęstsze miejsca poza skalą Wariantu A: `*-2.5` (10 px, 58 wystąpień),
głównie `py-2.5` w komórkach tabel (`Home.tsx`, `Region.tsx`, `pmr/Channels.tsx`)
oraz w przyciskach (`Home.tsx`, `NotFound.tsx`), a także `p-2.5` w `cb/Channels.tsx`
i `px-2.5` w `ThemeToggle.tsx` / `PageToc.tsx`.

---

## 3. Skala docelowa (Wariant A)

| Token CSS | px | rem | Tailwind | Zastosowanie |
|---|---:|---:|---|---|
| `--space-0` | 0 | 0 | `0` | reset |
| `--space-025` | 2 | 0.125 | `0.5` | diody LED, mikro-odstępy |
| `--space-050` | 4 | 0.25 | `1` | badge, ikona–tekst |
| `--space-075` | 6 | 0.375 | `1.5` | gęste `gap-1.5`, kompaktowe chipy |
| `--space-100` | 8 | 0.5 | `2` | komórki tabel, bazowy mały |
| `--space-150` | 12 | 0.75 | `3` | przyciski, odstępy między elementami |
| `--space-200` | 16 | 1 | `4` | padding kart, `gap-4` |
| `--space-250` | 20 | 1.25 | `5` | wcięcia list, luźniejsze karty |
| `--space-300` | 24 | 1.5 | `6` | wewnątrz sekcji |
| `--space-400` | 32 | 2 | `8` | między podsekcjami |
| `--space-500` | 40 | 2.5 | `10` | padding sekcji |
| `--space-600` | 48 | 3 | `12` | bloki strony |
| `--space-800` | 64 | 4 | `16` | hero / duży rytm |
| `--space-1000` | 80 | 5 | `20` | rzadkie, duże przerwy |

### Reguły użycia (do wpisania w `DESIGN.md`)
- **Małe 0–8 px:** wewnątrz komponentów — badge, komórki tabel, pary ikona–tekst,
  padding małych chipów.
- **Średnie 12–24 px:** między elementami i kartami, padding kontrolek, odstępy
  w obrębie sekcji.
- **Duże 32–80 px:** rytm strony, padding sekcji, hero.
- **Poza skalą tylko:** obramowania `1px` (hairline) oraz `mm` w stylach druku
  (`@media print` w `src/shadcn.css`) — nie są to odstępy layoutu.
- **Cele dotykowe:** przyciski i linki akcji mają min. 44 px wysokości
  (`min-h-11`) niezależnie od paddingu ze skali.
- **Tabele:** gęstość pionowa komórek 8 px (`py-2`), poziomo 12 px (`px-3`).
- **Zakaz:** dowolnych wartości odstępów `p-[...]`, `gap-[...]` itp. oraz klas
  spoza skali; wyjątkiem są istniejące szerokości `min-w-[...]` i style druku.

---

## 4. Warianty rozważane

### Wariant A — Atlassian-like (WYBRANY)
- Zakresy: małe 0–8, średnie 12–24, duże 32–80 px.
- Zawiera 2/6/20 px potrzebne w gęstych danych telemetrycznych.
- Poza skalą tylko 10 px (~5,7% wystąpień) → minimalne ryzyko regresji.
- Spójny z obecnymi tabelami, badge’ami mono i drukiem A4/A5.

### Wariant B — Carbon-like (odrzucony)
- Skala: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px.
- Brak 6/10/20 px → ok. 198 miejsc (~19,5%) do migracji, zmiana wyglądu list,
  tabel i przycisków, ryzyko dla przewijania tabel na 360 px i celów dotykowych.
- Ewentualnie do ponownego rozważenia przy rozbudowie panelu tabelarycznego
  jako osobny projekt; nie mieszać z Wariantem A.

---

## 5. Kroki wdrożenia (po osobnej zgodzie właściciela)

### Krok 1 — `DESIGN.md`
- [x] Zaktualizowano front-matter `spacing` do pełnej listy tokenów (`--space-0` … `--space-1000`, px/rem, mapowanie Tailwind).
- [x] Rozbudowano sekcję 5 „Layout & Spatial Density”: tabela skali, trzy zakresy (małe/średnie/duże), reguły tabel, przycisków 44 px, wyjątki (1 px, druk mm).
- [x] Dopisano zakaz wartości spoza skali i odwołanie do zmiennych CSS oraz **uzupełniono zweryfikowane HEX WCAG 2.1 AA dla trybu jasnego/ciemnego i wzmiankę o `HeroEmblem.tsx`**.

### Krok 2 — `src/shadcn.css`
- [x] Dodano `--space-0` … `--space-1000` w `:root` (jednakowe dla trybu jasnego i ciemnego).
- [x] Zachowano wyjątek `@media print` w jednostkach `mm`.

### Krok 3 — egzekwowanie skali
- [x] Zamiast ryzykownego zawężania `padding`/`margin`/`gap`/`space` w `tailwind.config.js`, dodano lekki skrypt `scripts/check-spacing.mjs` (`npm run check:spacing`) i podpięto go do `.github/workflows/ci.yml` (pomija kotwice `scroll-mt-*` i `1px` hairline).

### Krok 4 — migracja 10 px (`*-2.5`)
- [x] `py-2.5` w komórkach tabel → `py-2` (8 px) (`Home.tsx`, `Region.tsx`, `pmr/Channels.tsx`).
- [x] `py-2.5` w przyciskach CTA → `py-3 min-h-11` (12 px + min. 44 px) (`Home.tsx`, `NotFound.tsx`).
- [x] `p-2.5` → `p-3` (`cb/Channels.tsx`), `px-2.5` → `px-2`/`px-3` (`PageToc.tsx`, `Header.tsx`, `ThemeToggle.tsx`), `mt-2.5`/`mb-2.5`/`space-y-2.5` → `mt-2`/`mb-2`/`space-y-2` (`Home.tsx`, `Region.tsx`).

### Krok 5 — weryfikacja
- [x] `npm run check:spacing`: 70 plików przeskanowanych, **0 naruszeń**.
- [x] `npm run typecheck` i `npm run build` — **0 błędów**.

### Krok 6 — zamknięcie
- [x] Plan zaktualizowany.
- [x] Commit i `git push origin main`.

---

## 6. Ryzyka i uwagi
- Nadpisanie `theme.spacing` w Tailwind wpływa też na `w-*`/`h-*` — dlatego w Kroku 3
  ograniczamy tylko właściwości odstępów.
- Zmiana 10 px w przyciskach może obniżyć wysokość kontrolek poniżej 44 px, jeśli
  zabraknie `min-h-11` — sprawdzić w Kroku 5.
- Nie dodawać nowych zależności; wszystko realizujemy na CSS/Tailwind i skrypcie
  pomocniczym.
- Z-067: materiały źródłowe traktujemy jako referencję; nie instalujemy obcych
  paczek ani nie kopiujemy kodu bez weryfikacji licencji i źródła.
