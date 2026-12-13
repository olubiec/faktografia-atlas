# P02 – Kod i dane mapy pobierane z wyprzedzeniem dopiero po pierwszym ruchu na stronie startowej
Cel: sam pomiar (PageSpeed, Lighthouse) i osoba, która tylko czyta `/`, nie płacą za uruchomienie deck.gl i MapLibre (ok. 540 KB JS po kompresji). Osoba, która rusza stroną, nadal ma mapę gotową przed kliknięciem „Otwórz mapę”.
Zmieniaj: src/view/start/StartPage.tsx, src/view/start/preloadMap.ts, tests/unit/w39-start-preload-intent.test.tsx
Wymagane: tests/unit/w39-start-preload-intent.test.tsx
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm exec playwright test tests/e2e/b07-start-budget.spec.ts tests/e2e/path-s1a-ekran-startowy.spec.ts --trace off
Przeczytaj najpierw: docs/PRODUKT.md §3.1 i §7, src/view/start/StartPage.tsx (efekt z `CODE_PRELOAD_MS`/`DATA_PRELOAD_MS`), src/view/start/mapCover.ts

Dziś: kod mapy po 8 s (`requestIdleCallback`), dane mapy (`units.json` 465 KB + granice) po 10 s, bez względu na to, czy ktoś coś robi. Lighthouse na wolnym telefonie mierzy dłużej niż 8 s, więc parsowanie chunków `map-shapes-*` (deck.gl, 171 KB gzip) i `AtlasMap-*` (MapLibre, 369 KB gzip) może wpaść do TBT. Przy samym czytaniu to też zbędny transfer.

Zadanie:
- Zamiast stałych 8 s i 10 s: pierwszy sygnał użytkownika na stronie (`pointerdown`, `keydown`, `scroll`, `touchstart`; nasłuch jednorazowy i pasywny) → kod mapy w `requestIdleCallback`, a dane 2 s później. Przy `isFrugalNetwork()` dalej nic.
- Zamiar (`warm()`: najechanie, dotyk lub fokus na „Otwórz mapę” i województwie w tle) działa jak dziś, od razu.
- Bez ruchu użytkownika (np. robot pomiarowy) nie pobieramy ani kodu, ani danych mapy.
- Zrzucanie i czyszczenie nasłuchów przy odmontowaniu.

Gotowe, gdy:
- test: bez zdarzeń przez 20 s (fałszywe zegary) `preloadMap` i `preloadMapData` nie są wołane;
- test: po `scroll` (albo `pointerdown`) `preloadMap` jest wołane raz, a `preloadMapData` po kolejnych 2 s; drugie zdarzenie nie woła ich ponownie;
- test: przy `navigator.connection.saveData = true` zdarzenie niczego nie pobiera, a `warm()` (najechanie na „Otwórz mapę”) nadal działa;
- `path-s1a-ekran-startowy` i `b07-start-budget` przechodzą; „Otwórz mapę” po przewinięciu strony otwiera mapę bez okładki wiszącej dłużej niż dziś (sprawdź ręcznie i opisz w PR).

Nie ruszaj: src/view/start/StartCarousel.tsx, useLibraryRing.ts, useLevelsWithData.ts (zadanie W39-P01), mapCover.ts, src/view/Home.tsx, src/view/map/*.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W39-P02]`; opis ma „Po ludzku”.
