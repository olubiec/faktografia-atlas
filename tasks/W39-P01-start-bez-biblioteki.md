# P01 – Strona startowa nie pobiera spisu biblioteki ani danych, dopóki nikt nie ruszy karuzeli
Cel: wejście na `/` bez ruchu użytkownika nie pobiera `library/available.json`, `units.json`, `gmina-small.json` ani `values/*`, więc nie blokuje strony (PageSpeed: TBT 300 ms na telefonie i 570 ms na komputerze, 13.12.2026).
Zmieniaj: src/view/start/useLibraryRing.ts, src/view/start/useLevelsWithData.ts, src/view/start/StartCarousel.tsx, tests/unit/w39-start-lazy-carousel.test.tsx
Wymagane: tests/unit/w39-start-lazy-carousel.test.tsx
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm exec playwright test tests/e2e/b07-start-budget.spec.ts tests/e2e/start-library-pick.spec.ts tests/e2e/start-odkrycia-panel.spec.ts --trace off
Przeczytaj najpierw: docs/PRODUKT.md §3.1 (karuzela „Zestawienia”) i §7 (pierwszy wiersz tabeli), src/view/start/StartCarousel.tsx

Pomiar (13.12.2026, `pnpm build` + `vite preview`, Chromium, procesor spowolniony 4×, bez ruchu użytkownika):
- około 1,0 s: `units.json` (465 KB), `gmina-small.json`, `facts-lists.json`, `values/median-age.json`, `values/tourist-nights-per-1000.json`;
- około 1,4 s: `available.json` z raw.githubusercontent.com (1,15 MB), a potem budowa rejestru biblioteki (`sharedRegistry` → `buildRegistry`, chunk `es-*.js`), jedno długie zadanie ok. 780 ms;
- suma długich zadań (TBT) ok. 1,2 s. Strony statyczne (`/ranking/…`, `/powiat/…`) mają w tym samym pomiarze TBT poniżej 30 ms.

Zadanie:
- `useLibraryRing(ready)` → spis pobierany dopiero po pierwszym ruchu użytkownika w karuzeli (stan `armed` w `StartCarousel`) albo po wyborze z „+ Więcej danych”. Przekaż `ready && armed`.
- `useLevelsWithData(selId, …)` → sprawdzanie poziomów (`units.json`, `gmina-small.json`, wartości) dopiero po `armed`. Przed tym przyciski poziomów zachowują się jak dziś przy `null` (nic nie blokujemy).
- Efekt „wartości zaznaczonego wskaźnika po 3200 ms” w `StartCarousel` → dopiero po `armed`. Rozgrzewkę mapy przed kliknięciem i tak robi `warm()` przy najechaniu, dotyku i fokusie.
- Zestawienia redakcyjne z `facts-start.json` i `facts-lists.json` (§7: „po pierwszym ruchu w karuzeli albo po ok. 4 s”) zostają bez zmian.

Gotowe, gdy:
- test jednostkowy: `StartCarousel` z `ready=true` i podrobionym `fetch`; po 10 s (fałszywe zegary) bez interakcji nie ma żadnego żądania `available.json`, `units.json`, `gmina-small.json` ani `values/`;
- test jednostkowy: po kliknięciu „Następne” (pierwszy ruch) przychodzi żądanie `available.json`, a pasek wskaźników dostaje pozycje z biblioteki;
- test jednostkowy: przy `prefers-reduced-motion` i bez interakcji obowiązuje to samo (zero tych żądań);
- `b07-start-budget.spec.ts` przechodzi (oczekuje zera `units.json` i `values/` do `networkidle`), a `start-library-pick` i `start-odkrycia-panel` przechodzą bez zmian. Jeśli któryś istniejący test zakłada wczesne ładowanie, opisz to w PR i zatrzymaj się.
- W PR podaj pomiar przed i po (ten sam sposób co wyżej: lista żądań do 6 s i suma długich zadań).

Nie ruszaj: src/view/start/StartPage.tsx i preloadMap.ts (zadanie W39-P02), src/core/indicators/*, `config/*`, `docs/PRODUKT.md`.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W39-P01]`; opis ma „Po ludzku”.
