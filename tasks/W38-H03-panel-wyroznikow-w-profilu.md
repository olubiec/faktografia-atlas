# H03 – Panel „Co wyróżnia {miejsce}” w profilu na mapie (wspólny komponent z danych wyróżników)
Status: **wdrożone** 02.12.2026 na gałęzi `claude/cool-cori-nxespz`. Plik zostaje jako specyfikacja. Poza listą „Zmieniaj” (na polecenie właściciela): mapa krótkich nazw wskaźników `shortNames` w `config/highlights.json`. Plik wyróżników profil pobiera od razu przy otwarciu (nie przy przewinięciu): istniejący test S19 wymaga zera nowych żądań przy „Pobierz i udostępnij”.
Cel: profil gminy, powiatu i województwa na `/mapa` pokazuje 4–8 kart wyróżników z całej biblioteki (duża liczba, zdanie, mini-kontekst, „Pokaż na mapie”) – ten sam komponent, który potem dostaje strona startowa (H05), z tego samego pliku `highlights/<WW>.json`.
Zmieniaj: src/view/highlights/HighlightsPanel.tsx, src/view/highlights/HighlightCard.tsx, src/view/highlights/HighlightContext.tsx, src/core/data/load-highlights.ts, src/view/profile/ProfileSheet.tsx, docs/PRODUKT.md, tests/unit/w38-h03-highlights-panel.test.tsx, tests/e2e/w38-h03-wyrozniki.spec.ts
Wymagane: tests/unit/w38-h03-highlights-panel.test.tsx, tests/e2e/w38-h03-wyrozniki.spec.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §6–§9 i §11, docs/PRODUKT.md §4 i §7, docs/STYL.md, src/view/profile/ProfileSheet.tsx, src/view/start/PlaceFacts.tsx i src/view/start/RoleCard.tsx (wzór wyglądu kart), src/view/start/YouAreHere.tsx (pasek rozkładu), src/view/start/useNearViewport.ts, src/core/data/load-parts.ts (wzór ładowania jednego pliku), src/core/highlights/cards.ts, codec.ts, sentences.ts (gotowe – nie zmieniaj), tests/fixtures/highlights/shard-12.json

Zadanie:
1. `load-highlights.ts`: pobiera jeden plik `/data/highlights/<WW>.json` (pamięć podręczna na województwo, jak `load-parts.ts`), błąd jako stan, nie wyjątek. Kod strony nie importuje pliku danych.
2. `HighlightsPanel.tsx` (props: `teryt`, `name`, `names`, `onShowOnMap(indicatorId, year)`, opcjonalnie `shard` do testów): nagłówek „Co wyróżnia {nazwa}”, podtytuł „Najciekawsze fakty z danych GUS za {rok} rok.”; ładuje plik, gdy sekcja zbliża się do ekranu (`useNearViewport`); karty z `highlightCards()`; fakt główny na pełną szerokość, reszta w siatce 2 kolumn od 600 px; na telefonie 4 karty + „Pokaż wszystkie ({n})”; ładowanie i błąd zwykłym zdaniem.
3. `HighlightCard.tsx`: etykieta typu z ikoną iconoir (`Icon` z `src/view/ui`), duża liczba, zdanie, mini-kontekst, źródło, przycisk „Pokaż na mapie” (dla karty P brak przycisku). Id wskaźnika może być z biblioteki (`b…`) – mapa je obsługuje.
4. `HighlightContext.tsx` (SVG): K/R/M/T – pasek rozkładu kraju z medianą i znacznikiem (dane `dist` z pliku, wzór `YouAreHere.tsx`); Z – dwa punkty i odcinek; S – oś min–max sąsiadów ze znacznikiem; W – „{miejsce}. z {N}” tekstem. `aria-label` po polsku.
5. `ProfileSheet.tsx` (plik ekranu – zgoda: KONCEPT §11.7): w zakładce Przegląd jedno wstawienie `<HighlightsPanel>` między `<ProfileOverview>` a listą wskaźników (`ProfileBasicList`); „Pokaż na mapie” woła `view.setIndicator` i `view.setYear` ze stanu `useMainView` przekazanego propsami (bez własnego czytania adresu, bez sztucznych zdarzeń – AGENTS.md, „Błędy powtarzalne”). Nic więcej w tym pliku.
6. `docs/PRODUKT.md`: §4 – sekcja „Co wyróżnia…” w Przeglądzie (nad listą 7 wskaźników, lista zostaje); §7 – wyjątek: wybór miejsca = `profiles/<WW>.json` + jeden `highlights/<WW>.json`, gdy panel zbliża się do ekranu (KONCEPT §11.3).
Zasady: tylko tokeny (klasy z `@theme`), bez `shadow-*`, `rounded-*`, `backdrop-blur`; **bez zakreślenia `korekta`** w panelu profilu (na ekranie jest już jedno); pola ≥ 44 px; animacje wyłączone przy `prefers-reduced-motion`; tekst przez React, bez HTML.

Gotowe, gdy:
- Test (fixture `shard-12.json`): panel powiatu tatrzańskiego pokazuje karty w kolejności z pliku, pierwsza ma klasę karty głównej i liczbę z `highlightNumber` (np. „59 razy więcej”); Wieliczka ma kartę „Wobec typowej gminy” ze zdaniem o nowych mieszkaniach.
- Test: żaden widoczny tekst panelu nie narusza `findViolations`; w panelu nie ma elementu z zakreśleniem `korekta`.
- Test: „Pokaż na mapie” woła `onShowOnMap` z id wskaźnika karty (także `b1243`) i jej rokiem; karta P nie ma przycisku.
- Test: na szerokości telefonu widać 4 karty i „Pokaż wszystkie (8)”; po kliknięciu 8.
- E2E `@PATH` `@W38-H03`: wybór powiatu na mapie → panel z ≥ 4 kartami → „Pokaż na mapie” zmienia `?i=` i `?y=` w 1 kliknięciu, profil zostaje otwarty.
- E2E: otwarcie profilu pobiera dokładnie jeden `profiles/<WW>.json` i najwyżej jeden `highlights/<WW>.json`; zero innych plików danych.
- E2E: na 360 i 390 px brak poziomego przewijania, napisy w kartach nie wychodzą poza pola; przy `prefers-reduced-motion` brak animacji.
Nie ruszaj: `ProfileOverview.tsx`, `ProfileSheetMobile.tsx`, `AtlasMap.tsx`, `Home.tsx`, `src/view/map/hooks/*`, `src/core/highlights/*`, `src/view/start/*`, istniejących testów. Jeśli `ProfileSheetMobile.tsx` nie używa `ProfileBody` z `ProfileSheet.tsx` i panel nie pojawia się na telefonie – opisz w PR i zatrzymaj się. Zrzuty wzorców odświeża właściciel (workflow „Update snapshots”) – napisz w PR.
Tytuł PR zaczyna się od `[W38-H03]`; opis ma „Po ludzku” (gdzie kliknąć na podglądzie: powiat tatrzański, Wieliczka, Kraków, województwo małopolskie – telefon i komputer) i zrzut telefonu.
