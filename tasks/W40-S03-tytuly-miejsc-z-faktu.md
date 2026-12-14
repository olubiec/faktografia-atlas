# S03 – Mniej stron miejsc z tytułem z szablonu „– ludność, bezrobocie, dochody”
Cel: tytuł strony powiatu, miasta i województwa niesie konkretną liczbę z najmocniejszego faktu, a nie ogólnik. Dziś 214 z 380 stron powiatów i miast ma tytuł z szablonu zastępczego (`pageTitle`), bo `highlightTitle` zwraca `null`.
Zmieniaj: src/core/seo/highlight-page.ts, src/core/seo/unit-page.ts, src/core/seo/place-basics.ts (nowy), tests/unit/w40-highlight-title-coverage.test.ts, tests/unit/w40-place-basics.test.ts, tasks/W40-S03-tytuly-miejsc-z-faktu.md
Zmiana kierunku (właściciel, #778, przez sesję-rodzica 14.12): tytuł i opis strony miasta, powiatu i województwa zaczynają się od ludności, rodzaju i województwa (GUS, rok); potem najmocniejszy wyróżnik. Tytuł z faktu zostaje dla gmin i jako zapas.
Wymagane: tests/unit/w40-highlight-title-coverage.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md §1 i D11, docs/KONCEPT-WYROZNIKI.md §11.5, src/core/seo/highlight-page.ts (`highlightTitle`, `usedTitles`), src/core/seo/unit-page.ts:207
Zadanie:
- Najpierw policz (skrypt jednorazowy w PR, nie w repo), dlaczego `highlightTitle` zwraca `null` dla 214 stron: brak krótkiej formy, tytuł > 65 znaków, tytuł już użyty. Wynik wklej do PR.
- Potem dodaj kolejne próby przed zwróceniem `null`, w tej kolejności:
  1. następne wyróżniki tej jednostki (nie tylko główny), z tym samym sprawdzeniem długości i unikalności;
  2. krótsza forma nazwy wskaźnika (`titleIndicatorName`);
  3. wzór z miejscem w rankingu: „<Nazwa>: <N>. miejsce w Polsce – <krótka nazwa wskaźnika> (<rok>)”, gdy jednostka jest w pierwszej lub ostatniej dziesiątce.
- `pageTitle` w `sentences.ts` zostaje bez zmian. To ostatnia deska ratunku, której pilnują istniejące testy (s06, s08).
Gotowe, gdy:
- test na nagranym pliku wyróżników jednego województwa (`tests/fixtures`): odsetek jednostek z tytułem z faktu jest ≥ 90% (dziś niższy; podaj obie liczby);
- test: wszystkie tytuły ≤ 65 znaków i różne w obrębie zbioru;
- test: jednostka bez żadnego wyróżnika nadal dostaje `null` (czyli fallback);
- `pnpm build`: audyt bez nowych błędów, ostrzeżenia `template-share` i `main-fact-share` nie rosną. W PR wklej 5 tytułów przed i po.
Nie ruszaj: src/core/seo/sentences.ts, istniejących testów, `config/highlights.json`.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W40-S03]`; opis ma „Po ludzku”.
