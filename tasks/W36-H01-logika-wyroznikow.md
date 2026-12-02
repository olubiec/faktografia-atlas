# H01 – Logika wyróżników: jeden mechanizm ciekawostek z całej biblioteki
Status: **wdrożone** 02.12.2026 na gałęzi `claude/cool-cori-nxespz` (razem z H02). Plik zostaje jako specyfikacja.
Cel: dla każdej gminy, powiatu i województwa czysta funkcja wybiera 4–8 najciekawszych faktów z 20 wskaźników głównych i całej biblioteki GUS (setki wskaźników) według docs/KONCEPT-WYROZNIKI.md §3–§5, zawsze tak samo dla tych samych danych. Ten sam wynik czyta strona startowa, profil i strony miejsc.
Zmieniaj: src/core/highlights/types.ts, src/core/highlights/sources.ts, src/core/highlights/prepare.ts, src/core/highlights/candidates.ts, src/core/highlights/correlation.ts, src/core/highlights/select.ts, config/highlights.json, tests/fixtures/highlights/national-sample.json, tests/unit/w36-h01-highlights.test.ts
Wymagane: tests/unit/w36-h01-highlights.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md (całość), docs/KONCEPT-ODKRYCIA-V2.md §2 i §5, src/core/facts/anomaly-sources.ts (wspólne sito, kierunek, przeliczenia), src/core/facts/anomalies.ts (dotychczasowy mechanizm strony startowej), src/core/facts/percentiles.ts, src/core/facts/boundaries.ts, src/core/facts/neighbours.ts, config/roles.json, config/anomalies.json

Zadanie:
1. `config/highlights.json` (zgoda na nowy plik w `config/` – KONCEPT §11.7): progi poziomów (gminy 1 500, powiaty 250, województwa 14 jednostek; świeżość 4 lata), wagi typów, progi (§3–§5), kary, kategorie z wagą i fragmentami nazw, wpisy 20 wskaźników głównych (kategoria, waga, krótki temat `phrase` do tytułów), `boost`. Pole `$opis` po polsku.
2. `types.ts`: `HighlightType` (K, R, M, Z, S, W, T, P), `Highlight`, porównanie jako unia per typ, `HighlightSource` = kształt źródła anomalii strony startowej (`AnomalySource`) + ścieżka katalogu i id BDL, `HighlightsInput`, `HighlightsBuild`.
3. `sources.ts`: `mainSources` (wskaźniki główne w kształcie źródła), `mergeSources` (bez powtórzeń tej samej zmiennej BDL i tej samej miary), `categoryOf`, `weightOf`, `displayName`, `describe` (kierunek przez `valenceFromName` – ten sam co na starcie).
4. `prepare.ts`: rozkład kraju, mediana, rozkład zmian w oknie 10 lat i percentyle liczone raz na wskaźnik × poziom; ranga z remisami na niekorzyść; wyszukiwanie binarne (setki wskaźników × 2 479 gmin).
5. `candidates.ts`: kandydaci jednostki według KONCEPT §3–§4, kary i bezpieczniki.
6. `correlation.ts` + `select.ts`: `buildHighlights(input)` – usuwanie miar prawie identycznych (|r| ≥ 0,95), dobór z ograniczeniami (wskaźnik, temat, korelacja ≥ 0,8, kategoria, kategoria + typ, typ), uczciwość, wypełnienie, karta P, korekta powszechności. Bez `Math.random`, bez daty systemowej.
7. Fixture `tests/fixtures/highlights/national-sample.json`: wycinek prawdziwych danych (6 wskaźników głównych z `public/data/values`, lata 2015 i 2022–2025, wszystkie jednostki; 3 zmienne biblioteki z gałęzi `data/library` przeliczone tym samym loaderem; pierścienie sąsiadów małopolskiego), `$opis` mówi, skąd wycięto.

Gotowe, gdy:
- Test: zmienna biblioteki będąca tą samą zmienną BDL co wskaźnik główny znika; kategorie i wagi z configu; nazwa do zdania bez powtórzonej jednostki.
- Test: dwa wywołania i odwrócona kolejność jednostek oraz źródeł dają identyczny wynik.
- Test: każda jednostka z ≥ 4 wskaźnikami ma 4–8 wyróżników; nigdy 2 razy ten sam wskaźnik, > 2 z kategorii, > 1 na kategorię + typ, > 3 tego samego typu.
- Test (fixture): Wieliczka ma M dla `dwellings-per-1000` ze stosunkiem 4,5–5,1 i zwiedzających muzea (`b1243`) w pierwszej 15 kraju; fakt główny powiatu tatrzańskiego to M dla noclegów z punktami z limitu siły M.
- Test: kopia wskaźnika (|r| = 1) nigdy nie trafia do wyniku obok oryginału.
- Test: 0 we wskaźniku „na 1000” w gminie > 5 000 mieszkańców nie daje kandydata; gmina < 5 000 ma punkty × 0,6; okno ze zmianą granic nie daje Z.
- Test: same plusy → kandydat „w dół” z ≥ 50% punktów najsłabszego trafia do wyniku; jednostka bez mocnych kandydatów dostaje kartę P.
- Test: po korekcie powszechności najczęstszy fakt główny gmin ≤ 10% (+ tolerancja na limit przebiegów).
Nie ruszaj: `src/core/facts/*` (tylko import), `config/roles.json`, `config/anomalies.json`, plików ekranu, istniejących testów.
Tytuł PR zaczyna się od `[W36-H01]`; opis ma „Po ludzku” i przykład wyróżników Wieliczki i powiatu tatrzańskiego.
