# H09 – Gminy porównywane na większej części biblioteki
Cel: dziś gmina jest porównywana na 112 wskaźnikach (próg 1 500 gmin z wartością, dane nie starsze niż 4 lata), choć biblioteka ma ok. 1 000 zmiennych gminnych z danymi od 2022 r. i rośnie codziennie. Po zadaniu gminy porównujemy na możliwie wielu wskaźnikach bez utraty jakości.
Zmieniaj: config/highlights.json, src/core/highlights/prepare.ts, tests/unit/w42-highlight-coverage.test.ts
Wymagane: tests/unit/w42-highlight-coverage.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build; node scripts/data/build-highlights.mjs --report … (raport do PR)
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §2, src/core/facts/anomaly-sources.ts (`sourceKind`), scripts/data/anomaly-sources.mjs
Zadanie (zgoda na zmianę `config/highlights.json`): policz w PR, ile wskaźników gminnych przechodzi przy progu 1 500 / 1 200 / 1 000 gmin i przy roku ≥ najnowszy − 4 / − 6; wybierz próg, przy którym przegląd 30 losowych gmin nie daje nowych zdań „dla specjalistów” (lista w PR). Wskaźnik z gminami bez wartości porównuje tylko gminy z wartością, a zdanie podaje ich liczbę (już tak jest).
Gotowe, gdy:
- test: próg z configu jest czytany w `prepareAll` dla każdego poziomu;
- w PR: liczba porównywanych wskaźników gminnych przed i po (cel ≥ 200), plik `highlights/<WW>.json` nadal ≤ 50 KB gzip.
Nie ruszaj: select.ts, sentences.ts, istniejących testów.
Tytuł PR zaczyna się od `[W42-H09]`; opis ma „Po ludzku”.
