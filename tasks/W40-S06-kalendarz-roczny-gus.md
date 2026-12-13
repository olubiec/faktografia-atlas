# S06 – Premiery z wyprzedzeniem: kalendarz roczny GUS
Cel: automat zna dziś publikacje GUS dopiero w dniu ich wydania. Podstrony przyszłych dni w kalendarium są puste (sprawdzone 25.11 i ponownie 13.12.2026). GUS ma jednak **Kalendarz roczny** z datami na cały rok: `https://stat.gov.pl/kalendarz-roczny/`, HTML, sprawdzone 13.12.2026 (POTWIERDZONE). Strona ma zakładki miesięcy `<h2 class="month-MM">` i tabelę `nice-table` z wierszami „Nazwa informacji” (link) | „Dzień publikacji” (liczba). Przykłady: „Ludność. Stan i struktura oraz ruch naturalny w przekroju terytorialnym w 2025 r.”, „Bezrobocie rejestrowane 1-2 kwartał 2026 r.”, „Turystyka w 2025 r.”. Po tym zadaniu księga kalendarium dostaje zapowiedzi na 3 tygodnie naprzód. Dzięki temu strona `/nowe-dane` pokazuje „Wkrótce”, a lista dnia (W40-S05) zgłasza ranking przed premierą.
Decyzja właściciela 13.12.2026 (zmiana w `scripts/data` dozwolona tym zadaniem).
Zmieniaj: scripts/data/gus-calendar.mjs, scripts/data/premieres.mjs, tests/fixtures/gus-calendar/kalendarz-roczny.html (nowy, skrócony), tests/unit/w40-gus-year-calendar.test.ts
Wymagane: tests/unit/w40-gus-year-calendar.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test
Przeczytaj najpierw: scripts/data/gus-calendar.mjs (`parseDay`, `loadCalendar` i komentarz o `ahead`), scripts/data/premieres.mjs (dopasowanie `MIN_HITS`, księga `library/calendar.json`, `KEEP_DAYS`), src/core/facts/calendar-public.ts (`planned` w public/data/calendar.json, `CALENDAR_DAYS`, `CALENDAR_MAX_BYTES`), .github/workflows/fetch-premieres.yml i fetch-data.yml (gdzie księga powstaje; tylko do odczytu)
Zadanie:
- Nagraj stronę raz (`curl https://stat.gov.pl/kalendarz-roczny/`) i zapisz skróconą wersję do fixtures: 2–3 miesiące, po kilka wierszy, bez skryptów i menu. Testy nie łączą się z siecią.
- `parseYearCalendar(html, year)` → `[{ date: 'RRRR-MM-DD', title, href }]`. Rok bierzesz z argumentu. Wiersz bez dnia albo z niepoprawnym dniem pomijasz. Encje HTML dekodujesz jak `decode` (także znak `&#8203;`, widoczny w tytułach jako zero-width space).
- `loadYearCalendar(fetchText, { now, ahead = 21 })` → publikacje z najbliższych `ahead` dni. Na przełomie roku (np. 20 grudnia + 21 dni) sprawdź, czy strona przyjmuje rok w adresie (np. `?rok=2027`). Jeśli nie, styczeń następnego roku zostaje pusty i opisujesz to w PR. Błąd sieci = pusta lista (nic się nie psuje).
- `premieres.mjs`: zapowiedzi z `loadYearCalendar`, które pasują do wskaźnika głównego albo zmiennej biblioteki (ta sama reguła `MIN_HITS`), trafiają do księgi jako wpisy `planned` z datą. Wpis zaplanowany, który się już odbył, przechodzi ścieżką jak dziś. Duplikat (ten sam tytuł i data) nie powstaje.
- Popraw komentarz przy `ahead` w `loadCalendar`: harmonogram dzienny nadal pusty, ale jest kalendarz roczny.
Gotowe, gdy:
- test: z fixtures `parseYearCalendar` zwraca poprawne daty i tytuły (np. pozycja „Ludność. Stan i struktura …” z poprawnym dniem i miesiącem);
- test: `loadYearCalendar` z `now` = 10 czerwca i `ahead` = 21 zwraca tylko pozycje 10.06–01.07;
- test: publikacja „Bezrobocie rejestrowane …” pasuje do wskaźnika bezrobocia, a „Pogłowie świń …” nie pasuje do niczego;
- test: dwa przebiegi z tą samą zapowiedzią dają jeden wpis w księdze;
- test: błąd sieci → pusta lista, bez wyjątku.
Nie ruszaj: .github/workflows/*, src/core/facts/*, public/data/*, config/*, istniejących testów. Jeśli workflow musi coś wywołać inaczej, opisz w PR i zatrzymaj się.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 100–200 linii.
Tytuł PR zaczyna się od `[W40-S06]`; opis ma „Po ludzku”.
