# H01 – Logika wyróżników miejsca (punktacja i dobór 4–8 faktów)
Cel: dla każdej gminy, powiatu i województwa czysta funkcja wybiera 4–8 najciekawszych faktów z 20 wskaźników według punktacji z docs/KONCEPT-WYROZNIKI.md §2–§4, zawsze tak samo dla tych samych danych.
Zmieniaj: src/core/highlights/types.ts, src/core/highlights/candidates.ts, src/core/highlights/select.ts, config/highlights.json, tests/fixtures/highlights/national-2015-2025.json, tests/unit/w36-h01-highlights.test.ts
Wymagane: tests/unit/w36-h01-highlights.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md (całość), docs/KONCEPT-ODKRYCIA.md §2–§4, docs/KONCEPT-ODKRYCIA-V2.md §2 i §5, src/core/facts/types.ts, src/core/facts/detectors.ts, src/core/facts/percentiles.ts, src/core/facts/boundaries.ts, src/core/facts/neighbours.ts, src/core/facts/valence.ts, config/roles.json, config/facts.json

Zadanie:
1. `config/highlights.json` (zgoda na nowy plik w `config/` jest w tym prompcie): wagi typów, progi (ogon K 0,25 / wypełnienie 0,35, Z 0,10, M 2 razy, limit siły M = 5, S ≥ 4 sąsiadów, W ≥ 15 jednostek i miejsca 1–3, T ±5 percentyla, próg 0,5, 4–8 wyróżników, 1 na wskaźnik, 2 na grupę, 1 na grupę + typ, 3 na typ, powszechność 10% × 0,85 do 5 przebiegów), kary (mała próba 5 000 / × 0,6, skok rejestrowy 50% / × 0,4, skok w jednym roku 80% / × 0,5, świeżość × 0,7), tabela wag emocji (KONCEPT §3) i `phrases` – dla każdego z 20 wskaźników krótki temat w dopełniaczu do tytułów („nowych mieszkań”, „noclegów”, „lasu”…). Pole `$opis` po polsku.
2. `types.ts`: `HighlightType = 'K'|'R'|'M'|'Z'|'S'|'W'|'H'|'T'|'P'`, `Highlight` (typ, `indicatorId` albo null dla P, poziom, rok, wartość, porównanie jako unia per typ z KONCEPT §2, `score`), `HighlightsConfig`, `HighlightsInput` (wskaźniki, wartości, jednostki, pierścienie sąsiadów z `ringsFromTopology`, `valence`, config). Typy wejścia bierz z `src/core/facts/types.ts`, nie duplikuj.
3. `candidates.ts`: kandydaci jednej jednostki według KONCEPT §2–§3 (percentyl środkowy, rozkłady liczone raz na wskaźnik × poziom × rok i trzymane w pamięci podręcznej funkcji `prepareHighlights(input)`), kary i bezpieczniki (zmiany granic przez `boundaries.ts`, zero-guard, `fromParent` niedostępny – wartości tylko z własnego poziomu).
4. `select.ts`: `buildHighlights(input): Record<string, Highlight[]>` – sortowanie (punkty, `indicatorId`, typ), ograniczenia różnorodności, reguła uczciwości (`valence`), wypełnienie (miękkie K, T, karta P), korekta powszechności faktu głównego na poziomie. Bez `Math.random`, bez daty systemowej.
5. Fixture `tests/fixtures/highlights/national-2015-2025.json`: wycinek prawdziwych danych z `public/data/values` (lata 2015 i 2025, wszystkie jednostki, 6 wskaźników: population, density, dwellings-per-1000, forest-cover, income-per-capita, tourist-nights-per-1000) + pierścienie sąsiadów dla Wieliczki (1219053), powiatu tatrzańskiego (1217) i ich sąsiadów; `$opis` mówi, skąd wycięto. Bez wcięć.

Gotowe, gdy:
- Test: dwa wywołania i wywołanie z odwróconą kolejnością jednostek dają identyczny wynik (determinizm).
- Test: każda jednostka z danymi w ≥ 4 wskaźnikach ma 4–8 wyróżników; nigdy 2 razy ten sam wskaźnik, > 2 z jednej grupy, > 1 na parę grupa + typ, > 3 tego samego typu.
- Test (fixture): fakt główny Wieliczki to typ M dla `dwellings-per-1000` ze stosunkiem do mediany w przedziale 4,5–5,1; fakt główny powiatu tatrzańskiego to M dla `tourist-nights-per-1000`, punkty ograniczone limitem siły M.
- Test: wartość 0 we wskaźniku „na 1000” w gminie > 5 000 mieszkańców nie daje kandydata; gmina < 5 000 mieszkańców ma punkty × 0,6 (kopia fixture zmieniona w teście).
- Test: okno ze zmianą granic (skok powierzchni > 3%) nie daje wyróżnika Z ani H dla ludności.
- Test: gdy wybrane wyróżniki ze znanym kierunkiem są wszystkie „w górę”, a jest kandydat „w dół” z ≥ 50% punktów najsłabszego, trafia do wyniku.
- Test: jednostka bez mocnych kandydatów dostaje kartę P z liczbą wskaźników typowych.
- Test: po korekcie powszechności żaden fakt główny (wskaźnik + typ + kierunek) nie przekracza 10% jednostek poziomu albo wykonano 5 przebiegów.
Nie ruszaj: `src/core/facts/*` (tylko import), `config/roles.json`, `config/facts.json`, plików ekranu, istniejących testów.
Jedno zadanie = 1 zachowanie; wyjątkowo do ok. 300 linii kodu w 3 plikach (decyzja w prompcie), każdy plik ≤ 200 linii.
Tytuł PR zaczyna się od `[W36-H01]`; opis ma „Po ludzku” (co algorytm wybiera i dlaczego, bez kodu) i tabelę: Wieliczka i powiat tatrzański – lista wyróżników z punktami.
