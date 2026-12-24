# Ciekawostki o miejscach – fakty, panel i wyróżniki (stan 22.12.2026)

Jeden dokument o tym, jak strona wybiera i opisuje ciekawe liczby o miejscach. Zastępuje dawne `KONCEPT-ODKRYCIA.md`, `KONCEPT-ODKRYCIA-V2.md` i `KONCEPT-WYROZNIKI.md` (pełne wersje, pomiary i plany fal są w historii git).
Numery sekcji (A2, B3, C4…) są takie jak w dawnych plikach, bo cytuje je kod: A = dawne „Odkrycia” (fakty F1–F9), B = dawne „Odkrycia v2” (panel „na tle Polski”), C = dawne „Wyróżniki”.

## Najważniejsze w 6 zdaniach
1. Działa **jeden mechanizm ciekawostek – wyróżniki (część C)**: ten sam dla strony startowej, profilu na mapie i stron miejsc (`/gmina/…`, `/powiat/…`, `/wojewodztwo/…`).
2. Wyróżniki przeglądają 20 wskaźników głównych i całą bibliotekę GUS (po sicie strony), liczy je robot do `public/data/highlights/<WW>.json`.
3. Starszy silnik faktów F1–F9 (część A) nadal liczy listy, zestawienia, tematy, „Odkrycie dnia”, świeże dane i pakiet „Do materiałów”.
4. Tekst powstaje wyłącznie ze stałych szablonów i liczb z `public/data`: **zero AI, zero przyczyn, zero ocen** („najlepsza/najgorsza gmina”).
5. Ton redakcyjny, nie clickbaitowy (B5): siłę daje liczba i porównanie, nie przymiotnik; mocna i słabsza strona zawsze razem.
6. Liczby, wagi i progi zmienia się w `config/highlights.json`, `config/facts.json`, `config/roles.json` – bez kodu.

---

# Część A. Fakty F1–F9 (dawne „Odkrycia”, v1 z 22.11.2026)

## A2. Pułapki w danych (reguły, bez których powstają fałszywe „sensacje”)
1. **Zmiany granic.** Skok powierzchni (ludność ÷ gęstość) > 3% rok do roku = zmiana granic (np. Opole 2017, Zielona Góra 2015, Supraśl 2025). Okno z takim skokiem wyklucza fakty o zmianie liczby osób (`boundaries.ts`).
2. **Błędy pojedynczych lat** (np. Hel 2023: skok powierzchni +316%) – łapie je ta sama reguła.
3. **Małe gminy i wskaźniki „na 1000”.** Dla jednostek < 5 000 mieszkańców takie wskaźniki ze średniej 3 lat albo pominięte w skrajnościach.
4. **Obwarzanki** (miasto otoczone gminą wiejską o tej samej nazwie): przy < 4 sąsiadach rama „sąsiedzi” bierze sąsiadów sąsiadów; nazwy zawsze z rodzajem („miasto Wałcz”, „gmina wiejska Wałcz”).
5. **Trywialne rekordy** (płace rosną wszędzie) – tylko rekordy względem kraju.

## A3. Fakt – definicja i katalog
Fakt = rekord danych `{ typ, teryt, wskaźnik, rok, wartość, rama, porównanie, siła }`. Tekst powstaje w kodzie ze stałego szablonu (ten sam w aplikacji i na stronach statycznych). Każdy fakt ma liczbę i rok.

| Typ | Reguła | Przykład |
|---|---|---|
| F1 Skrajność w Polsce | 1% górny/dolny w swoim poziomie | „Najwyższe w Polsce dochody budżetu na mieszkańca: 35 169 zł (2025).” |
| F2 Skrajność w województwie | miejsce 1–3 lub 3 ostatnie, gdy ≥ 15 jednostek | „3. miejsce w małopolskim pod względem nowych mieszkań na 1000 osób.” |
| F3 Na tle sąsiadów | wartość poza zakresem wszystkich sąsiadów (≥ 4) | „Najmniej osób 65+ spośród 8 gmin dookoła: 12,5%.” |
| F4 Wyjątkowa zmiana 10 lat | 2% górnych/dolnych zmian, okno bez zmiany granic | „Ludność +97% od 2015 r. – najszybszy wzrost w Polsce.” |
| F5 Rekord względny | najdalej od mediany kraju w całej serii, odchylenie > 15% | „Bezrobocie najniższe względem średniej kraju od 2004.” |
| F6 Odwrócenie trendu | ≥ 5 lat spadku, potem ≥ 3 lata wzrostu (lub odwrotnie) | „Po 9 latach spadku liczba mieszkańców rośnie od 2022 r.” |
| F7 Przegonienie | jednostka przekroczyła średnią województwa/kraju | „Od 2021 r. płaca wyższa niż średnia województwa.” |
| F8 Bliźniak | najbliższa jednostka w innym województwie wg ~10 wskaźników | „Najbardziej podobna gmina w Polsce: X (woj. Y).” |
| F9 Typowość | brak F1–F8 → wskaźniki najbliżej mediany | „Pod względem płac, wieku i bezrobocia – blisko środka Polski.” |

Zasady tekstu: „najwyższy/najniższy”, nie „najlepszy/najgorszy”; bez wykrzykników i ocen; liczby formatem z `src/core/format`; miejsce zawsze „z N”; remisy „ex aequo”.

## A4. Który fakt pokazać – siła
`siła = rzadkość × waga ramy × waga wskaźnika × świeżość`, potem dobór z różnorodnością.
- Rzadkość: −log(percentyl skrajności). Waga ramy: kraj 1,0 · zmiana 10 lat 0,9 · województwo 0,7 · sąsiedzi 0,7 · przełom 0,6 · rekord względny 0,5 · typowość 0,2.
- Waga wskaźnika w `config/facts.json`. Świeżość: ostatni rok 1,0, starszy 0,7.
- Różnorodność: najwyżej 1 fakt na wskaźnik i 2 na grupę wśród 3 pokazanych. Każda jednostka ma ≥ 3 fakty (F9 jako ostatnia deska).

## A5. Lokalizacja
- Bez lokalizacji z IP. Główna droga: szukajka miejscowości (miejscowość → gmina).
- „Użyj mojej lokalizacji” tylko na przycisk: współrzędne zostają w telefonie, gminę znajduje sprawdzenie punktu w granicach z `admin.topo.json`.
- Wybór zapamiętany w `localStorage` (sam TERYT) – decyzja A13.3.

## A6. Strona startowa – sekcja pod „Otwórz mapę”
- **Stan A (nie znamy miejsca):** „Twoje miejsce” (szukajka + lokalizacja), „Odkrycie dnia” (jeden fakt krajowy, ten sam dla wszystkich danego dnia), zestawienia (karty z listami).
- **Stan B (znamy miejsce):** panel wyróżników miejsca (C9), dalej jak w stanie A, link „Zmień miejsce”.
- Każdy fakt = 1 kliknięcie do mapy z właściwym wskaźnikiem, rokiem i miejscem. Bez JS i przy `prefers-reduced-motion` karty statyczne.

## A7. Zestawienia, „Nowe dane GUS”, kalendarz tematów
| Pomysł | Werdykt |
|---|---|
| Newsy z cudzych portali, artykuły z AI, osobny „artykuł” dla każdej gminy | **Nie** (prawo wydawców prasy, kara Google za masową treść) |
| Zestawienia (ok. 25 stron list, np. „Najszybciej rosnące gminy”) | **Tak** – szablon, aktualizacja raz w roku (`config/lists.json`) |
| „Nowe dane GUS” – strona przy nowym roku wskaźnika | **Tak, automatycznie** od 23.12.2026 (SEO.md D22): razem z danymi, po testach i kontroli liczb |
| Kalendarz tematów | **Tak** – w danym miesiącu fakty tematu miesiąca dostają mnożnik (`config/facts.json`); właściciel dopisuje temat jedną linią |

## A7a. Trendy wyszukiwań
- Jedyne pewne źródło: **Search Console** (zapytania, na które już się wyświetlamy). Google Trends tylko ręcznie; bez skraperów.
- Trend **zmienia kolejność prawdziwych faktów, nie tworzy stron** (`trend-boost.ts`, workflow `seo-weekly.yml`).
- Raport tygodniowy ma sekcję „Tematy do rozważenia”; nowe strony powstają tylko po decyzji właściciela.
- 7 stałych hubów `/temat/<grupa>` zamiast stron pod chwilowy trend.
- Przewidywalne szczyty (publikacje GUS, PIT, wrzesień – przedszkola…) z kalendarza: stronę odświeżamy 2–4 tygodnie przed szczytem.

## A7b. Układ treści (4 warstwy)
W1 Miejsca (strony z faktami i wyróżnikami) · W2 Tematy (huby, zestawienia, rankingi) · W3 Zdarzenia („Nowe dane GUS” – automat z kontrolą liczb; odświeżenia przed szczytami) · W4 Sygnały (Search Console → tylko kolejność faktów).

## A8. SEO faktów
Zdania z liczbą, rokiem i źródłem nadają się do cytowania przez wyszukiwarki i AI. Ryzyko: ten sam szablon zdania na zbyt wielu stronach – audyt przy `pnpm build` ostrzega, gdy szablon jest na > 30% stron.

## A9. Architektura i budżety
- Robot: `scripts/data/build-facts.mjs` → `public/data/facts/<WW>.json` i `public/data/facts-start.json` (≤ 5 KB).
- Logika: `src/core/facts/` (czysta, Vitest) – ten sam kod dla aplikacji i stron statycznych.
- Start pobiera w pierwszych sekundach tylko `facts-start.json`; plik województwa dopiero po wyborze miejsca.
- Fakty to dane, tekst składa React (bez `dangerouslySetInnerHTML`); strony statyczne przez `escapeHtml`.

## A13. Decyzje (przyjęte 22.11.2026)
1. „Przykłady” na starcie → „Odkrycia”. 2. Pary do porównania na starcie znikają. 3. Zapamiętanie miejsca w przeglądarce (tylko TERYT). 4. Przycisk „Użyj mojej lokalizacji”. 5. „Nowe dane GUS” tylko po akceptacji właściciela (zmienione 23.12.2026: publikacja automatyczna, SEO.md D22). 6. Zmiana granic nie jest ciekawostką, tylko wykluczeniem. 7. Listę zestawień wybiera właściciel. 9. 7 stałych hubów tematycznych. 10. Trend z Search Console zmienia tylko kolejność faktów.

## A15. Świeże dane (W27-D02)
- Świeży = wskaźnik, którego ostatni rok danych właśnie się zmienił. Księga `public/data/facts/fresh.json` (`{ id: { year, since } }`); `since` z danych, nie z zegara.
- Okno `fresh.days` (28 dni) w `config/facts.json`; potem mnożniki znikają same.
- Fakty świeżego wskaźnika × `fresh.boost` (1,6), dodatkowo × `fresh.extremeBoost` (1,3) dla 1. miejsca w kraju i rekordu serii.
- Pierwsze `fresh.dailySlots` (7) dni „Odkrycia dnia” i pierwsze zestawienie pokazują świeże dane.

## A16. Pakiet „Do materiałów” (W29-D08)
- Tekstowy pakiet do 8 pozycji do postów: zdanie, liczba, top 5 i dół 5, średnia, zmiana w 10 lat, źródło „GUS, BDL, <rok>”, link do mapy, ostrzeżenia (mała gmina, przerwa w serii, zmiana granic). To nie generator grafik (ten jest w prywatnym repo).
- Kolejność: premiera GUS z 7 dni → świeże dane → skrajności → temat na czasie.
- Liczby tylko z danych; ten sam stan danych daje identyczny plik.
- Gdzie: sekcja „Do materiałów” w tablicy „Kalendarium danych”; pliki `library/materials/<RRRR-MM-DD>.md` i `latest.json` na gałęzi `data/library`.

---

# Część B. Panel „na tle Polski” (dawne „Odkrycia v2”, 27.11.2026)
Panel ze startu zastąpiły dziś karty wyróżników (C9), ale zasady tonu, ludzkiej skali i udostępniania obowiązują dalej.

## B3. Karty o stałych rolach
- Role: **Najbardziej nietypowe · Mocna strona · Słabsza strona · Największa zmiana w 10 lat · Na tle sąsiada**, pod nimi „Najbardziej podobna gmina”.
- „Mocna/Słabsza strona” tylko dla wskaźników z jednoznacznym kierunkiem (`valence` w `config/roles.json`).
- Na tle sąsiada: „lepiej w N z 11 wskaźników”, domyślnie sąsiad o podobnej liczbie ludności (`neighbour-compare.ts`).
- Pytanie przed wynikiem (tylko jedna karta, zawsze z „Pokaż wynik”, bez punktów i „Brawo!”) – `guess.ts`.
- Pasek „Na tle kraju”: rozkład wszystkich gmin, mediana, znacznik miejsca (SVG, `YouAreHere.tsx`).
- Gdy karty brak, mówimy to wprost zamiast wypełniacza.

## B4. Ludzka skala (`src/core/facts/human-scale.ts`)
| Sytuacja | Forma | Przykład |
|---|---|---|
| „na 1000” / „na 10 tys.”, wartość < połowy podstawy | „1 na N osób” | 32 na 1000 → „1 na 31 mieszkańców” |
| „na 10 tys.” powyżej 1 000 | „prawie 1 na osobę” | 9 518 → „prawie 1 firma na mieszkańca” |
| % w przedziale 10–90 | ułamek słowny | 65,1% → „dwie trzecie powierzchni” |
| stosunek do typowej gminy ≥ 1,5 | „N razy więcej/mniej niż w typowej gminie” | „13 razy więcej” |
| percentyl ≥ 90 / ≤ 10 | „górne / dolne N% gmin” | „dolne 3%” |
Zakazy: przyczyny, porównania spoza danych, zaokrąglenia w górę. Pod spodem zawsze liczba urzędowa z rokiem.

## B5. Ton – redakcyjny, nie clickbaitowy
- Siłę daje liczba i porównanie, nie przymiotnik. Piszemy jak dobry dział danych w gazecie.
- **Nie piszemy:** „tylko”, „aż”, „zaledwie”, „szok”, „niesamowite”, pytań-przynęt („Wiesz, że…?”), wykrzykników, emotikonów, „dziwne, ale prawdziwe”, słownictwa meczowego, „Wy/Wasza”, ironii, przyczyn, „najgorsza/najlepsza gmina”.
- **Piszemy:** pełne zdanie z nazwą miejsca, liczbą, punktem odniesienia („w typowej gminie”) i rokiem; „3,3 razy”, nie „3,3×”.
- Wyróżnienie robi typografia, nie słowa. Słownik zakazanych słów: `src/core/facts/tone-guard.ts` (test).
- Zawsze mocna i słabsza strona razem – uczciwość buduje zaufanie.

## B6. Sprawdzanie i udostępnianie
- „Udostępnij” na karcie: Web Share (telefon) / „Kopiuj” (komputer), tekst z liczbą, rokiem, „GUS” i linkiem, bez zachęt typu „Sprawdź swoją gminę!” (`share-text.ts`).
- „Co się zmieniło od ostatniej wizyty” – tylko z zapamiętanego TERYT i daty w `localStorage` (`since-last-visit.ts`).
- Nie robimy: rankingów „najgorszych gmin”, quizów z punktami, memów i obrazków z AI, komentarzy, kont, powiadomień.

---

# Część C. Wyróżniki miejsca – mechanizm obowiązujący (v3, 14.12.2026)

## C1. Gdzie działa
- Strona startowa (stan B), profil na mapie (panel nad listą wskaźników) i strona miejsca (tytuł, opis, sekcja „Co wyróżnia…”) – **ten sam plik i te same zdania**.
- `scripts/data/anomaly-sources.mjs` – jeden loader biblioteki dla robota faktów i robota wyróżników.

## C2. Biblioteka – ile wskaźników
3 745 zmiennych pobranych → 1 322 po sicie strony (`config/library-curation.json`) → 549 porównywalnych między miejscami → 556 razem z 20 głównymi. Po progach liczby jednostek i świeżości (rok ≥ najnowszy − 4) porównujemy ok. 112 wskaźników dla gmin, 238 dla powiatów, 474 dla województw (stan 02.12; W42-H09 poszerzył zakres dla gmin).

## C3. Wyróżnik – rekord, nie tekst
Wyróżnik = `{ typ, wskaźnik, poziom, rok, wartość, porównanie, punkty }` (`src/core/highlights/types.ts`). Miejsce dostaje 4–8 wyróżników; pierwszy to **fakt główny** (duża karta, tytuł i opis strony).

| Kod | Typ | Kandydat, gdy |
|---|---|---|
| K | Na tle kraju | miejsce od bliższego końca ≤ 25% jednostek poziomu |
| R | Rzadkość | miejsce 2–10 z ≥ 50 i okrągły próg, który ma ≤ 10 jednostek |
| M | Wobec typowego miejsca | wartość ≥ 2 razy albo ≤ ½ mediany kraju |
| Z | Zmiana w 10 lat | zmiana w ogonie ≤ 10% rozkładu zmian, okno bez zmiany granic |
| S | Na tle sąsiadów | wartość poza zakresem wszystkich ≥ 4 sąsiadów |
| W | W województwie | miejsce 1–3 od góry albo dołu, gdy w województwie ≥ 15 jednostek |
| **J** | **Jedyne w Polsce** (W42-H08) | miejsce jest w skrajnych 5% dwóch niepowiązanych wskaźników (\|r\| < 0,3) z popularnych kategorii (waga ≥ 0,9) i **żadna inna jednostka poziomu nie ma tego połączenia**; najwyżej 1 J na miejsce i J ma najwyżej 25% jednostek poziomu (`combos.ts`, progi `COMBO`) |
| T | Typowo | percentyl 45–55 (tylko wypełnienie) |
| P | Profil typowy | < 3 mocne wyróżniki → jedna karta zbiorcza |
Remisy liczą się na niekorzyść.

## C4. Punktacja (`config/highlights.json`)
`punkty = siła(typ) × waga_typu × waga_kategorii × kary × korekta_powszechności`
- Normalizacja per wskaźnik: miejsce i percentyl zamiast surowych liczb.
- Waga typu: K 1,0 · R 1,0 · Z 0,9 · M 0,8 · S 0,7 · W 0,6 · T 0,3 · P 0,3.
- Waga kategorii: Pieniądze, Praca, Mieszkania, Ludność 1,0 · Dzieci i szkoła 0,95 · Zdrowie, Bezpieczeństwo 0,9 · Kultura i turystyka 0,85 · Firmy, Środowisko 0,8 · Transport 0,75 · reszta 0,6. Mnożniki `boost` po fragmencie nazwy.
- Kary: mała gmina (< 5 000) × 0,6 · skok rejestrowy × 0,4 · jeden krok > 80% zmiany × 0,5 dla Z · zero przy > 5 000 mieszkańców we wskaźniku „na N” = odrzucony · zmiana granic = bez Z · stary rok × 0,7.
- Powszechność: ten sam fakt główny na > 10% jednostek poziomu → × 0,85.
- **Jakość faktów (W42-H10, `quality.ts`):** odsetek z małej podstawy (wartości to proste ułamki 1/2, 1/3, 3/4… u ≥ 8% jednostek, np. „100% nowych mieszkań z kotłem na biopaliwa” z 1 mieszkania) – wskaźnik nie jest porównywany na tym poziomie; ten sam temat w jednym miejscu tylko raz (zostaje najnowszy rok).
- Sito jakości (W41-H07): artefakty typu „X razy więcej” przy medianie bliskiej zera i jednoroczne wyskoki odpadają.

## C5. Dobór (deterministyczny, `select.ts`)
1. Miary prawie identyczne (|r| ≥ 0,95) – zostaje jedna (najpierw wskaźnik główny).
2. Sortowanie: punkty, id wskaźnika, typ (bez losowości).
3. Najwyżej 8 mocnych: 1 na wskaźnik · 1 na temat GUS · bez dwóch skorelowanych |r| ≥ 0,8 · ≤ 2 na kategorię · ≤ 3 na typ.
4. Uczciwość: gdy wszystkie wyróżniki z kierunkiem idą w jedną stronę, najsłabszy ustępuje najmocniejszemu z drugiej strony.
5. Wypełnienie do 4 (miękcy kandydaci, karta P, karty T).

## C6. Plik `public/data/highlights/<WW>.json` (`codec.ts`)
`{ v, woj, generatedAt, ind, dist, u }` – wskaźniki użyte w pliku, rozkłady do paska „Na tle kraju”, wyróżniki jednostek. 15–44 KB gzip.
**Wyjątek od PRODUKT §7:** profil i stan B startu pobierają jeden taki plik, gdy panel zbliża się do ekranu.

## C7. Zdania (`sentences.ts`, `cards.ts`)
Pełne zdanie z liczbą, punktem odniesienia i rokiem, ≤ 180 znaków; „więcej/mniej”, nigdy „lepsza/gorsza”; słownik tonu (B5). Od W41-H06 zdania mówią wprost o miejscu („– 3. miejsce wśród 2479 gmin”) zamiast „Wyższą wartość ma 67 z 2455”. J: „Jedyna gmina w Polsce, która ma jednocześnie jedną z 5% najwyższych wartości: … i …”.
Karta: etykieta typu, tytuł = krótka nazwa wskaźnika, duża liczba, zdanie, źródło „GUS BDL, {rok} · {jednostka}”.

## C9. Panel i strony miejsc
- **Panel** (profil i start): „Co wyróżnia {nazwa}”, karta główna na pełną szerokość; na telefonie 4 + „Pokaż wszystkie (n)”. Mini-wykres: dwa słupki z podpisem (M, Z, S) albo skala „najmniej – najwięcej” z kropką (K/R/T). „Pokaż na mapie” ustawia wskaźnik i rok przez `useMainView`.
- **Strona miejsca:** wstęp, tytuł (≤ 65 znaków) i opis z wyróżników; dla miast, powiatów i województw najpierw liczba mieszkańców i województwo (D19 w `SEO.md`); sekcja „Co wyróżnia {nazwa}” z tymi samymi wykresami (W41-S12), linki do rankingów, sąsiadów i podobnych miejsc. Strażnicy audytu: `SEO.md` §9.4.
- **Ranking:** sekcja „Co ciekawego w tym rankingu” (W42-S13, `ranking-insights.ts`).

Skala karty K/R/T/J (`scale.ts`, 24.12.2026): pasek wypełniony do miejsca w stawce z nagłówkiem „Wyżej niż 94% gmin w Polsce”, kreska typowej gminy (mediana) w połowie, na końcach miejsca z najniższą i najwyższą wartością (przy remisie liczba miejsc). W pliku: `ends` oraz dwa udziały na końcu wpisu. Karta „Odkrycie dnia” ma na osi liniowej typową gminę (`m` w `facts-start.json`).

## C10. Nazwy wskaźników
- Jedno źródło: `config/indicator-names.json`. Kolejność w `src/core/catalog/clear-name.ts`: gotowa nazwa (`ids`) → szablon tematu (`topics`, działa też dla nowych wskaźników) → nazwa z automatu po poprawkach (`replace`).
- Nazwa ma być zrozumiała bez znajomości tabel GUS: bez kodów (PKOB, PKD, sekcja X), urwanych początków i wyliczanek, do 90 znaków (`nameProblem`).
- Nowy wskaźnik bez zrozumiałej nazwy zostaje w wyszukiwarce i menu, ale nie trafia do „Zestawień” na starcie ani do kart miejsc.
- Robot biblioteki prowadzi zgłoszenie „Wskaźniki GUS bez zrozumiałej nazwy”: aktualizuje listę i zamyka je, gdy jest pusta. Ręcznie: `node scripts/data/library-names.mjs <available.json> [--all]`.

## C11. Decyzje (przyjęte 02.12.2026)
1. Cała biblioteka GUS po sicie + 20 głównych; ten sam mechanizm wszędzie.
2. Wagi w `config/highlights.json`; miesięczna rutyna SEO proponuje najwyżej 3 zmiany, decyduje właściciel.
3. Profil i stan B startu pobierają jeden plik `highlights/<WW>.json` (wyjątek od PRODUKT §7).
4. Panel nad listą wskaźników w profilu.
5. Tytuły stron miejsc z najmocniejszego faktu (z D19: miasta i powiaty najpierw liczba mieszkańców).
6. Gminy do Google partiami: najpierw > 10 tys. mieszkańców z ≥ 6 wyróżnikami (D10 w `SEO.md`).

## Do zrobienia w tym dokumencie
- Progi J (`COMBO` w `combos.ts`) i H10 (`QUALITY` w `quality.ts`) są w kodzie – przeniesienie do `config/highlights.json`, gdy właściciel zechce je stroić.
- Raport `docs/raporty/H02-przeglad-wyroznikow.md` jest sprzed H06–H10 – odświeżyć: `node scripts/data/build-highlights.mjs --report docs/raporty/H02-przeglad-wyroznikow.md`.
