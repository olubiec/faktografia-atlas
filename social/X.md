# X – wpisy na najbliższe dni

Formaty i zasady: `PLATFORMY.md` §4. Każda liczba poniżej jest sprawdzona w `public/data` (GUS, Bank Danych Lokalnych, **dane za 2025**, chyba że napisano inaczej). Przed publikacją nie zmieniaj liczb. Jeśli przerabiasz zdanie, liczba zostaje ta sama.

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
| 14 | sob 18:00 | zgadywanka | Zgadnij: w której gminie jest najwięcej firm na mieszkańca? Podpowiedź: nad morzem. | odpowiedź po kilku godzinach: Międzyzdroje, 3250 podmiotów REGON na 10 tys. mieszkańców (Warszawa 3209) |
| 15 | nd 10:00 | jedno zdanie | W Suchej Beskidzkiej z biblioteki publicznej korzysta co drugi mieszkaniec. | `library-readers-per-1000` 1215021 = 507 |
| 16 | nd 19:00 | zdanie + grafika (okładka rolki) | Najwyższe średnie wynagrodzenie w Polsce nie jest w Warszawie, tylko w powiecie lubińskim: 14 874 zł brutto. W Warszawie 11 678 zł. | `avg-wage`, powiaty; w odpowiedzi: GUS liczy płace w firmach powyżej 9 osób; miedź (KGHM) tylko jako „najpewniej” |
| 17 | pn 8:00 | jedno zdanie | Gmina Cisna w Bieszczadach w 88 proc. jest pokryta lasem. | `forest-cover` = 88,4 – najwięcej wśród gmin |
| 18 | pn 12:30 | pytanie | Jakie miasto ma według Ciebie najstarszych mieszkańców? Jutro odpowiem liczbami. | odpowiedź: wpis 4 w nowej wersji + ranking `share-65plus` (grafika do zrobienia z JSON-a jak `x-01`) |

## Jak dopisywać kolejne wpisy
1. Szukasz anomalii: `node src/gmina.js "<gmina>"` (repo generatora) pokazuje, w czym gmina jest w czołówce albo na końcu Polski. Gotowe listy skrajności: `public/data/facts-lists.json`. Uwaga: listy mają filtry strony. Liczby do wpisu zawsze z `public/data/values`.
2. Jedno zdanie z miejscem i liczbą, polska składnia (`ROLKA.md` §2). Zaokrąglenie uczciwe (`ZASADY.md` §2).
3. Sprawdzasz zastrzeżenia: poziom (gminy/powiaty), rok, definicja, artefakt rejestracji.
4. Wpis do tabeli z kolumną „źródło liczby”. Ten plik jest bankiem, więc wpisów opublikowanych nie kasujemy, tylko dopisujemy datę w kolumnie „Dzień”.
