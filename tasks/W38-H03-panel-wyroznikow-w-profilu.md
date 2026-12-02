# H03 – Panel „Co wyróżnia {miejsce}” w profilu na mapie
Cel: profil gminy, powiatu i województwa na `/mapa` pokazuje 4–8 kart wyróżników (duża liczba, zdanie, mini-kontekst, „Pokaż na mapie”) w układzie jak panel na stronie startowej, zamiast tylko stałej listy.
Zmieniaj: src/view/profile/ProfileSheet.tsx, src/view/profile/HighlightsPanel.tsx, src/view/profile/HighlightCard.tsx, src/view/profile/HighlightContext.tsx, src/core/data/load-highlights.ts, docs/PRODUKT.md, tests/unit/w38-h03-highlights-panel.test.tsx, tests/e2e/w38-h03-wyrozniki.spec.ts
Wymagane: tests/unit/w38-h03-highlights-panel.test.tsx, tests/e2e/w38-h03-wyrozniki.spec.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §8, docs/PRODUKT.md §4 i §7, docs/STYL.md, src/view/profile/ProfileSheet.tsx, src/view/profile/ProfileOverview.tsx, src/view/start/PlaceFacts.tsx, src/view/start/RoleCard.tsx, src/view/start/YouAreHere.tsx, src/view/start/useNearViewport.ts, src/core/data/load-parts.ts (wzór ładowania jednego pliku), src/core/highlights/codec.ts i sentences.ts (z H02)

Zadanie:
1. `load-highlights.ts`: pobiera jeden plik `/data/highlights/<WW>.json` (pamięć podręczna na województwo, jak `load-parts.ts`), błędy jako stan, nie wyjątek. Kod strony nie importuje pliku danych.
2. `HighlightsPanel.tsx`: sekcja z nagłówkiem „Co wyróżnia {nazwa}” i podtytułem „Najciekawsze fakty z danych GUS za {rok} rok.”; ładuje plik, gdy sekcja zbliża się do ekranu (`useNearViewport`); fakt główny na pełną szerokość, reszta w siatce 2 kolumn od 600 px; na telefonie 4 karty + „Pokaż wszystkie ({n})”; stan ładowania i błędu zwykłym zdaniem.
3. `HighlightCard.tsx`: etykieta typu z ikoną iconoir (`Icon` z `src/view/ui`), duża liczba (`highlightNumber`), zdanie (`highlightSentence`), mini-kontekst, źródło, przycisk „Pokaż na mapie” – woła `view.setIndicator` i `view.setYear` z propsów (stan z `useMainView` przekazany przez `ProfileSheet`; bez własnego czytania adresu, bez sztucznych zdarzeń).
4. `HighlightContext.tsx` (SVG): K/R/M/T – pasek rozkładu kraju z medianą i znacznikiem (wzór `YouAreHere.tsx`, dane `dist`); Z – dwa punkty i odcinek; S – oś min–max sąsiadów ze znacznikiem; W – „{miejsce}. z {N}” tekstem. Opis dla czytników (`aria-label`).
5. `ProfileSheet.tsx` (plik ekranu – zgoda w tym prompcie): w zakładce Przegląd jedno wstawienie `<HighlightsPanel>` pod blokiem bieżącego wskaźnika, nad listą 7 wskaźników. Nic więcej w tym pliku.
6. `docs/PRODUKT.md`: §4 – opis sekcji „Co wyróżnia…”; §7 – wiersz „Wybór miejsca”: `profiles/<WW>.json` + jeden plik `highlights/<WW>.json`, gdy panel zbliża się do ekranu.
Zasady: tylko tokeny (klasy z `@theme`), bez `shadow-*`, `rounded-*`, `backdrop-blur`; **bez zakreślenia `korekta`** w panelu (na ekranie jest już jedno); pola ≥ 44 px; animacje wyłączone przy `prefers-reduced-motion`; tekst przez React, bez HTML.

Gotowe, gdy:
- Test (fixture `tests/fixtures/highlights/shard-12.json` z H02): panel powiatu tatrzańskiego pokazuje 8 kart w kolejności punktów, pierwsza ma klasę karty głównej i liczbę „63 739”.
- Test: żaden widoczny tekst panelu nie narusza `findViolations`; w panelu nie ma elementu z zakreśleniem `korekta`.
- Test: „Pokaż na mapie” na karcie woła `setIndicator` z id wskaźnika karty i `setYear` z jej rokiem.
- Test: na szerokości telefonu widać 4 karty i przycisk „Pokaż wszystkie (8)”; po kliknięciu 8.
- E2E `@PATH` `@W38-H03`: wybór powiatu na mapie → panel z ≥ 4 kartami → „Pokaż na mapie” zmienia `?i=` i `?y=` w 1 kliknięciu, profil zostaje otwarty.
- E2E: otwarcie profilu pobiera dokładnie jeden `profiles/<WW>.json` i najwyżej jeden `highlights/<WW>.json`; zero innych plików danych.
- E2E: na 360 i 390 px brak poziomego przewijania, napisy w kartach nie wychodzą poza pola; przy `prefers-reduced-motion` brak animacji.
Nie ruszaj: `ProfileOverview.tsx`, `ProfileSheetMobile.tsx`, `AtlasMap.tsx`, `Home.tsx`, `src/view/map/hooks/*`, `src/core/highlights/*`, istniejących testów. Jeśli `ProfileSheetMobile.tsx` nie używa `ProfileBody` z `ProfileSheet.tsx` i panel nie pojawia się na telefonie – opisz w PR i zatrzymaj się. Zrzuty wzorców odświeża właściciel (workflow „Update snapshots”) – napisz w PR.
Tytuł PR zaczyna się od `[W38-H03]`; opis ma „Po ludzku” (gdzie kliknąć na podglądzie: np. powiat tatrzański, Wieliczka, Sobków – telefon i komputer) i zrzut telefonu.
