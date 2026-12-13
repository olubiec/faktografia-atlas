# S05 – Lista dnia i IndexNow: najpierw strony z gorącym tematem
Cel: codzienna lista 10 adresów (S18) i wysyłka do Binga (IndexNow) wybierają dziś adresy tylko według typu strony (strona główna, województwa, powiaty, rankingi), po kolei. Po tym zadaniu do 5 z 10 miejsc dostają strony „na czasie”. Chodzi o rankingi i strony „Nowe dane” tematu, którego dane GUS właśnie wyszły, wyjdą w ciągu 3 tygodni, mają coroczny szczyt zainteresowania albo rosną w Search Console. Google potrzebuje tygodni, żeby odświeżyć stronę, więc zgłaszamy ją przed szczytem, a nie w jego dniu.
Decyzja właściciela 13.12.2026: „automat dostosowuje indeksowanie i pozycjonowanie pod gorące tematy, premiery, kalendarium”.
Zmieniaj: src/core/seo/hot-pages.ts (nowy), src/core/seo/daily-batch.ts, scripts/seo/daily-batch.mjs, tests/unit/w40-hot-pages.test.ts
Wymagane: tests/unit/w40-hot-pages.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && node scripts/seo/daily-batch.mjs --out-dir "$TMPDIR/lista" --done /dev/null --dry-run (bez sieci lista może być pusta; skrypt kończy się kodem 0)
Przeczytaj najpierw: docs/SEO-AUTOMAT.md §4 i §10, src/core/seo/daily-batch.ts (`priorityOf`, `pickDailyBatch`, `parseCheckedUrls`), src/core/facts/calendar.ts (`upcomingPeaks`), src/core/facts/calendar-public.ts (kształt public/data/calendar.json: `planned`, `done`), src/core/facts/trend-boost.ts (`trendBoost` w config/facts.json: grupa → mnożnik > 1), src/core/seo/ranking-page.ts (`rankingPath`), config/indicators.json (`group`)
Zadanie:
- Nowy `hot-pages.ts` (czyste funkcje): `hotTopics({ now, calendar, peaks, trendBoost, indicators })` zwraca listę `{ indicatorId, reason, score }`. Powody i waga:
  - `premiera` – w `calendar.done` w ostatnich 7 dniach (3 pkt; id zmiennej biblioteki z „b” pomijasz, jeśli nie ma rankingu);
  - `zapowiedz` – w `calendar.planned` w najbliższych 21 dniach (2 pkt; dopasowanie do wskaźnika jak w kalendarium; bez dopasowania pomiń);
  - `szczyt` – `upcomingPeaks(config, now, 0, 28)` (najbliższe 28 dni), wszystkie wskaźniki grupy (1 pkt);
  - `trend` – grupa z `trendBoost` > 1 (1 pkt).
  Punkty z różnych powodów sumujesz.
- `hotUrls(topics, urls)` → adresy z mapy strony, które należą do tych wskaźników: rankingi (`/ranking/<slug>/…`, dopasowanie po ścieżce z `rankingPath`) i strony `/nowe-dane/<id>-<rok>`. Kolejność: punkty malejąco, potem ścieżka. Nie zgadujesz adresów: bierzesz tylko te, które są w mapie strony, a reguły z `priorityOf` (np. bez `gmin`) dalej obowiązują.
- `pickDailyBatch` dostaje opcjonalne `hot: string[]` i `hotSlots` (domyślnie 5): najpierw do `hotSlots` adresów z `hot`, potem dotychczasowa rotacja do 10. Bez `hot` wynik jest identyczny jak dziś (istniejące testy zostają zielone).
- Odhaczony adres gorący wraca na listę tylko wtedy, gdy jego `lastmod` w mapie strony jest późniejszy niż data odhaczenia. Datę zapisujesz w sekcji „Zrobione” jako `- [x] <adres> · RRRR-MM-DD` (dzień, w którym automat przeniósł adres do „Zrobione”). `parseCheckedUrls` czyta oba zapisy, z datą i bez. Wpis bez daty traktujesz jako odhaczony bardzo dawno.
- `daily-batch.mjs` czyta `public/data/calendar.json`, `config/facts.json` (peaks, trendBoost) i `config/indicators.json` z repo. Brak pliku albo błąd = brak gorących adresów i `::warning::` (przebieg nigdy czerwony). Na początku treści zgłoszenia, nad listą, pisze po polsku, dlaczego adresy są „na czasie”, np. „Na czasie: bezrobocie – dane GUS 22.01; ludność – szczyt 15.06”.
Gotowe, gdy:
- test: premiera sprzed 3 dni → ranking tego wskaźnika jest pierwszy na liście, mimo że inne grupy mają mniejszy numer priorytetu;
- test: zapowiedź za 10 dni → ranking na liście; zapowiedź za 30 dni → nie;
- test: szczyt za 20 dni → rankingi grupy na liście; najwyżej `hotSlots` gorących, reszta z rotacji (razem ≤ 10);
- test: odhaczony gorący adres wraca tylko z `lastmod` późniejszym niż data odhaczenia; bez nowszego `lastmod` nie wraca;
- test: bez `hot` `pickDailyBatch` daje ten sam wynik co dziś (dla 3 dat);
- test: `parseCheckedUrls` czyta `- [x] https://… · 2026-12-13` i stary zapis bez daty;
- test: adres gminy (`/ranking/…/gminy`) nie trafia na listę, nawet gdy temat jest gorący.
Nie ruszaj: config/*, public/data/*, .github/workflows/*, scripts/seo/indexnow.mjs, src/core/facts/*, istniejących testów. Jeśli workflow musi dostać nowy plik albo zmienną, opisz w PR i zatrzymaj się.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 100–200 linii.
Tytuł PR zaczyna się od `[W40-S05]`; opis ma „Po ludzku”.
