# X – wpisy na najbliższe dni

Formaty i zasady: `PLATFORMY.md` §4. Każda liczba poniżej jest sprawdzona w `public/data` (GUS, Bank Danych Lokalnych, **dane za 2025**, chyba że napisano inaczej). Przed publikacją nie zmieniaj liczb. Jeśli przerabiasz zdanie, liczba zostaje ta sama.

## Co wrzucamy na X (decyzja 1.12)
Nie same rankingi. Rankingi zbierają zapisy, ale rozmowę na X robią krótkie zdania z jedną liczbą, które ktoś chce zacytować albo z którymi chce się kłócić. Na tydzień (ok. 21 wpisów):

| Typ | Ile w tyg. | Jak wygląda | Przykład |
|---|---|---|---|
| **Skrajność** – rekord albo dno Polski | 5–6 | jedno zdanie: miejsce + liczba + odniesienie | „W Dubiczach Cerkiewnych 36 proc. mieszkańców ma 65 lat albo więcej. W Kleszczewie pod Poznaniem – niecałe 10.” |
| **Było–jest** – jedno miejsce kiedyś i dziś | 3 | dwa krótkie zdania z dwoma latami | „Gmina Dobra pod Szczecinem w 2002 roku miała 9 522 mieszkańców. Dziś ma 31 574.” |
| **Polska w skali** – ile gmin, jak zmienił się cały kraj | 2 | liczba gmin, a nie suma | „W 2010 roku w ponad co trzeciej gminie więcej ludzi umierało, niż się rodziło. W 2025 roku – w 93 na 100.” |
| **Ranking z grafiką** | 2–3 | lista 1–5 w tekście + grafika z generatora | `x-01` … `x-05` |
| **Porównanie dwóch miejsc** | 2 | „A: liczba. B: liczba.” | „Bezrobocie w Poznaniu: 1,4 proc. W Łodzi: 5,5.” |
| **Pytanie, zgadywanka, ankieta** | 3–4 | odpowiedź nazwą miejsca; wynik w odpowiedzi po kilku godzinach | „Zgadnij, który powiat ma najwięcej noclegów turystów. Podpowiedź: nie Tatry.” |
| **Rolka, wątek, premiera GUS** | 2–3 | najlepsza rolka tygodnia, piątkowy wątek, liczba z premiery w dniu publikacji | `PLATFORMY.md` §4 |

Wszystkie typy kończą się co drugi raz pytaniem do czytelnika („A u Ciebie?”), a każda odpowiedź z nazwą gminy trafia do kolejki „Sprawdzam” (`SPOLECZNOSC.md` §2a). Tematy wpisów i rolek się zazębiają: wpis na X dzień przed rolką sprawdza, czy teza budzi reakcje (`SERIE.md`).

**Rytm na 2 tygodnie:** 3 wpisy dziennie (8:00, 12:30, 21:00), plus czwarty, gdy dzieje się coś na bieżąco (premiera GUS, temat dnia). W każdym tygodniu sprawdzamy wszystkie formaty: jedno zdanie, zdanie + grafika, ranking, pytanie, ankieta, rolka. Wyniki notujesz w `wyniki.csv` (platforma `x`, format w kolumnie `uwagi`), a po tygodniu zostają formaty, które zbierają odpowiedzi i udostępnienia.

**Grafiki:** pliki JSON w `social/grafiki/`. Generator robi z nich PNG w kilka sekund (`node src/grafika.js ../faktografia-atlas/social/grafiki/<plik>.json` w repo `faktografia-rolki`). Ranking liczy się sam z danych.

**Pierwsza odpowiedź pod wpisem z liczbą, która może budzić spór** (wklejasz od razu po publikacji):
```
Źródło: GUS, Bank Danych Lokalnych, 2025. Każdą gminę sprawdzisz na faktografia.eu
```

## Tydzień 1 (wt 1.12 – pn 7.12)
| # | Dzień, godz. | Format | Wpis | Uwagi / źródło liczby |
|---|---|---|---|---|
| 1 | wt 8:00 | jedno zdanie | W gminie Lutowiska w Bieszczadach na kilometr kwadratowy przypadają 4 osoby. Średnia dla Polski to 119. | `density` 1801052 = 4,0; średnia z danych gmin 118,9 |
| 2 | wt 12:30 | ranking + grafika `x-01` | Najgęściej zaludnione gminy w Polsce: 1. Ząbki – 4158 osób na km², 2. Piastów – 3918, 3. Legionowo – 3831, 4. Warszawa – 3609, 5. Pruszków – 3436. Warszawa dopiero czwarta. | `density`, 2479 gmin |
| 3 | wt 21:00 | pytanie | Którą gminę mam sprawdzić jutro? Odpowiem liczbami z GUS. | każda odpowiedź = kandydat (`SPOLECZNOSC.md` §2a) |
| 4 | śr 8:00 | jedno zdanie | W Ciechocinku 32 proc. mieszkańców ma 65 lat albo więcej. W 2003 roku było to 17 proc. | `share-65plus` 0401021: 2003 = 17,4; 2025 = 32,1 |
| 5 | śr 12:30 | ranking + grafika `x-02` | Gmina Kleszczów wydaje z budżetu 34 963 zł na mieszkańca. Typowa gmina w Polsce: 8868 zł. | `spending-per-capita`, mediana 2479 gmin = 8868; elektrownia Bełchatów tylko jako „najpewniej” w odpowiedzi, gdy ktoś zapyta |
| 6 | śr 21:00 | ankieta | Gdzie jest najniższe bezrobocie w Polsce? · powiat poznański · Warszawa · Katowice · Kraków | wynik w odpowiedzi rano: powiat poznański 1,2%, Warszawa 1,5%, Katowice 1,5% (`unemployment-rate`, powiaty) |
| 7 | czw 8:00 | jedno zdanie | W powiecie poznańskim bezrobocie wynosi 1,2 proc. W powiecie szydłowieckim 22,1 proc. | `unemployment-rate` |
| 8 | czw 12:30 | ranking + grafika `x-03` | Najwyższe bezrobocie wśród powiatów: szydłowiecki 22,1 proc., brzozowski 20,5, leski 19,7, przysuski 18,3, włodawski 17,8. | `unemployment-rate`, 380 powiatów |
| 9 | czw 21:00 | zdanie + pytanie | W Lesznowoli pod Warszawą w 2025 roku oddano 36 nowych mieszkań na każdy tysiąc mieszkańców. To najwięcej w Polsce. A u Ciebie dużo się buduje? | `dwellings-per-1000` 1418032 = 36,1 |
| 10 | pt 8:00 | jedno zdanie | Na tysiąc mieszkańców powiatu warszawskiego zachodniego przypada 1020 zarejestrowanych samochodów osobowych. Więcej aut niż ludzi. | `cars-per-1000` 1432; w odpowiedzi: najpewniej rejestracje firm i leasingu (artefakt rejestracji, `ZASADY.md` §2) |
| 11 | pt 12:30 | rolka | rolka dnia (najlepsza z tygodnia) z `napisy.srt` | `PLATFORMY.md` §1 |
| 12 | pt 21:00 | wątek | 5 liczb z tego tygodnia: wpisy 1, 2, 4, 5, 10 jako kolejne posty wątku | ostatni post wątku: „Którą gminę sprawdzić w przyszłym tygodniu?” |
| 13 | sob 10:00 | jedno zdanie | W powiecie kołobrzeskim na jednego mieszkańca przypadają 82 noclegi turystów w roku. | `tourist-nights-per-1000` 3208 = 81 630 na 1000 |
| 14 | sob 18:00 | zgadywanka | Zgadnij: w której gminie jest najwięcej firm na mieszkańca? Podpowiedź: nad morzem. | odpowiedź po kilku godzinach: **Rewal**, 4591 podmiotów REGON na 10 tys. mieszkańców, czyli prawie jeden na dwie osoby (Warszawa 3209). Poprawione 1.12: wcześniej były tu Międzyzdroje (3250), które są dopiero na 9. miejscu. Karpacz (9518) pomijamy – skok w rejestrze w 2013 r. |
| 15 | nd 10:00 | jedno zdanie | W Suchej Beskidzkiej z biblioteki publicznej korzysta co drugi mieszkaniec. | `library-readers-per-1000` 1215021 = 507 |
| 16 | nd 19:00 | zdanie + grafika (okładka rolki) | Najwyższe średnie wynagrodzenie w Polsce nie jest w Warszawie, tylko w powiecie lubińskim: 14 874 zł brutto. W Warszawie 11 678 zł. | `avg-wage`, powiaty; w odpowiedzi: GUS liczy płace w firmach powyżej 9 osób; miedź (KGHM) tylko jako „najpewniej” |
| 17 | pn 8:00 | jedno zdanie | Gmina Cisna w Bieszczadach w 88 proc. jest pokryta lasem. | `forest-cover` = 88,4 – najwięcej wśród gmin |
| 18 | pn 12:30 | pytanie | Jakie miasto ma według Ciebie najstarszych mieszkańców? Jutro odpowiem liczbami. | odpowiedź: wpis 4 w nowej wersji + ranking `share-65plus` (grafika do zrobienia z JSON-a jak `x-01`) |

## Tydzień 2 (wt 8.12 – pn 14.12)
| # | Dzień, godz. | Typ | Wpis | Uwagi / źródło liczby |
|---|---|---|---|---|
| 19 | wt 8:00 | skrajność | W Dubiczach Cerkiewnych 36 proc. mieszkańców ma 65 lat albo więcej. W Kleszczewie pod Poznaniem – niecałe 10. | `share-65plus` 2005052 = 36,2; 3021062 = 9,7 (dzień rolki o seniorach) |
| 20 | wt 12:30 | ranking + grafika `x-04` | Najstarsze gminy w Polsce: 1. Dubicze Cerkiewne – 36,2 proc. mieszkańców ma 65+, 2. Orla – 35,0, 3. Czyże – 34,1, 4. Kleszczele – 34,0, 5. Ciechocinek – 32,1. Cztery z pięciu leżą na Podlasiu. | `share-65plus`, 2479 gmin |
| 21 | wt 21:00 | Polska w skali | W 2003 roku tylko w 83 gminach co piąty mieszkaniec miał 65 lat albo więcej. W 2025 roku – w 1319. | `share-65plus` ≥ 20: 2003 = 83 z 2334 gmin, 2025 = 1319 z 2479 |
| 22 | śr 8:00 | było–jest | Bełchatów w 2003 roku: 5 proc. mieszkańców w wieku 65+. Dziś: 24 proc. | `share-65plus` 1001011: 5,4 → 24,3; najszybszy wzrost wśród gmin powyżej 5 tys. mieszkańców |
| 23 | śr 12:30 | porównanie | Gdańsk oddał w 2025 roku prawie 12 nowych mieszkań na tysiąc mieszkańców. Gdynia – niecałe 4. | `dwellings-per-1000` 2261011 = 11,8; 2262011 = 3,6 |
| 24 | śr 21:00 | zgadywanka | Zgadnij, który powiat ma najwięcej noclegów turystów na mieszkańca. Podpowiedź: nie Tatry. | rano odpowiedź z grafiką `x-05`: kołobrzeski 81 630 na 1000 mieszkańców, tatrzański 63 739 |
| 25 | czw 8:00 | Polska w skali | W 2010 roku w ponad co trzeciej gminie więcej ludzi umierało, niż się rodziło. W 2025 roku – w 93 na 100. | `natural-increase` < 0: 2010 = 905 z 2355 (38%), 2025 = 2307 z 2479 (93%) |
| 26 | czw 12:30 | było–jest | Gmina Dobra pod Szczecinem w 2002 roku miała 9 522 mieszkańców. Dziś ma 31 574. | `population` 3211012; najszybszy wzrost wśród gmin powyżej 5 tys. mieszkańców z danymi od 2002 (Dopiewo tuż za nią; 147 gmin zmieniło od tego czasu kod TERYT i nie ma szeregu) |
| 27 | czw 21:00 | pytanie | Która gmina w Twojej okolicy najbardziej zmieniła się przez ostatnie 20 lat? | odpowiedzi → kolejka „Sprawdzam” |
| 28 | pt 8:00 | skrajność | W 191 gminach w Polsce z kanalizacji korzysta mniej niż co dziesiąty mieszkaniec. | `sewerage-share` < 10: 191 z 2479; w odpowiedzi: na wsi często szamba i przydomowe oczyszczalnie |
| 29 | pt 12:30 | rolka | rolka tygodnia z `napisy.srt` | `PLATFORMY.md` §1 |
| 30 | pt 21:00 | wątek | 5 liczb tygodnia: wpisy 19, 21, 22, 25, 26 | ostatni wpis wątku: „Którą gminę sprawdzić w przyszłym tygodniu?” |
| 31 | sob 10:00 | porównanie | Na tysiąc mieszkańców Krakowa przypada 8 841 noclegów turystów w roku. We Wrocławiu – 4 066. | `tourist-nights-per-1000` 1261 i 0264 (miasta na prawach powiatu) |
| 32 | sob 18:00 | pytanie | Jaki mit o Polsce sprawdzić w danych GUS? | odpowiedzi → rama „Mit” (`SERIE.md`) |
| 33 | nd 10:00 | było–jest | W gminie Lesznowola w 2002 roku oddano 3 nowe mieszkania na tysiąc mieszkańców. W 2025 roku – 36. | `dwellings-per-1000` 1418032: 3,3 → 36,1 |
| 34 | nd 19:00 | porównanie | Bezrobocie w Poznaniu: 1,4 proc. W Łodzi: 5,5. | `unemployment-rate` 3064 i 1061 |
| 35 | pn 8:00 | skrajność | W gminie Kleszczów dochody budżetu to 35 169 zł na mieszkańca. W typowej gminie – 8 962 zł. | `income-per-capita` 1001042; mediana 2479 gmin |

## Jak dopisywać kolejne wpisy
1. Szukasz anomalii: `node src/gmina.js "<gmina>"` (repo generatora) pokazuje, w czym gmina jest w czołówce albo na końcu Polski. Gotowe listy skrajności: `public/data/facts-lists.json`. Uwaga: listy mają filtry strony. Liczby do wpisu zawsze z `public/data/values`.
2. Jedno zdanie z miejscem i liczbą, polska składnia (`ROLKA.md` §2). Zaokrąglenie uczciwe (`ZASADY.md` §2).
3. Sprawdzasz zastrzeżenia: poziom (gminy/powiaty), rok, definicja, artefakt rejestracji.
4. Wpis do tabeli z kolumną „źródło liczby”. Ten plik jest bankiem, więc wpisów opublikowanych nie kasujemy, tylko dopisujemy datę w kolumnie „Dzień”.
