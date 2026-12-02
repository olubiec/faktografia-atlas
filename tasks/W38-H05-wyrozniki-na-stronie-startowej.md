# H05 – Strona startowa: panel miejsca z tych samych wyróżników (gminy, powiaty, województwa)
Status: **wdrożone** 02.12.2026 na gałęzi `claude/cool-cori-nxespz`. Plik zostaje jako specyfikacja. Odstępstwa: przycisk na kartach startu nazywa się „Zobacz na mapie” (jak pozostałe karty startu; tego napisu wymaga istniejący test F02), karty startu zachowują `data-slot="role-card"` (F02) i link „Pełne zestawienie”; tytuł panelu na starcie to akapit pod nagłówkiem „{Nazwa} na tle Polski” (bez drugiego nagłówka z nazwą). Poprawki w `src/view/highlights/*` (napis, zestawienie, slot) poza listą „Zmieniaj”.
Cel: stan B strony startowej („Sprawdź swoje dane” po wyborze miejsca) pokazuje te same karty wyróżników co profil i strona miejsca – z jednego pliku `highlights/<WW>.json`, także dla powiatów i województw (dziś: osobne anomalie tylko dla gmin, dla reszty stary układ „3 rzeczy”). Wymaga H03 (komponent `HighlightsPanel`).
Zmieniaj: src/view/start/PlaceFacts.tsx, src/core/start/load-discoveries.ts, docs/PRODUKT.md, tests/unit/w38-h05-start-highlights.test.tsx, tests/e2e/w38-h05-start-wyrozniki.spec.ts, tests/e2e/w33-o07-place-panel.spec.ts, tests/unit/w33-o07-place-panel.test.tsx
Wymagane: tests/unit/w38-h05-start-highlights.test.tsx, tests/e2e/w38-h05-start-wyrozniki.spec.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §1, §9, §11, docs/PRODUKT.md §2 (stan B) i §7, src/view/start/PlaceFacts.tsx, src/core/start/load-discoveries.ts, src/view/highlights/* (z H03), tests/e2e/w33-o07-place-panel.spec.ts, tests/unit/w33-o07-place-panel.test.tsx, tests/e2e/f02-odkrycia.spec.ts

Zadanie:
1. `PlaceFacts.tsx`: karty ról (`pickAnomalyCards` / `pickRoles`) zastępuje `<HighlightsPanel>` dla gmin, powiatów i województw; „Na tle sąsiada”, „Najbardziej podobna gmina”, „Losowa gmina”, „Gminy sąsiednie” i „Zmień miejsce” zostają. Brak pliku wyróżników (stary deploy) → dotychczasowy panel (funkcji nie usuwamy). Na starcie zostaje jedno zakreślenie `korekta` – na karcie głównej panelu.
2. `load-discoveries.ts`: stan B pobiera `facts/<WW>.json` (sąsiedzi, bliźniak) i jeden `highlights/<WW>.json`; nic więcej.
3. Testy W33-O07 (zgoda właściciela – KONCEPT §11.1 „ten sam mechanizm”): zmieniasz **tylko** asercje o kartach ról (`[data-slot="role-card"]`, liczba kart, tekst „1 na 31 mieszkańców”, „dokładnie jeden plik”) na odpowiedniki dla kart wyróżników (≥ 4 karty, jedno zakreślenie, ≤ 2 pliki danych). Reszta tych testów bez zmian; każdą zmienioną asercję wypisz w PR.
4. `docs/PRODUKT.md` §2 (stan B) i §7: panel z wyróżników dla trzech poziomów; dane `facts/<WW>.json` + `highlights/<WW>.json`.

Gotowe, gdy:
- Test: dla gminy, powiatu i województwa z `tests/fixtures/highlights/shard-12.json` stan B pokazuje panel „Co wyróżnia {nazwa}” z kartami w kolejności pliku i jedno zakreślenie `korekta`.
- Test: bez pliku wyróżników pokazuje się dotychczasowy panel (fallback).
- E2E `@PATH` `@W38-H05`: wybór gminy w szukajce → ≥ 4 karty → „Pokaż na mapie” otwiera `/mapa` z `?i=`, `?y=` i zaznaczonym miejscem w 1 kliknięciu; to samo dla powiatu.
- E2E: stan B pobiera najwyżej dwa pliki danych (`facts/<WW>.json`, `highlights/<WW>.json`); 390 px bez poziomego przewijania; pola ≥ 44 px; brak animacji przy `prefers-reduced-motion`.
Nie ruszaj: `src/core/highlights/*`, `src/core/facts/*`, `scripts/data/*`, plików ekranu, innych testów niż wymienione. Zrzuty wzorców odświeża właściciel – napisz w PR.
Tytuł PR zaczyna się od `[W38-H05]`; opis ma „Po ludzku” (strona startowa: wpisz Wieliczka, powiat tatrzański, małopolskie – co zobaczyć) i listę zmienionych asercji W33-O07.
