# H06 – Zdanie karty mówi wprost, które to miejsce w Polsce
Cel: zamiast „Wyższą wartość ma 67 z 2455 gmin w Polsce” karta mówi „68. miejsce wśród 2455 gmin w Polsce” albo „w pierwszych 3% gmin w Polsce”, a zmiana w 10 lat „8. największy spadek wśród 2328 gmin”. Przeciętna osoba ma od razu wiedzieć, jak skrajne jest miejsce (prośba właściciela 13.12.2026: „żeby każdy wiedział, co czyta”).
Zmieniaj: src/core/highlights/sentences.ts, tests/unit/w41-highlight-rank-words.test.ts, tests/unit/w37-h02-highlight-sentences.test.ts
Wymagane: tests/unit/w41-highlight-rank-words.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §3 i §7, src/core/highlights/sentences.ts (`highlightSentence`, przypadki K, R, Z)
Zadanie:
- K: miejsce 1 bez zmian („najwięcej/najmniej spośród …”). Miejsca 2–100: „{N}. miejsce wśród {total} {gmin} w Polsce (licząc od najwyższej|najniższej wartości).” – N = beyond + 1. Dalej: „w pierwszych {q}% {gmin} w Polsce z najwyższą|najniższą wartością.”
- Z: „{N}. największy wzrost|spadek wśród {total} {gmin}.” zamiast „Większy wzrost ma N−1 z …”; „mniejszy spadek” → „{N}. najmniejszy spadek …”.
- R zostaje, ale z tym samym słownictwem miejsca, gdy znamy miejsce.
- Zgoda właściciela (13.12.2026): w `tests/unit/w37-h02-highlight-sentences.test.ts` wolno zmienić wyłącznie oczekiwane brzmienie zdań K i Z na nowe (bez usuwania przypadków i asercji). Inne istniejące testy – bez zmian; jeśli któryś pada, opisz w PR i zatrzymaj się.
Gotowe, gdy:
- test: K z beyond 0, 5, 150 i rank 1 daje cztery oczekiwane zdania, każde z liczbą jednostek i „w Polsce”;
- test: Z ze wzrostem i spadkiem, rank 1 i rank 8, daje „Największy…” i „8. największy…”;
- test: żadne zdanie z pliku `tests/fixtures/highlights/shard-12.json` nie zawiera „wartość ma” ani „Większy … ma”, a słownik tonu (`findViolations`) jest pusty.
Nie ruszaj: `highlightTemplate` (audyt SEO liczy szablony po id), `src/core/seo/*`.
Tytuł PR zaczyna się od `[W41-H06]`; opis ma „Po ludzku”.
