# S04 – Ze strony miejsca jedno kliknięcie do rankingu każdego wskaźnika
Cel: w tabeli „Dane GUS” na stronie województwa, powiatu, miasta i gminy nazwa wskaźnika prowadzi do rankingu na tym samym poziomie. Dziś strony powiatów nie mają żadnego linku do `/ranking/…`, więc siła 396 stron miejsc nie przechodzi na rankingi, które dają ruch.
Zmieniaj: src/core/seo/page-template.ts, scripts/seo/build-pages.mjs, tests/unit/w40-unit-ranking-links.test.ts
Wymagane: tests/unit/w40-unit-ranking-links.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm exec playwright test tests/e2e/s09-links.spec.ts --trace off
Przeczytaj najpierw: docs/SEO.md §1 (wniosek 2), src/core/seo/page-template.ts (tabela, ok. l. 144), scripts/seo/build-pages.mjs (funkcja `rankingOf`, ok. l. 148–153: adres rankingu tylko, gdy strona istnieje; już używana przez wyróżniki)
Zadanie:
- `renderUnitPage` dostaje opcjonalną funkcję `rankingOf(indicatorId, level)` (ta sama co dla wyróżników, przekazana w `build-pages.mjs`); bez niej tabela wygląda jak dziś.
- W wierszu tabeli nazwa wskaźnika staje się linkiem do `rankingOf(id, poziom strony)`: województwo → ranking województw, powiat i miasto na prawach powiatu → ranking powiatów, gmina → ranking gmin.
- Link tylko, gdy `rankingOf` zwraca adres (strona istnieje); nie zgaduj adresów.
- Tekst linku = nazwa wskaźnika (bez „kliknij tutaj”). Wiersz bez rankingu zostaje tekstem.
Gotowe, gdy:
- test: strona powiatu z nagranych danych ma link do `/ranking/<wskaźnik>/powiaty` dla każdego wskaźnika, który ma ranking powiatów;
- test: strona gminy linkuje do rankingu gmin, gdy `rankingOf` zwraca adres;
- test: bez `rankingOf` HTML tabeli jest taki jak dziś (brak linków w wierszach);
- test: wskaźnik bez strony rankingu nie ma linku;
- `pnpm build`: audyt bez martwych linków (strażnik S08); `s09-links` przechodzi. Jeśli któryś istniejący test liczy linki i się psuje, opisz w PR i zatrzymaj się.
Nie ruszaj: src/core/seo/unit-page.ts, highlight-page.ts (W40-S03), ranking-*.ts (W40-S02), istniejących testów.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W40-S04]`; opis ma „Po ludzku”.
