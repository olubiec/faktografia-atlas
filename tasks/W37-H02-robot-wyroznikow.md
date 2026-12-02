# H02 – Robot wyróżników: plik danych na województwo i zdania po polsku
Status: **wdrożone** 02.12.2026 na gałęzi `claude/cool-cori-nxespz` (razem z H01). Plik zostaje jako specyfikacja.
Cel: po każdej aktualizacji danych robot zapisuje wyróżniki wszystkich jednostek do `public/data/highlights/<WW>.json` z 20 wskaźników głównych i całej biblioteki GUS, a jeden moduł składa z nich zdania – te same na stronie startowej, w profilu i na stronach miejsc.
Zmieniaj: scripts/data/anomaly-sources.mjs, scripts/data/build-highlights.mjs, src/core/highlights/codec.ts, src/core/highlights/sentences.ts, src/core/highlights/cards.ts, src/core/highlights/report.ts, public/data/highlights/*, .github/workflows/fetch-data.yml, docs/research/H02-przeglad-wyroznikow.md, tests/fixtures/highlights/shard-12.json, tests/unit/w37-h02-highlights-shard.test.ts, tests/unit/w37-h02-highlight-sentences.test.ts
Wymagane: tests/unit/w37-h02-highlights-shard.test.ts, tests/unit/w37-h02-highlight-sentences.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §2, §6–§8, docs/PRODUKT.md §7, scripts/data/build-facts.mjs (wzór: Vite `ssrLoadModule`, gałąź `data/library` przez `git show`, bez API BDL i bez nowych pakietów), src/core/highlights/* (z H01), src/core/facts/anomaly-cards.ts (`fmtNumber`), src/core/facts/human-scale.ts (`times`), src/core/facts/tone-guard.ts

Zadanie:
1. `scripts/data/anomaly-sources.mjs` – jeden loader biblioteki dla obu robotów: parametr `levels` (domyślnie same gminy – robot faktów i strona startowa bez zmian; pliki `facts/*` mają wyjść bajt w bajt takie same), wartości trzech poziomów na wspólnej osi lat, pola `path` i `bdlVarId`.
2. `codec.ts`: `encodeShards(build, generatedAt)` i `decodeHighlights(shard, teryt)`; plik v2 z KONCEPT §6 (`ind` tylko użyte wskaźniki, `dist` tylko pary wskaźnik × poziom potrzebne do pasków). `generatedAt` = najnowsze `fetchedAt` z plików wartości.
3. `scripts/data/build-highlights.mjs`: wskaźniki główne + biblioteka (trzy poziomy), pierścienie z `public/geo/admin.topo.json`, lata zmian granic z ludności i gęstości; zapis 16 plików bez wcięć; `--report <plik>`: liczba wskaźników na etapach, pokrycie, najczęstsze fakty główne, typy, 50 losowych miejsc (stałe ziarno) ze zdaniami → `docs/research/H02-przeglad-wyroznikow.md`.
4. `.github/workflows/fetch-data.yml` (zgoda – KONCEPT §11.7): krok „Zbuduj wyróżniki (public/data/highlights/)” zaraz po kroku faktów, z tym samym `if`, i `git add public/data/highlights/` w kroku zapisu danych (inaczej pliki by nie trafiły do commita). Nic więcej.
5. `sentences.ts` + `cards.ts`: `highlightSentence`, `highlightTemplate`, `highlightNumber`, `highlightSource`, `highlightCards(shard, teryt, names)` (etykieta typu, zdanie, liczba, źródło, kategoria); odmiana poziomów, województwo w dopełniaczu i miejscowniku, „pkt proc.” dla %, „razy/raza”; bez wzmacniaczy i ocen.
6. Uruchom robota lokalnie i dodaj `public/data/highlights/*.json`; kopia `12.json` jako `tests/fixtures/highlights/shard-12.json` (fixture dla H03 i H04).

Gotowe, gdy:
- Test: `decodeHighlights(encodeShards(...))` zwraca te same wyróżniki co `buildHighlights` dla fixture z H01 (bez strat poza zaokrągleniem).
- Test: 16 plików, każdy ≤ 160 KB surowo i ≤ 50 KB po gzip, bez wcięć, `v` = 2; każda jednostka z `units.json` jest w swoim pliku.
- Test: ≥ 95% gmin i ≥ 99% powiatów ma ≥ 4 wyróżniki; w plikach ≥ 200 różnych wskaźników, prawie wszystkie z biblioteki.
- Test: wszystkie zdania pliku `12.json` przechodzą `findViolations`, mają ≤ 180 znaków, liczbę i rok.
- Test: zdanie Wieliczki = „Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców (2025) – 4,8 raza więcej niż w typowej gminie (2,8).”; odmiana poziomów i 16 województw; zmiana w pkt proc. i w %.
- Test: workflow ma `node scripts/data/build-highlights.mjs` po `build-facts.mjs` i `git add` z `public/data/highlights`.
- `docs/research/H02-przeglad-wyroznikow.md` ma statystyki i 50 miejsc do przeglądu przez właściciela.
Nie ruszaj: `src/core/highlights/candidates.ts`, `select.ts`, `types.ts` (zmiana potrzebna → opisz w PR i zatrzymaj się), `scripts/data/build-facts.mjs`, `public/data/facts/*`, plików ekranu, innych kroków workflow.
Tytuł PR zaczyna się od `[W37-H02]`; opis ma „Po ludzku”, tabelę pokrycia i prośbę: przejrzyj 50 miejsc i zaznacz zdania nudne, nieuczciwe, krzykliwe albo obraźliwe.
