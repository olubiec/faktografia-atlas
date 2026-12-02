# X – wpisy na najbliższe dni

Formaty i zasady: `PLATFORMY.md` §4. Każda liczba poniżej jest sprawdzona w `public/data` (GUS, Bank Danych Lokalnych, **dane za 2025**, chyba że napisano inaczej). Przed publikacją nie zmieniaj liczb. Jeśli przerabiasz zdanie, liczba zostaje ta sama.

## Co wrzucamy na X (decyzja 1.12)
Nie same rankingi. Rankingi zbierają zapisy, ale rozmowę na X robią krótkie zdania z jedną zaskakującą liczbą, które ktoś chce zacytować albo skomentować. Na tydzień (ok. 21 wpisów):

| Typ | Ile w tyg. | Jak wygląda | Przykład |
|---|---|---|---|
| **Skrajność** – najwyższa albo najniższa wartość w Polsce | 5–6 | jedno zdanie: miejsce + liczba + odniesienie | „W Dubiczach Cerkiewnych 36 proc. mieszkańców ma 65 lat albo więcej. W Kleszczewie pod Poznaniem – niecałe 10.” |
| **Było–jest** – jedno miejsce kiedyś i dziś | 3 | dwa krótkie zdania z dwoma latami | „Gmina Dobra pod Szczecinem w 2002 roku miała 9 522 mieszkańców. Dziś ma 31 574.” |
| **Polska w skali** – ile gmin, jak zmienił się cały kraj | 2 | liczba gmin, a nie suma | „W 2010 roku w ponad co trzeciej gminie więcej ludzi umierało, niż się rodziło. W 2025 roku – w 93 na 100.” |
| **Ranking z grafiką** | 2–3 | lista 1–5 w tekście + grafika z generatora | `x-01` … `x-05` |
| **Porównanie dwóch miejsc** | 2 | „A: liczba. B: liczba.” | „Bezrobocie w Poznaniu: 1,4 proc. W Łodzi: 5,5.” |
| **Pytanie, zgadywanka, ankieta** | 3–4 | odpowiedź nazwą miejsca; wynik zawsze **tego samego dnia** w odpowiedzi pod wpisem (ankieta ustawiona na 2–4 h) | „Zgadnij, który powiat ma najwięcej noclegów turystów. Podpowiedź: nie Tatry.” |
| **Rolka, wątek, premiera GUS** | 2–3 | najlepsza rolka tygodnia, piątkowy wątek, liczba z premiery w dniu publikacji | `PLATFORMY.md` §4 |

Wszystkie typy kończą się co drugi raz pytaniem do czytelnika („A u Ciebie?”), a każda odpowiedź z nazwą gminy trafia do kolejki „Sprawdzam” (`SPOLECZNOSC.md` §2a). Tematy wpisów i rolek się zazębiają: wpis na X dzień przed rolką sprawdza, czy teza budzi reakcje (`SERIE.md`).

**Odpowiedź tego samego dnia (decyzja 1.12):** zgadywanka i ankieta zawsze dostają odpowiedź z liczbą i źródłem w odpowiedzi pod wpisem **tego samego dnia** (ankieta na 2–4 h). Nie piszemy „odpowiem jutro”. W dniu rolki-quizu (piątek) cytujemy własny wpis z rolką i dodajemy ankietę A / B – odpowiedź w wątku pod ankietą tego samego wieczoru.

**Rytm na 2 tygodnie:** 3 wpisy dziennie (8:00, 12:30, 21:00), plus czwarty, gdy dzieje się coś na bieżąco (premiera GUS, temat dnia). W każdym tygodniu sprawdzamy wszystkie formaty: jedno zdanie, zdanie + grafika, ranking, pytanie, ankieta, rolka. Wyniki notujesz w `wyniki.csv` (platforma `x`, format w kolumnie `uwagi`), a po tygodniu zostają formaty, które zbierają odpowiedzi i udostępnienia.

**Grafiki:** pliki JSON w `social/grafiki/`. Generator robi z nich PNG w kilka sekund (`node src/grafika.js ../faktografia-atlas/social/grafiki/<plik>.json` w repo `faktografia-rolki`). Ranking liczy się sam z danych.

**Pierwsza odpowiedź pod wpisem** (wklejasz od razu po publikacji): źródło i jedno zdanie, które coś dodaje – definicję, zastrzeżenie albo porównanie. Bez linku.
```
Dane: GUS, Bank Danych Lokalnych, 2025. {jedno zdanie kontekstu, np. „Typowa gmina” to mediana z 2479 gmin.}
```

## Link do strony i ton konta (decyzja 2.12)
- **Prowadzimy konto o danych, a nie reklamę strony.** Wyniki robi jakość: wpis, który ktoś chce zacytować, i odpowiedź, która coś wyjaśnia. Wejścia na stronę mają przychodzić przy okazji.
- **Adres `faktografia.eu` najwyżej raz w tygodniu** na X (ostatni wpis sobotniego wątku) i wtedy, gdy ktoś sam pyta, gdzie sprawdzić dane. Nie w pierwszych odpowiedziach, nie w przypiętych komentarzach i nie w opisach rolek (adres jest w bio).
- **Bez przynęt:** żadnego „odpowiedź w filmie”, „nie uwierzysz”, „zobacz do końca”. Wpis podaje liczbę od razu, a ciekawość budzi sama liczba.
- **Polszczyzna jak w gazecie, nie jak w tabeli:** „na kilometrze kwadratowym mieszkają 4 osoby”, a nie „na km² przypada 4 osoby”; zdanie nie zaczyna się od cyfry („Czternaście z nich…”); miasto na prawach powiatu nazywamy miastem, nie „powiatem Łódź”.

## Odpowiadanie innym kontom (od 2.12)
Na X więcej osób zobaczy dobrą odpowiedź pod cudzym wpisem niż nasz własny wpis. Cel: być kontem, które pod dyskusją o Polsce dorzuca rzetelną liczbę – spokojnie, ze źródłem, bez linku.

**Kiedy odpowiadamy (3 rodzaje):**
| Rodzaj | Kiedy | Wzór |
|---|---|---|
| **Kontekst** | ktoś podaje liczbę albo opinię, a my mamy liczbę, która ją uzupełnia | „Dla porównania: {miejsce} – {liczba}, średnio w Polsce {liczba}. GUS, BDL, {rok}.” |
| **Wyjaśnienie** | liczba jest prawdziwa, ale łatwo ją źle odczytać (definicja, poziom, rejestracje) | „To się zgadza, ale GUS liczy tu {co}. Dlatego {miejsce} wychodzi {wyżej/niżej}.” |
| **Sprostowanie** | ktoś podaje liczbę, która nie zgadza się z danymi GUS | „Według GUS (BDL, {rok}) {miejsce} ma {liczba}, nie {liczba z wpisu}. Możliwe, że chodzi o {inny rok / inny poziom / inną definicję}.” |

**Zasady:**
- Liczba tylko z `public/data` (szybko: `node src/gmina.js "<gmina>"` w repo generatora). Nie masz liczby w 2 minuty – nie odpowiadasz.
- Zawsze rok i źródło w tej samej odpowiedzi. Bez linku, chyba że ktoś o niego prosi.
- Przy sprostowaniu: rzeczowo, bez „nieprawda”, „fake”, „bzdura”. Zakładamy pomyłkę, nie złą wolę – często to inny rok albo inna definicja. Jedna odpowiedź; jeśli ktoś się kłóci, nie ciągniemy wątku.
- Nie oceniamy polityków, partii ani rządów, nawet gdy dane pasują do czyjejś tezy. Podajemy liczbę, ocenę zostawiamy innym.
- Nie wyśmiewamy miejsc i ich mieszkańców. Nie wchodzimy w „które miasto lepsze”.
- Przyczyn nie podajemy jako faktu: „najpewniej”, „jedno z wyjaśnień”. Dane pokazują, co jest, a nie dlaczego.
- Nie cytujemy cudzego wpisu, żeby się z nim spierać. Cytat tylko wtedy, gdy dodajemy coś ciekawego, a nie poprawiamy autora.
- Gdy my się pomylimy – sprostowanie od razu i podziękowanie (`SPOLECZNOSC.md` §3).

**Gdzie szukać (15 minut rano i 15 wieczorem, 3–5 odpowiedzi dziennie):**
- Wyszukiwarka X, zakładka „Najnowsze”: `GUS`, `dane GUS`, `bezrobocie`, `demografia`, `starzenie`, `mieszkania oddane`, `średnia pensja`, `wyludnianie`, `gęstość zaludnienia`, a także nazwy miejsc z naszych wpisów z tego tygodnia.
- Konta, które regularnie piszą o danych i mapach Polski, dziennikarze ekonomiczni i lokalne media. Zapisz je na liście X „Dane i Polska” – wtedy wystarczy ją przejrzeć.
- Premiery GUS (`public/data/calendar.json`): w dniu publikacji pod wpisami o nowych danych dorzucamy liczbę dla gmin albo powiatów, której nikt inny nie ma.
- Komentarze pod naszymi wpisami – tam odpowiadamy zawsze (`SPOLECZNOSC.md` §1).

**Przykłady (liczby sprawdzone w `public/data`, 2025):**
- Ktoś pisze, że „w Warszawie zarabia się najwięcej”: „Wśród powiatów najwyższa przeciętna płaca jest w lubińskim – 14 874 zł brutto, potem Jastrzębie-Zdrój – 12 939 zł, Warszawa – 11 678 zł. GUS liczy firmy zatrudniające ponad 9 osób.”
- Ktoś dziwi się, że w powiecie jest więcej aut niż ludzi: „W powiecie warszawskim zachodnim jest 1020 aut na tysiąc mieszkańców. W statystyce są też samochody firm i leasingu zarejestrowane w powiecie, więc to nie znaczy, że każdy ma dwa.”
- Ktoś podaje, że „bezrobocie w Polsce prawie nie istnieje”: „Zależy gdzie: powiat poznański – 1,2 proc., szydłowiecki – 22,1 proc. (GUS, BDL, stopa bezrobocia rejestrowanego).”

Każdą odpowiedź, która zebrała reakcje, notujesz w `wyniki.csv` (platforma `x`, `uwagi`: „odpowiedź: kontekst / wyjaśnienie / sprostowanie”).

## Tydzień 1 (wt 1.12 – pn 7.12)
Wpisy idą za rolkami z `SERIE.md` (tydzień 1): wpis z liczbą rolki wychodzi rano w dniu rolki albo dzień wcześniej, żeby sprawdzić, czy teza budzi reakcje. Wpisy 1–3 (wtorek) zostają bez zmian. Poprawione 1.12: wcześniejsza wersja tygodnia 1 powstała przed planem rolek; wpisy, które z niej wypadły, są w „Banku” na dole pliku.

| # | Dzień, godz. | Typ | Wpis | Uwagi / źródło liczby |
|---|---|---|---|---|
| 1 | wt 8:00 | skrajność | W gminie Lutowiska w Bieszczadach na kilometr kwadratowy przypadają 4 osoby. Średnia dla Polski to 119. | `density` 1801052 = 4,0; średnia z danych gmin 118,9 (rolka 01) |
| 2 | wt 12:30 | ranking + grafika `x-01` | Najgęściej zaludnione gminy w Polsce: 1. Ząbki – 4158 osób na km², 2. Piastów – 3918, 3. Legionowo – 3831, 4. Warszawa – 3609, 5. Pruszków – 3436. Warszawa dopiero czwarta. | `density`, 2479 gmin |
| 3 | wt 21:00 | pytanie | Którą gminę mam sprawdzić? Odpowiem liczbami z GUS. | każda odpowiedź = kandydat (`SPOLECZNOSC.md` §2a) |
| 4 | śr 8:00 | było–jest | Bełchatów w 2003 roku: 5 proc. mieszkańców w wieku 65+. Dziś: 24 proc. | `share-65plus` 1001011: 5,4 → 24,3; wzrost 4,5 raza – najszybszy wśród gmin powyżej 5 tys. mieszkańców (liczony jako iloraz; w punktach procentowych o włos wyżej jest Ustka). Dzień rolki 02. Przeniesiony z tygodnia 2 (dawny nr 22) |
| 5 | śr 12:30 | ranking + grafika `x-02` | Gmina Kleszczów wydaje z budżetu 34 963 zł na mieszkańca. Typowa gmina w Polsce: 8868 zł. | `spending-per-capita`, mediana 2479 gmin = 8868; elektrownia Bełchatów tylko jako „najpewniej” w odpowiedzi |
| 6 | śr 21:00 | ankieta | Gdzie jest najniższe bezrobocie w Polsce? · powiat poznański · Warszawa · Katowice · Kraków | ankieta na 2 h; wynik w odpowiedzi pod ankietą o 23:00 tego samego dnia: powiat poznański 1,2%, Warszawa 1,5%, Katowice 1,5% (`unemployment-rate`, powiaty) |
| 7 | czw 8:00 | skrajność | W powiecie poznańskim bezrobocie wynosi 1,2 proc. W powiecie szydłowieckim 22,1 proc. | `unemployment-rate` |
| 8 | czw 12:30 | skrajność | Gmina Wieliczka oddała w 2025 roku 13 nowych mieszkań na tysiąc mieszkańców. Najwięcej w Małopolsce. Kraków – niecałe 10. | `dwellings-per-1000` 1219053 = 13,4 (1. z 183 gmin w woj.), Kraków 1261011 = 9,8. Dzień rolki 03 (zapas) |
| 9 | czw 21:00 | pytanie | Którą gminę mam sprawdzić? Odpowiem liczbami z GUS. | odpowiedzi → kolejka „Sprawdzam” |
| 10 | pt 8:00 | porównanie | Przeciętna płaca w Krakowie: 11 404 zł brutto. We Wrocławiu: 10 148 zł. | `avg-wage` 1261 i 0264 (miasta na prawach powiatu). Dzień quizu o mieszkaniach w Krakowie i Wrocławiu (rolka 04) – wpis nie zdradza odpowiedzi quizu |
| 11 | pt 12:30 | rolka | rolka tygodnia z `napisy.srt` (najlepsza do tej pory według utrzymania) | `PLATFORMY.md` §1 |
| 11a | pt 20:00 | ankieta-cytat | cytat wpisu z rolką 04 + ankieta: „Gdzie więcej nowych mieszkań na 1000 mieszkańców? · Kraków · Wrocław” (2 h) | o 22:00 odpowiedź w wątku pod ankietą: Wrocław 11,4, Kraków 9,8; najwięcej wśród powiatów Rzeszów 15,6 (`dwellings-per-1000`) |
| 12 | pt 21:00 | wątek | 5 liczb z tego tygodnia: wpisy 1, 2, 4, 8, 10 jako kolejne posty wątku | ostatni post wątku: „Którą gminę sprawdzić w przyszłym tygodniu?” |
| 13 | sob 10:00 | zgadywanka | Zgadnij, która gmina ma największą część powierzchni pod lasem. Podpowiedź: to nie Białowieża. | odpowiedź o 14:00: **Cisna** w Bieszczadach, 88,4%; Białowieża 87,9%. Dopisek: „Na drugim końcu: 17 gmin z lesistością 0 proc., 14 z nich to miasta.” (`forest-cover`). Dzień rolki 05 |
| 14 | sob 18:00 | zgadywanka | Zgadnij: w której gminie jest najwięcej firm na mieszkańca? Podpowiedź: nad morzem. | odpowiedź tego samego dnia o 21:30 w odpowiedzi pod wpisem: **Rewal**, 4591 podmiotów REGON na 10 tys. mieszkańców, czyli prawie jeden na dwie osoby (Warszawa 3209). Karpacz (9518) pomijamy – skok w rejestrze w 2013 r. Rolka 06 w niedzielę |
| 15 | nd 10:00 | skrajność | W Suchej Beskidzkiej z biblioteki publicznej korzysta co drugi mieszkaniec. | `library-readers-per-1000` 1215021 = 507 (2. w Polsce po Krynicy Morskiej – 560) |
| 16 | nd 19:00 | zdanie + grafika (okładka rolki 07) | Najwyższe średnie wynagrodzenie w Polsce nie jest w Warszawie, tylko w powiecie lubińskim: 14 874 zł brutto. W Warszawie 11 678 zł. | `avg-wage`, powiaty; Warszawa dopiero 3. (2. Jastrzębie-Zdrój 12 939); w odpowiedzi: GUS liczy płace w firmach powyżej 9 osób; miedź (KGHM) tylko jako „najpewniej”. Test tezy przed rolką 07 |
| 17 | pn 8:00 | skrajność | Na tysiąc mieszkańców powiatu warszawskiego zachodniego przypada 1020 zarejestrowanych samochodów osobowych. Więcej aut niż ludzi. | `cars-per-1000` 1432; w odpowiedzi: najpewniej rejestracje firm i leasingu (`ZASADY.md` §2) |
| 18 | pn 12:30 | pytanie | Gdzie według Ciebie mieszka najwięcej osób w wieku 65+? Odpowiem dziś wieczorem liczbami z GUS. | o 21:00 odpowiedź pod wpisem: Dubicze Cerkiewne 36,2% (gminy); wśród powiatów Sopot 30,4% (`share-65plus`) |

## Tydzień 2 (wt 8.12 – pn 14.12)
| # | Dzień, godz. | Typ | Wpis | Uwagi / źródło liczby |
|---|---|---|---|---|
| 19 | wt 8:00 | skrajność | W Dubiczach Cerkiewnych 36 proc. mieszkańców ma 65 lat albo więcej. W Kleszczewie pod Poznaniem – niecałe 10. | `share-65plus` 2005052 = 36,2; 3021062 = 9,7 (dzień rolki o seniorach) |
| 20 | wt 12:30 | ranking + grafika `x-04` | Najstarsze gminy w Polsce: 1. Dubicze Cerkiewne – 36,2 proc. mieszkańców ma 65+, 2. Orla – 35,0, 3. Czyże – 34,1, 4. Kleszczele – 34,0, 5. Ciechocinek – 32,1. Cztery z pięciu leżą na Podlasiu. | `share-65plus`, 2479 gmin |
| 21 | wt 21:00 | Polska w skali | W 2003 roku tylko w 83 gminach co piąty mieszkaniec miał 65 lat albo więcej. W 2025 roku – w 1319. | `share-65plus` ≥ 20: 2003 = 83 z 2334 gmin, 2025 = 1319 z 2479 |
| 22 | śr 8:00 | było–jest | Bytom w 2002 roku miał 192 597 mieszkańców. Dziś ma 144 598. | `population` 2462011; −24,9%, największy spadek wśród miast, które w 2002 r. miały ponad 100 tys. mieszkańców (rolka 09 – teraz w zapasie; 9.12 idzie rolka 22). W odpowiedzi, gdy ktoś zapyta: część spadku to korekta po spisie 2021. Bez wyśmiewania. Zmienione 1.12: Bełchatów przeszedł do tygodnia 1 (wpis 4) |
| 23 | śr 12:30 | skrajność | W powiecie warszawskim zachodnim na tysiąc mieszkańców przypada 1020 samochodów osobowych. W typowym powiecie – około 650. | `cars-per-1000` 1432 = 1020,5, mediana 380 powiatów 653,7; w odpowiedzi: najpewniej rejestracje firm i leasingu. Dzień rolki 22 (zmienione 1.12: wcześniej porównanie Gdańsk–Gdynia) |
| 24 | sob 8:00 (przeniesione ze śr 21:00) | zgadywanka | Zgadnij, który powiat ma najwięcej noclegów turystów na mieszkańca. Podpowiedź: nie Tatry. | odpowiedź tego samego dnia o 12:30 z grafiką `x-05`: kołobrzeski 81 630 na 1000 mieszkańców, tatrzański 63 739 (dzień rolki 12) |
| 25 | czw 8:00 | Polska w skali | W 2010 roku w ponad co trzeciej gminie więcej ludzi umierało, niż się rodziło. W 2025 roku – w 93 na 100. | `natural-increase` < 0: 2010 = 905 z 2355 (38%), 2025 = 2307 z 2479 (93%) |
| 26 | czw 12:30 | było–jest | Gmina Dobra pod Szczecinem w 2002 roku miała 9 522 mieszkańców. Dziś ma 31 574. | `population` 3211012; najszybszy wzrost wśród gmin powyżej 5 tys. mieszkańców z danymi od 2002 (Dopiewo tuż za nią; 147 gmin zmieniło od tego czasu kod TERYT i nie ma szeregu) |
| 27 | czw 21:00 | pytanie | Która gmina w Twojej okolicy najbardziej zmieniła się przez ostatnie 20 lat? | odpowiedzi → kolejka „Sprawdzam” |
| 28 | pt 8:00 | skrajność | W 191 gminach w Polsce z kanalizacji korzysta mniej niż co dziesiąty mieszkaniec. | `sewerage-share` < 10: 191 z 2479; w odpowiedzi: na wsi często szamba i przydomowe oczyszczalnie |
| 29 | pt 12:30 | rolka | rolka tygodnia z `napisy.srt` | `PLATFORMY.md` §1 |
| 30 | pt 21:00 | wątek | 5 liczb tygodnia: wpisy 19, 21, 22, 25, 26 | ostatni wpis wątku: „Którą gminę sprawdzić w przyszłym tygodniu?” |
| 31 | pt 20:00 | ankieta-cytat | cytat wpisu z rolką 11 + ankieta: „Gdzie większa część mieszkańców ma 65+? · Gdańsk · Gdynia” (2 h) | o 22:00 odpowiedź w wątku: Gdynia 24,2%, Gdańsk 20,9%; w 2003 r. po 14% (`share-65plus` 2262, 2261) |
| 32 | sob 18:00 | pytanie | Jaki mit o Polsce sprawdzić w danych GUS? | odpowiedzi → rama „Mit” (`SERIE.md`) |
| 33 | nd 10:00 | było–jest | W gminie Lesznowola w 2002 roku oddano 3 nowe mieszkania na tysiąc mieszkańców. W 2025 roku – 36. | `dwellings-per-1000` 1418032: 3,3 → 36,1 |
| 34 | pn 8:00 | skrajność | W mieście Wysokie Mazowieckie do przedszkoli chodzi 173 dzieci na każde 100 mieszkających. W gminie wiejskiej o tej samej nazwie – 20. | `preschool-3-6` 2013011 = 173,3, 2013102 = 20,1 (najmniej w Polsce); w odpowiedzi: dzieci liczone tam, gdzie jest przedszkole. Dzień rolki 23 (zmienione 1.12: wcześniej bezrobocie Poznań–Łódź) |
| 35 | pn 12:30 | skrajność | W gminie Kleszczów dochody budżetu to 35 169 zł na mieszkańca. W typowej gminie – 8 962 zł. | `income-per-capita` 1001042; mediana 2479 gmin |

## Tydzień 3 (wt 15.12 – pn 21.12)
Za rolkami 15–21 z `SERIE.md`. Wpisy o Lesznowoli (33), Kleszczowie (35) i Dobrej (26) są już w tygodniu 2 – tu inne liczby o tych samych miejscach.

| # | Dzień, godz. | Typ | Wpis | Uwagi / źródło liczby |
|---|---|---|---|---|
| 36 | wt 8:00 | skrajność | W Sopocie ponad 30 proc. mieszkańców ma 65 lat albo więcej. To najwięcej wśród 380 powiatów – przed hajnowskim na Podlasiu. | `share-65plus` 2264 = 30,4, 2005 = 29,0. Dzień rolki 24 (zmienione 1.12: wpis o Kleszczowie i Bełchatowie – do banku) |
| 37 | wt 12:30 | ranking + grafika `x-06` | Najwyższe dochody budżetu gminy na mieszkańca: 1. Kleszczów – 35 169 zł, 2. Krynica Morska – 25 667, 3. Rewal – 24 259, 4. Sulmierzyce – 22 982, 5. Lądek-Zdrój – 21 715. | `income-per-capita`, 2479 gmin; grafika `grafiki/x-06-dochody-gmin.json` (sprawdzona w generatorze 1.12) |
| 38 | wt 21:00 | pytanie | Która gmina w Twojej okolicy ma według Ciebie najwyższe dochody budżetu na mieszkańca? Sprawdzę. | odpowiedzi → kolejka „Sprawdzam” |
| 39 | śr 8:00 | Polska w skali | W 2002 roku tylko w 29 gminach oddano co najmniej 10 nowych mieszkań na tysiąc mieszkańców. W 2025 roku – w 133. | `dwellings-per-1000` ≥ 10: 2002 = 29 z 2332 gmin, 2025 = 133 z 2479 |
| 40 | śr 12:30 | porównanie | Lesznowola pod Warszawą: 36 nowych mieszkań na tysiąc mieszkańców. Warszawa: niecałe 11. | `dwellings-per-1000` 1418032 = 36,1; 1465011 = 10,6. Dzień rolki 16 |
| 41 | śr 21:00 | ankieta | Które miasto buduje najwięcej mieszkań na mieszkańca? · Rzeszów · Warszawa · Kraków · Wrocław | ankieta na 2 h; wynik o 23:00 tego samego dnia w odpowiedzi pod ankietą: Rzeszów 15,6, Wrocław 11,4, Warszawa 10,6, Kraków 9,8 na 1000 (`dwellings-per-1000`, powiaty 1863, 0264, 1465, 1261) |
| 42 | czw 8:00 | skrajność | Tylko w 9 z 380 powiatów w Polsce rodzi się więcej ludzi, niż umiera. Najwięcej – w kartuskim na Kaszubach. | `natural-increase` > 0: 9 z 380; kartuski 2,23 na 1000. Dzień „Sprawdzam” (zapas: Sierakowice, powiat kartuski) |
| 43 | czw 12:30 | skrajność | W gminie Sierakowice na Kaszubach urodzeń jest o prawie 7 na tysiąc mieszkańców więcej niż zgonów. Najwięcej na Pomorzu. | `natural-increase` 2205042 = 6,82 (1. w pomorskim, 3. w Polsce) |
| 44 | czw 21:00 | pytanie | Którą gminę mam sprawdzić? Odpowiem liczbami z GUS. | odpowiedzi → kolejka „Sprawdzam” |
| 45 | pt 8:00 | porównanie | Firmy na 10 tys. mieszkańców: Poznań – 2576. Łódź – 1703. | `regon-per-10k` 3064 i 1061. Dzień quizu o bibliotekach w Poznaniu i Łodzi (rolka 18) – wpis nie zdradza odpowiedzi quizu |
| 45a | pt 20:00 | ankieta-cytat | cytat wpisu z rolką 18 + ankieta: „Gdzie więcej czytelników bibliotek na 1000 mieszkańców? · Poznań · Łódź” (2 h) | o 22:00 odpowiedź w wątku: Łódź 210, Poznań 129; w 2002 r. Poznań 194, Łódź 183 (`library-readers-per-1000`) |
| 46 | pt 12:30 | rolka | rolka tygodnia z `napisy.srt` | `PLATFORMY.md` §1 |
| 47 | pt 21:00 | wątek | 5 liczb tygodnia: wpisy 36, 39, 40, 42, 45 | ostatni wpis wątku: „Co sprawdzić w styczniu?” |
| 48 | sob 10:00 | zgadywanka | Zgadnij, w której gminie na jednego mieszkańca przypada najwięcej metrów kwadratowych mieszkania. Podpowiedź: nad morzem. | odpowiedź o 14:00: **Dziwnów**, 97 m² na osobę (Mielno 96, typowa gmina 32). W odpowiedzi: najpewniej mieszkania wakacyjne (`dwelling-area-per-person`). Dzień rolki 19 |
| 49 | sob 18:00 | skrajność | Najmniej metrów mieszkania na osobę mają Gardeja, Stary Targ i Kozłowo: po 23 m². W Dziwnowie – 97. | `dwelling-area-per-person`: 23,1 (trzy gminy ex aequo), Dziwnów 97,1 |
| 50 | nd 10:00 | skrajność | W Podkowie Leśnej połowa mieszkańców ma 49 lat albo więcej. To najwyższa mediana wieku w Polsce. | `median-age` 1405021 = 49 (dane od 2023). Dzień „Sprawdzam” (zapas: Podkowa Leśna) |
| 51 | nd 19:00 | Polska w skali | Od 2015 roku liczba mieszkańców wzrosła tylko w 54 z 380 powiatów. Najbardziej w powiecie wrocławskim: o 45 proc. | `population` powiaty 2015 → 2025: 54 z 380; 0223 = +45,0% |
| 52 | pn 8:00 | było–jest | Gmina Dopiewo pod Poznaniem w 2002 roku miała 11 302 mieszkańców. Dziś ma 37 373. | `population` 3021052; ponad 3 razy więcej (rolka 21, po Dobrej – wpis 26) |
| 53 | pn 12:30 | pytanie | Jaki mit o Polsce mam sprawdzić w styczniu? | odpowiedzi → rama „Mit” i plan styczniowy (`MARKETING.md` §13) |

## Bank – wpisy gotowe, jeszcze bez terminu
| Typ | Wpis | Uwagi / źródło liczby |
|---|---|---|
| porównanie | Gmina Kleszczów: 35 169 zł dochodów budżetu na mieszkańca. Sąsiedni Bełchatów: 7 796 zł. | `income-per-capita` 1001042 i 1001011; elektrownia tylko jako „najpewniej” (dawny wpis 36) |
| porównanie | Gdańsk oddał w 2025 roku prawie 12 nowych mieszkań na tysiąc mieszkańców. Gdynia – niecałe 4. | `dwellings-per-1000` 2261011 = 11,8; 2262011 = 3,6 (dawny wpis 23) |
| porównanie | Na tysiąc mieszkańców Krakowa przypada 8 841 noclegów turystów w roku. We Wrocławiu – 4 066. | `tourist-nights-per-1000` 1261 i 0264 (dawny wpis 31) |
| ranking + grafika `x-03` | Najwyższe bezrobocie wśród powiatów: szydłowiecki 22,1 proc., brzozowski 20,5, leski 19,7, przysuski 18,3, włodawski 17,8. | `unemployment-rate`, 380 powiatów (dawny wpis 8 tygodnia 1) |
| było–jest | W Ciechocinku 32 proc. mieszkańców ma 65 lat albo więcej. W 2003 roku było to 17 proc. | `share-65plus` 0401021: 17,4 → 32,1 (dawny wpis 4) |
| skrajność | W powiecie kołobrzeskim na jednego mieszkańca przypadają 82 noclegi turystów w roku. | `tourist-nights-per-1000` 3208 = 81 630 na 1000; **nie przed 12.12** – to odpowiedź na zgadywankę 24 i rolkę 12 (dawny wpis 13) |
| skrajność | Bezrobocie w Poznaniu: 1,4 proc. W Łodzi: 5,5. | `unemployment-rate` 3064 i 1061 (dawny wpis 34; bez zestawiania miast jako „lepsze/gorsze”) |
| skrajność | Gmina Cisna w Bieszczadach w 88 proc. jest pokryta lasem. | `forest-cover` = 88,4 (dawny wpis 17; teraz w odpowiedzi na wpis 13) |

## Jak dopisywać kolejne wpisy
1. Szukasz anomalii: `node src/gmina.js "<gmina>"` (repo generatora) pokazuje, w czym gmina jest w czołówce albo na końcu Polski. Gotowe listy skrajności: `public/data/facts-lists.json`. Uwaga: listy mają filtry strony. Liczby do wpisu zawsze z `public/data/values`.
2. Jedno zdanie z miejscem i liczbą, polska składnia (`ROLKA.md` §2). Zaokrąglenie uczciwe (`ZASADY.md` §2).
3. Sprawdzasz zastrzeżenia: poziom (gminy/powiaty), rok, definicja, artefakt rejestracji.
4. Wpis do tabeli z kolumną „źródło liczby”. Ten plik jest bankiem, więc wpisów opublikowanych nie kasujemy, tylko dopisujemy datę w kolumnie „Dzień”.
