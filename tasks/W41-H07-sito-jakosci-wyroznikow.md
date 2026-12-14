# H07 – Bez pozornych sensacji: wyskoki jednego roku i „X razy więcej” przy medianie bliskiej zera
Cel: wyróżnik główny jest prawdziwą skrajnością miejsca, a nie artefaktem danych. Dziś najczęstsze fakty główne gmin to „Udział terenów zieleni … 54 razy więcej niż w typowej gminie (0,18)” (124 gminy) i „Posadzone drzewa: 233 na 1000 mieszkańców – 38 razy więcej” (70 gmin) – mediana bliska zera albo jednorazowa akcja w jednym roku.
Zmieniaj: src/core/highlights/candidates.ts, config/highlights.json, tests/unit/w41-highlight-quality.test.ts
Wymagane: tests/unit/w41-highlight-quality.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build; potem node scripts/data/build-highlights.mjs --report docs/research/H02-przeglad-wyroznikow.md (raport do PR, plików danych nie commitujesz)
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §3–§5 i §10, docs/research/H02-przeglad-wyroznikow.md, src/core/highlights/candidates.ts, src/core/highlights/prepare.ts
Zadanie (zgoda na zmianę `config/highlights.json` w zakresie nowych progów):
- M (wobec typowego miejsca) tylko gdy mediana ≥ `thresholds.mMinMedianShare` (proponuj 0,05) × p99 rozkładu poziomu; inaczej kandydat odpada (porównanie do prawie zera nic nie mówi).
- Kara „wyskok jednego roku”: gdy miejsce jest w skrajnych 5% tylko w ostatnim roku, a w żadnym z 2 poprzednich lat z danymi nie było w skrajnych 25% → punkty × `penalties.oneYearFactor` (proponuj 0,4). Dotyczy K, R, M.
- Nowe progi w `config/highlights.json` z opisem w polu `$opis`.
Gotowe, gdy:
- test: wskaźnik z medianą 0,18 i p99 40 nie daje kandydata M; z medianą 6 i p99 40 daje;
- test: miejsce skrajne tylko w ostatnim roku dostaje karę, skrajne trzy lata z rzędu – nie;
- w PR: tabela 10 najczęstszych faktów głównych gmin przed i po (z raportu robota) – żaden nie przekracza 3% gmin.
Nie ruszaj: select.ts, sentences.ts, istniejących testów, plików `public/data/*`.
Tytuł PR zaczyna się od `[W41-H07]`; opis ma „Po ludzku”.
