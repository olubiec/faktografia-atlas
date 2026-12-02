# H02 – Robot wyróżników: plik danych na województwo i zdania po polsku
Cel: po każdej aktualizacji danych robot zapisuje wyróżniki wszystkich jednostek do `public/data/highlights/<WW>.json`, a jeden moduł składa z nich poprawne po polsku zdania – te same w profilu i na stronach miejsc.
Zmieniaj: scripts/data/build-highlights.mjs, src/core/highlights/codec.ts, src/core/highlights/sentences.ts, public/data/highlights/*, .github/workflows/fetch-data.yml, docs/research/H02-przeglad-wyroznikow.md, tests/fixtures/highlights/shard-12.json, tests/unit/w37-h02-highlights-shard.test.ts, tests/unit/w37-h02-highlight-sentences.test.ts
Wymagane: tests/unit/w37-h02-highlights-shard.test.ts, tests/unit/w37-h02-highlight-sentences.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §5–§7, docs/KONCEPT-ODKRYCIA-V2.md §4–§5, docs/PRODUKT.md §7, scripts/data/build-facts.mjs (wzór: Vite `ssrLoadModule`, bez nowych pakietów), src/core/highlights/* (z H01), src/core/facts/codec.ts, src/core/facts/human-scale.ts (`plural`, `times`), src/core/facts/roles.ts (`subjectOf`), src/core/facts/tone-guard.ts

Zadanie:
1. `codec.ts`: zapis zwarty `HighlightsShard` z KONCEPT §5 (`v`, `woj`, `generatedAt`, `ind`, `dist` dla trzech poziomów, `near`, `u`) – `encodeShards(build, units, generatedAt)` i `decodeHighlights(shard, teryt): Highlight[]`. `generatedAt` = najnowsze `fetchedAt` z plików wartości (nie zegar).
2. `scripts/data/build-highlights.mjs`: czyta `public/data/values/*`, `units.json`, `config/indicators.json`, `config/highlights.json`, `config/roles.json` (valence), pierścienie sąsiadów z `public/geo/admin.topo.json` przez `ringsFromTopology`; woła `buildHighlights` (H01); zapisuje 16 plików bez wcięć. Opcja `--report <plik>`: statystyki pokrycia (odsetek jednostek z ≥ 4 i ≥ 6 mocnymi wyróżnikami na poziom, najczęstsze fakty główne, typy) i 50 losowych miejsc (stałe ziarno) ze zdaniami → `docs/research/H02-przeglad-wyroznikow.md`.
3. `.github/workflows/fetch-data.yml` (zmiana na prośbę w tym prompcie): jeden krok „Zbuduj wyróżniki (public/data/highlights/)” zaraz po kroku faktów, z tym samym warunkiem `if`. Nic więcej w workflow.
4. `sentences.ts`: `highlightSentence(h, ctx)` i `highlightTemplate(h)` dla 9 typów według tabeli KONCEPT §6, z odmianą rodzaju jednostki (gmina / powiat / województwo; miasto na prawach powiatu = powiat), liczebnikami (`plural`), województwem w dopełniaczu i miejscowniku, formatem liczb `pl-PL`, „pkt proc.” dla %, „razy” (`times`). Do tego `highlightNumber(h)` (duża liczba na karcie) i `highlightSource(h)` („GUS BDL, {rok} · {jednostka}”). Bez wzmacniaczy i ocen.
5. Uruchom robota lokalnie i dodaj wygenerowane `public/data/highlights/*.json` do PR; kopia `12.json` (małopolskie: Wieliczka, powiat tatrzański) jako `tests/fixtures/highlights/shard-12.json` – fixture dla H03 i H04.

Gotowe, gdy:
- Test: `decodeHighlights(encode(...))` zwraca te same wyróżniki co `buildHighlights` dla fixture z H01 (zapis bez strat poza zaokrągleniem punktów do 0,01).
- Test: każdy plik `public/data/highlights/*.json` ≤ 80 KB surowo i ≤ 20 KB po gzip (zlib w teście), bez wcięć, `v` = 1; wszystkie TERYT z danymi z `units.json` są w swoim pliku.
- Test: w plikach ≥ 95% gmin i ≥ 99% powiatów ma ≥ 4 wyróżniki.
- Test: zdania dla wszystkich wyróżników z pliku `12.json` przechodzą `findViolations` bez błędów i mają ≤ 180 znaków; zawierają liczbę i rok.
- Test: odmiana – „1 gmina / 2 gminy / 5 gmin / 22 gminy”, „z 380 powiatów”, „z 16 województw”, „w typowym powiecie”, „każdej z 7 sąsiednich gmin”; dopełniacz i miejscownik wszystkich 16 województw („województwa małopolskiego”, „w małopolskim”).
- Test: zdanie Wieliczki (fixture) = „Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców – 4,8 razy więcej niż w typowej gminie (2,8).” (albo różnica opisana w PR, jeśli `subjectOf` daje inną nazwę).
- Test: plik workflow ma krok `node scripts/data/build-highlights.mjs` po kroku `build-facts.mjs`.
- `docs/research/H02-przeglad-wyroznikow.md` zawiera statystyki pokrycia i 50 miejsc do przeglądu przez właściciela.
Nie ruszaj: `src/core/highlights/candidates.ts`, `select.ts`, `types.ts` (zmiana potrzebna → opisz w PR i zatrzymaj się), `scripts/data/build-facts.mjs`, `public/data/facts/*`, plików ekranu, innych kroków workflow.
Tytuł PR zaczyna się od `[W37-H02]`; opis ma „Po ludzku”, tabelę pokrycia i prośbę do właściciela: przejrzyj 50 miejsc i zaznacz zdania nudne, nieuczciwe, krzykliwe albo obraźliwe.
