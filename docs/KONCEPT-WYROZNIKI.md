# Wyróżniki miejsca – jeden mechanizm ciekawostek (v2 · 02.12.2026)

Status: **decyzje właściciela przyjęte (§11)**; H01 i H02 wdrożone (logika `src/core/highlights`, robot `scripts/data/build-highlights.mjs`, pliki `public/data/highlights/<WW>.json`); H03 (profil), H05 (strona startowa) i H04 (strony miejsc) wdrożone 02.12.2026.
Zadania W36-H01…W38-H05 (zrobione, pliki w historii git). Rozwija `docs/KONCEPT-ODKRYCIA.md` (fakty F1–F9) i `docs/KONCEPT-ODKRYCIA-V2.md` (panel „na tle Polski”, ton, ludzka skala) – tamte zasady (zero AI, zero przyczyn, ton redakcyjny, słownik zakazanych słów, mocna i słabsza strona razem) obowiązują bez zmian.

Prośba właściciela (02.12.2026, dosłownie): „Ma przeglądać całą bibliotekę, jeśli to możliwe, 20 to bardzo mało, to samo to ze strony głównej. Strona miejsc ma być tym samym co mamy na stronie głównej, ten sam mechanizm, te same wskaźniki itp. Resztę decyzji podejmij sam, tytuł z najlepszych danych brzmi git.”

## 0. Werdykt (5 zdań)
1. Jest **jeden mechanizm ciekawostek** dla strony startowej (panel „{Nazwa} na tle Polski”), profilu na mapie i stron miejsc: ten sam zestaw źródeł, ta sama punktacja, te same zdania, jeden plik danych na województwo.
2. Mechanizm przegląda **20 wskaźników głównych + całą bibliotekę GUS** po tym samym sicie, którego strona używa wszędzie (`config/library-curation.json`) – dziś **556 wskaźników**, z czego porównywalnych (dość jednostek, dane nie starsze niż 4 lata): **112 dla gmin, 238 dla powiatów, 474 dla województw** (było: 20; liczby obejmują wskaźniki główne).
3. Algorytm skaluje się do setek wskaźników: **normalizacja per wskaźnik** (miejsce i percentyl zamiast surowych liczb), **usuwanie miar prawie identycznych** (|r| ≥ 0,95) i **jedna miara z grupy skorelowanych w jednym miejscu** (|r| ≥ 0,8), wagi kategorii, kary jak w v1.
4. Liczy to robot do `public/data/highlights/<WW>.json` (≤ 160 KB, ≤ 50 KB gzip); profil i strona startowa pobierają **jeden** taki plik, strona miejsca czyta go przy budowie.
5. Wynik na danych z repo: **100% gmin, powiatów i województw ma ≥ 6 mocnych wyróżników**; najczęstszy fakt główny jest na 5,0% gmin i 8,4% powiatów, więc tytuły stron są różne.

## 1. Co było i co jest
| Miejsce | Było (do 02.12) | Jest / będzie |
|---|---|---|
| Strona startowa, stan B (`src/view/start/PlaceFacts.tsx`) | anomalie z biblioteki (`facts/<WW>.json`, pole `an`, ~110 wskaźników gminnych), tylko gminy, osobny algorytm `src/core/facts/anomalies.ts` | H03: te same karty wyróżników z `highlights/<WW>.json` dla gmin, powiatów i województw |
| Profil na mapie (`ProfileOverview.tsx`) | stała lista 7 wskaźników | H03: panel „Co wyróżnia {miejsce}” nad listą |
| Strona miejsca (`src/core/seo/unit-page.ts`) | 3 zdania F1–F9 z 20 wskaźników, tytuł z jednego szablonu | H04: tytuł, opis, sekcja i dane strukturalne z wyróżników |

**Wspólne źródła (wdrożone):** `scripts/data/anomaly-sources.mjs` jest jednym loaderem biblioteki dla obu robotów. Robot faktów woła go jak dotąd (same gminy – pliki `facts/*` wychodzą bajt w bajt takie same, sprawdzone 02.12), robot wyróżników – dla trzech poziomów. Po H03 pole `an` w `facts/<WW>.json` przestaje być czytane przez stronę; jego usunięcie z robota faktów to osobne zadanie po H03 (bez usuwania funkcji przed przełączeniem).

## 2. Biblioteka – ile wskaźników (stan gałęzi `data/library`, 02.12.2026)
| Etap | Liczba | Gdzie |
|---|---|---|
| Zmienne pobrane przez robota biblioteki | 3 745 | `library/available.json` (gałąź `data/library`) |
| Po sicie strony (to samo w menu danych, wyszukiwarce, porównaniach) | 1 322 | `src/core/catalog/curation.ts` |
| Porównywalne między miejscami (odsetek, „na N”, średnie; liczby bezwzględne → na 1000 mieszkańców; bez sum w zł, podziałów na wiek i płeć) | 549 | `sourceKind()` w `src/core/facts/anomaly-sources.ts` |
| Razem z 20 głównymi, bez powtórzeń tej samej zmiennej BDL | 556 | `mergeSources()` |
| Porównywane po progach (gminy ≥ 1 500 jednostek z wartością, powiaty ≥ 250, województwa ≥ 14; rok ≥ najnowszy − 4) | gminy 112 · powiaty 238 · województwa 474 | `prepareAll()` |
| Trafiły do plików jako wyróżnik co najmniej jednego miejsca | 243 | raport robota |

Robot biblioteki już pobiera szeroki zestaw zmiennych gminnych i powiatowych – **rozszerzenie katalogu robota BDL nie było potrzebne**. Zdjęcie sita strony (opcja `popularOnly: false` loadera) daje 286 wskaźników gminnych, ale przegląd 50 miejsc pokazał warianty dla specjalistów („wielkość oczyszczalni w rlm”, „przyłącza”, „rynek wtórny 60,1–80 m²”) – zostaje sito, to samo co w całej stronie. Ograniczeniem dla gmin jest świeżość: wiele zmiennych gminnych kończy się na latach 2018–2020.

## 3. Wyróżnik – rekord, nie tekst
Wyróżnik = `{ typ, wskaźnik, poziom, rok, wartość, porównanie, punkty }` (`src/core/highlights/types.ts`). Tekst składa jeden moduł (`sentences.ts`, `cards.ts`). Miejsce dostaje 4–8 wyróżników od najmocniejszego; pierwszy to **fakt główny** (duża karta, tytuł i opis strony).

| Kod | Typ | Kandydat, gdy | Siła |
|---|---|---|---|
| K | Na tle kraju | miejsce od bliższego końca ≤ 25% jednostek poziomu (do wypełnienia ≤ 50%) | `−log10(miejsce / N)` → 1. z 2 479 = 3,39; 10% = 1 |
| R | Rzadkość | jak K, miejsce 2–10 z ≥ 50, jest okrągły próg (1, 2, 2,5, 5 × 10ⁿ), który ma ≤ 10 jednostek | jak K |
| M | Wobec typowego miejsca | wartość ≥ 2 razy albo ≤ ½ mediany kraju; tylko wskaźniki bez wartości ujemnych; bez ludności i gęstości | `min(5, log2 stosunku)` w górę, `min(2, …)` w dół |
| Z | Zmiana w 10 lat | zmiana w ogonie ≤ 10% rozkładu zmian poziomu; dla % i wskaźników ze znakiem – różnica, dla reszty – względna (podstawa ≥ 0,2 mediany) | `−log10(miejsce / N)` |
| S | Na tle sąsiadów | wartość poza zakresem wszystkich ≥ 4 sąsiadów (pierścień jak F3) | `0,5 × log2(sąsiedzi + 1)` |
| W | W województwie | miejsce 1–3 od góry albo dołu bez remisu, gdy w województwie ≥ 15 jednostek poziomu | `−log10(miejsce / Nw)` |
| T | Typowo | percentyl 45–55 (tylko wypełnienie) | 1 |
| P | Profil typowy | < 3 mocne wyróżniki i ≥ 3 wskaźniki typowe → jedna karta zbiorcza | 1 |

Remisy liczą się na niekorzyść (wartość dzielona z 300 gminami nie jest „1.”), a zdanie podaje, ile jednostek ma wartość ściśle wyższą. Typ H (rekord względny z v1) odpada – wymagał całych serii każdego wskaźnika, a przy setkach wskaźników nic nie dodawał ponad K i Z.

## 4. Punktacja (wdrożona, `config/highlights.json`)
```
punkty = siła(typ) × waga_typu × waga_kategorii(wskaźnik) × kary × korekta_powszechności
```
**Normalizacja per wskaźnik:** rozkład, mediana i rozkład zmian liczone raz na wskaźnik × poziom; porównujemy miejsce w rozkładzie, nie surową liczbę – dlatego „zwiedzający muzea na 1000 mieszkańców” i „dochody w zł” mają wspólną skalę.

**Waga typu:** K 1,0 · R 1,0 · Z 0,9 · M 0,8 · S 0,7 · W 0,6 · T 0,3 · P 0,3.

**Waga kategorii** (edytowalna; pierwsza pasująca kategoria wygrywa; wskaźniki główne mają własne wpisy z v1):
| Waga | Kategorie |
|---|---|
| 1,0 | Pieniądze · Praca · Mieszkania · Ludność |
| 0,95 | Dzieci i szkoła |
| 0,9 | Zdrowie i pomoc · Bezpieczeństwo |
| 0,85 | Kultura, sport i turystyka |
| 0,8 | Firmy · Środowisko |
| 0,75 | Transport |
| 0,6 | Woda, gaz, prąd · Rolnictwo · Inne |
Mnożniki `boost` po fragmencie nazwy: żłobki, przedszkola, urodzenia, zgony, wypadki, mieszkania oddane × 1,05; ceny i „fałszywe alarmy” × 0,7.

**Kary i bezpieczniki:** mała próba (gmina < 5 000 mieszkańców, wskaźnik „na N” / % / przeliczony) × 0,6 · skok rejestrowy (ostatni rok odbiega o > 50% od średniej 3 poprzednich) × 0,4 · jeden krok > 80% całej zmiany w oknie × 0,5 dla Z · zero przy > 5 000 mieszkańców we wskaźniku „na N” (gdy mediana > 0) = odrzucony · okno ze zmianą granic (`boundaries.ts`, skok powierzchni > 3%) = bez Z · rok starszy niż najnowszy − 1 × 0,7 · rok starszy niż najnowszy − 4 = wskaźnik nie jest porównywany.

**Powszechność:** ten sam fakt główny (wskaźnik + typ + kierunek) na > 10% jednostek poziomu → × 0,85, powtarzane najwyżej 5 razy.

## 5. Dobór (deterministyczny, `select.ts`)
1. Miary prawie identyczne (|r| ≥ 0,95 na percentylach, ten sam poziom) – zostaje jedna: wskaźnik główny, potem ta z większą liczbą jednostek (np. noclegi z biblioteki i „Noclegi udzielone turystom”).
2. Sortowanie: punkty, potem id wskaźnika, potem typ (bez losowości i zegara).
3. Mocni kandydaci (punkty ≥ 0,5, nie miękcy), najwyżej 8, z ograniczeniami: 1 na wskaźnik · 1 na temat GUS · **brak dwóch wskaźników skorelowanych |r| ≥ 0,8 w jednym miejscu** · ≤ 2 na kategorię · ≤ 1 na kategorię + typ · ≤ 3 na typ.
4. **Uczciwość:** gdy wybrane wyróżniki z kierunkiem (`config/roles.json`, potem słowa z `config/anomalies.json`) są wszystkie „w górę” albo wszystkie „w dół”, najsłabszy ustępuje najmocniejszemu z drugiej strony, jeśli ma ≥ 50% jego punktów.
5. Wypełnienie do 4: miękcy kandydaci (najpierw z ograniczeniami tematu i korelacji, potem bez nich), karta P, karty T.
6. Kolejność: wyróżniki bez T/P według punktów, potem T/P. Fakt główny = pierwszy.

Korelacja liczona leniwie (Spearman: Pearson na percentylach, pamięć podręczna par), robot dla 2 875 jednostek i 556 wskaźników działa ok. 4 s.

## 6. Plik `public/data/highlights/<WW>.json` (wdrożony, `codec.ts`)
```ts
type HighlightsShard = { v: 2; woj: string; generatedAt: string;          // generatedAt = najnowsze fetchedAt danych
  ind: [id, nazwa, jednostka, kategoria, kierunek 'u'|'d'|'', przeliczony 0|1][];  // tylko wskaźniki użyte w pliku
  dist: Partial<Record<'woj'|'pow'|'gmi', Record<indeks, [mediana, p1, p99, 20 przedziałów]>>>; // pasek „Na tle kraju”
  u: Record<teryt, [typ, indeks|-1, rok, wartość, punkty×100, …porównanie][]> };
```
Rozmiar: 48–143 KB surowo, 15–44 KB gzip (mazowieckie największe). Sąsiedzi do linków są już w `facts/<WW>.json` (`near`); kod strony nie importuje plików danych, tylko je pobiera.

**Wyjątek od PRODUKT §7 (decyzja §11.2):** profil i stan B strony startowej pobierają **jeden** plik `highlights/<WW>.json`, gdy panel zbliża się do ekranu (profil: obok `profiles/<WW>.json`). Opis trafia do PRODUKT.md w H03.

## 7. Zdania (wdrożone, `sentences.ts`, `cards.ts`)
Pełne zdanie z liczbą, punktem odniesienia i rokiem; „więcej/mniej, wyżej/niżej”, nigdy „lepsza/gorsza”; słownik tonu `tone-guard.ts` (test na wszystkich zdaniach pliku małopolskiego); ≤ 180 znaków. Odmiana w kodzie: „spośród 2 479 gmin / 380 powiatów / 16 województw”, „w typowej gminie / typowym powiecie / typowym województwie”, „w każdej z 7 sąsiednich gmin / w każdym z 5 sąsiednich powiatów”, „województwa małopolskiego”. Bardzo małe liczby z 2 cyframi znaczącymi („0,0073”), żeby nie było „0”.

| Typ | Szablon (id do audytu) |
|---|---|
| K | `K1` „{Temat}: {wartość} ({rok}) – najwięcej spośród {N} gmin w Polsce.” · `K0` „… Wyższej wartości nie ma żadna z {N} gmin w Polsce.” · `Kr` „… Wyższą wartość ma {k} z {N} gmin w Polsce.” · `Kp` „… Wyższą wartość ma {q}% gmin w Polsce.” |
| R | „{Temat}: {wartość} ({rok}). Co najmniej {próg} ma {k} z {N} powiatów w Polsce.” |
| M | „{Temat}: {wartość} ({rok}) – 4,8 raza więcej niż w typowej gminie (2,8).” |
| Z | „{Temat}: {od} w {rok0} → {do} w {rok} (+88% / −1,4 pkt proc.). Mniejszy wzrost ma {k} z {N} gmin.” (miejsce 1: „Największy spadek spośród {N} gmin w Polsce.”) |
| S | „{Temat}: {wartość} ({rok}) – więcej niż w każdej z {n} sąsiednich gmin (od {min} do {max}).” |
| W | „{Temat}: {wartość} ({rok}) – druga najwyższa wartość wśród {Nw} gmin województwa {małopolskiego}.” |
| T | „{Temat}: {wartość} ({rok}) – prawie tyle, co w typowej gminie w Polsce ({mediana}).” |
| P | „W {k} z {M} wskaźników ({rok}) {Nazwa} mieści się w środkowych 10% gmin w Polsce.” |

Karta (`highlightCards`): etykieta typu („Na tle kraju”, „Rzadkość”, „Wobec typowej gminy”, „Zmiana w 10 lat”, „Na tle sąsiadów”, „W województwie”, „Typowo”, „Profil typowy”), duża liczba, zdanie, źródło „GUS BDL, {rok} · {jednostka}”, kategoria.

## 8. Przykłady z `public/data/highlights` (dane 2025)
**Gmina miejsko-wiejska Wieliczka (1219053):**
1. Zwiedzający muzea i oddziały: 27 003 na 1000 mieszkańców (2025). Wyższą wartość ma 10 z 2479 gmin w Polsce.
2. Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców (2025) – 4,8 raza więcej niż w typowej gminie (2,8).
3. Ludność ogółem: 70 471 osób (2025). Wyższą wartość ma 47 z 2479 gmin w Polsce.
4. Dochody budżetu gminy na mieszkańca: 3849 zł w 2015 → 7251 zł w 2025 (+88%). Mniejszy wzrost ma 33 z 2329 gmin.
5. Udział powierzchni terenów zieleni w powierzchni ogółem: 1,88% (2023) – 10 razy więcej niż w typowej gminie (0,18).
6. Wychowanie przedszkolne – dzieci: 49,8 na 1000 mieszkańców (2025). Wyższą wartość ma 75 z 2479 gmin w Polsce.
7. Saldo migracji zagranicznych: 0 w 2015 → 1,1 na 1000 mieszkańców w 2025 (+1,1). Większy wzrost ma 49 z 2329 gmin.
8. Lesistość: 8,7% w 2015 → 7,3% w 2025 (−1,4 pkt proc.). Większy spadek ma 61 z 2329 gmin.

**Powiat tatrzański (1217):** turystyczne obiekty noclegowe 59 razy więcej niż w typowym powiecie · najmniejszy w kraju odsetek pracujących w przemyśle (sekcje B–E, 5,3%) · noclegi turystów: co najmniej 50 000 na 1000 mieszkańców ma 5 z 380 powiatów · największy w kraju spadek lesistości (48,3% → 43%) · druga najwyższa cena 1 m² mieszkania (40–60 m²).
**Małopolskie (12):** zwiedzający muzea 6,6 raza więcej niż w typowym województwie · najmniej zgonów z przyczyn zewnętrznych · największy wzrost przeciętnego wynagrodzenia od 2015 r. (+146%).
**Sobków (2602083, dawny przykład „miejsca bez skrajności”):** dziś 7 wyróżników z biblioteki (szkoły podstawowe, apteki, zużycie prądu, przedszkola na tle sąsiadów, sieć gazowa 72 razy mniej niż w typowej gminie) – karta P nie jest potrzebna.
Pełny przegląd 50 losowych miejsc: `docs/research/H02-przeglad-wyroznikow.md`.

## 9. Panel (H03) i strony miejsc (H04) – skrót
- **Panel** (profil i stan B strony startowej – ten sam komponent): nagłówek „Co wyróżnia {nazwa}”, karta główna na pełną szerokość, reszta w 2 kolumnach od 600 px, na telefonie 4 + „Pokaż wszystkie ({n})”; mini-kontekst według typu – od 13.12.2026 dwa proste wzory bez osi i legendy: dwa słupki z podpisem i liczbą w każdym wierszu (M: miejsce i typowe miejsce, Z: rok początkowy i ostatni, S: miejsce i najbliższy sąsiad; przy wartościach ujemnych same wiersze bez słupków) albo skala „najmniej – najwięcej” z kropką miejsca (K/R/T); W tekstem „2. z 182”; nad liczbą tytuł karty = krótka nazwa wskaźnika; „Pokaż na mapie” ustawia wskaźnik (także `b…` z biblioteki) i rok przez stan z `useMainView` (props). W profilu panel nad listą 7 wskaźników; bez zakreślenia `korekta` w panelu profilu.
- **Strona miejsca:** tytuł ≤ 65 znaków z najmocniejszego faktu („Wieliczka: zwiedzający muzea – 10 gmin w Polsce ma więcej” albo dla M „Wieliczka: 4,8 raza więcej nowych mieszkań niż w typowej gminie”), opis 120–160 znaków, sekcja „Co wyróżnia {nazwa}” w HTML bez JS, karty z nagłówkiem „{Temat} – {nazwa}”, linki do rankingów (gdy strona istnieje), sąsiadów i podobnych miejsc, `additionalProperty` w `Place`. Strażnicy audytu jak w `docs/SEO-AUTOMAT.md` §11.

## 10. Ryzyka
| Ryzyko | Zabezpieczenie |
|---|---|
| Fałszywa sensacja (skoki rejestrowe, zmiany granic, małe gminy, braki sprawozdań) | kary §4; przegląd 50 miejsc przez właściciela (raport H02); wagi i `boost` w configu |
| Nazwy GUS bywają techniczne („Odsetek pracujących w sekcjach B-E”) | waga kategorii, `boost` < 1 dla tematów technicznych; słownik krótkich nazw (`phrases`) dla tytułów – H04; dalsze wpisy po przeglądzie |
| Odbiór jako ocena | słownik tonu, mocna i słabsza strona razem, brak słów ocennych |
| „Masowa treść z szablonu” | prawdziwe liczby i porównania, różne fakty główne (kara powszechności), gminy do indeksu partiami (§11.5) |
| Waga pliku na telefonie | ≤ 50 KB gzip, pobierany dopiero przy panelu |

## 11. Decyzje (przyjęte 02.12.2026; właściciel: „resztę decyzji podejmij sam”)
1. **Zakres:** cała biblioteka GUS po sicie strony + 20 głównych; ten sam mechanizm i te same wskaźniki dla strony startowej, profilu i stron miejsc. **Przyjęte.**
2. **Wagi:** tabela typów, kategorii i `boost` jak w §4, w `config/highlights.json`, zmieniane bez kodu (miesięczna rutyna SEO proponuje najwyżej 3 zmiany, decyduje właściciel). **Przyjęte.**
3. **Drugi plik:** profil i stan B strony startowej pobierają jeden plik `highlights/<WW>.json` – wyjątek od PRODUKT §7 opisany w PRODUKT.md (H03). **Przyjęte.**
4. **Panel nad listą** 7 wskaźników w profilu (lista zostaje). **Przyjęte.**
5. **Tytuły stron miejsc z najmocniejszego faktu** (fallback: dotychczasowy szablon). **Przyjęte** („tytuł z najlepszych danych brzmi git”).
6. **Gminy w Google partiami:** po H04 i ≥ 4 tygodniach obserwacji najpierw gminy > 10 tys. mieszkańców (z ≥ 6 wyróżnikami), potem kolejne progi (D10 w `docs/SEO.md`, zadanie B4 w `docs/SEO-AUTOMAT.md`). **Przyjęte.**
7. **Zgody w promptach:** nowy `config/highlights.json`, krok w `.github/workflows/fetch-data.yml` (budowa i zapis `public/data/highlights/`), wstawienie panelu w `ProfileSheet.tsx` (H03). **Przyjęte.**

## 12. Plan v3 (13.12.2026, prośba właściciela: skrajności i unikalność dla każdego miejsca, proste wykresy, różne strony miejsc)
Diagnoza na danych z repo: fakt główny gminy jest statystycznie skrajny (mediana: pierwszy 1% kraju), ale (a) zdania ukrywają skrajność („Wyższą wartość ma 67 z 2455”), (b) najczęstsze fakty główne to artefakty – „X razy więcej” przy medianie bliskiej zera i jednoroczne wyskoki, (c) strona miejsca miesza dwa silniki (stare F1–F9 we wstępie, wyróżniki niżej), (d) gminy porównujemy na 112 z ok. 1 000 świeżych zmiennych gminnych, (e) dane na stronie są z 2.12 – nocny PR robota z danymi (#757) czeka na scalenie.
Zrobione 13.12: proste wykresy kart (§9). Zadania: W41-H06 (zdania „N. miejsce w Polsce”), W41-H07 (sito jakości), W41-S11 (wstęp strony miejsca z wyróżników), W41-S12 (te same wykresy na stronach miejsc), W42-H08 (typ J „jedyna w Polsce” z połączenia dwóch skrajności), W42-H09 (więcej biblioteki dla gmin), W42-S13 (ranking: „Co ciekawego w tym rankingu”).
