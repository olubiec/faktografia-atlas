# Scenariusze 14–21 grudnia: 24 rolki gotowe do renderu

> **NIEAKTUALNE (14.12 wieczorem).** Zrobione według starych zasad z `main`: stary głos, tempo 1,08, „Dane: GUS”, `#faktografia`, godziny 13:00 i 21:00. Obowiązuje `PLAN-15-21-12.md` (zgodny z `USTALENIA.md` i `FORMAT.md`). Rolek T01–T24 nie publikujemy.

Do planu `PLAN-14-21-12.md`: tam jest, **kiedy** i **dlaczego**, tutaj **co dokładnie** mówi lektor, co widać na ekranie i co wpisujesz w opis. Liczby sprawdzone 13.12 w `public/data` (rok 2025); przed renderem i tak potwierdź główną liczbę każdej rolki w BDL (`BRIEF.md`, checklista).

**Pliki dla generatora:** `rolki/14-21-12/T01…T24-*.json`, po jednym na rolkę, w formacie z `PRODUKCJA.md` §4. Generator sam bierze liczby z danych. W tabelach niżej liczby pod mapą są przeliczone tylko do podglądu.

## Zasady wspólne dla wszystkich 24 rolek
- **Wersja A (pytanie):** scena 1 (a w rolkach 25 s też scena 2) ma `zagadka: true`: mapa jest bez kolorów i liczb, a pod tezą biegnie odliczanie. Po pauzie odpowiedź: ok. 6. s w rolce 15 s, ok. 9. s w rolce 25 s. Bez lokalizacji posta. W opisie nie zdradzamy odpowiedzi.
- **Wersja B (teza):** liczba pod mapą widoczna od klatki 0. Lokalizacja posta = miejsce z rolki.
- **Koniec:** ostatnie zdanie to liczba albo porównanie. Bez pytania do widza, bez „napisz w komentarzu”.
- **Lektor:** głos „Faktografia lektor v2”, tempo 1,08, jedno nagranie na rolkę, liczby słowami. Napisy (`napis`) mają cyfry. Na TikToku włącz automatyczne napisy i popraw nazwy miejsc.
- **Opis:** 1. linijka to pytanie albo teza innymi słowami, 2. linijka „Dane: GUS, BDL, 2025”, potem 5 hashtagów (`TESTY.md` S8). Na YouTube Shorts wklejasz ten sam opis, a tytuł podany jest przy każdej rolce.
- **Dźwięk z trendów** dodajesz w aplikacji (5–10%), a jego nazwę wpisujesz do `uwagi` w `wyniki.csv`.
- **Szacunek długości** liczę jako 2,7 słowa/s (tempo 1,08) plus pauzy. Prawdziwy lektor bywa o ok. 10% krótszy. Jeśli rolka po nagraniu wyjdzie poza 13–17 s albo 23–27 s, popraw pauzę (`pauza`) albo wytnij zdanie (`wycinek`), a dopiero potem nagrywaj od nowa.

### Do zrobienia w generatorze przed pierwszą paczką (13.12 wieczorem)
Generator (`olubiec/rolki`, README „Co generator sprawdza”) przyjmuje 12–30 s i 25–75 słów, więc rolki 15 s (30–40 słów, ok. 14–16 s) przechodzą bez zmian w generatorze. Sprawdzone podglądem 13.12: wszystkie 24 pliki przechodzą kontrole.

**Nagrane 13.12** (ElevenLabs, „Faktografia lektor v2”, `eleven_v3`, jedno nagranie na rolkę, ok. 3,8 tys. kredytów). Lektor czyta płynnie, bez wyraźnych pauz, więc granice zdań są wpisane w polu `wycinek` każdej sceny – z czasów słów, które podaje ElevenLabs. Dzięki temu działa też `pauza` (odliczanie w quizach). Pola `wycinek` pasują **tylko do tych nagrań**: nowe nagranie = nowe wycinki.

### Zużycie ElevenLabs
Wszystkie 24 skrypty to ok. 7500 znaków (jedno nagranie na rolkę). Limit odnawia się 27.12, więc sprawdź przed pierwszą paczką, ile zostało w planie.

## Spis
| Nr | Dzień | Godz. | Test | Typ | Teza | Słowa | Długość |
|---|---|---|---|---|---|---|---|
| T01 | pn 14.12 | 13:00 | A15 | M | Gdzie śpi najwięcej turystów? | 34 | ok. 16 s |
| T02 | pn 14.12 | 17:30 | A25 | N2 | Gdzie w Polsce nie ma lasu? | 53 | ok. 24 s |
| T03 | pn 14.12 | 21:00 | B15 | M | Tu jest więcej aut niż mieszkańców | 35 | ok. 14 s |
| T04 | wt 15.12 | 13:00 | A25 | M | Gdzie więcej seniorów: Gdańsk czy Gdynia? | 52 | ok. 23 s |
| T05 | wt 15.12 | 17:30 | B15 | P2 | Pół tej gminy to las | 37 | ok. 15 s |
| T06 | wt 15.12 | 21:00 | B25 | N | Najniższe bezrobocie w Polsce: 1,2% | 62 | ok. 25 s |
| T07 | śr 16.12 | 13:00 | B15 | M | Tu buduje się najwięcej mieszkań w Polsce | 38 | ok. 15 s |
| T08 | śr 16.12 | 17:30 | B25 | N | Najmniej ludna gmina w Polsce: 1127 osób | 58 | ok. 23 s |
| T09 | śr 16.12 | 21:00 | A15 | L | Gdzie na Pomorzu jest najwięcej urodzeń? | 32 | ok. 15 s |
| T10 | czw 17.12 | 13:00 | B25 | N5 | Najwyższe płace w Polsce nie są w Warszawie | 58 | ok. 24 s |
| T11 | czw 17.12 | 17:30 | A15 | M | Gdzie więcej czytelników: Poznań czy Łódź? | 35 | ok. 16 s |
| T12 | czw 17.12 | 21:00 | A25 | P3 | Które miasto straciło ćwierć mieszkańców? | 57 | ok. 25 s |
| T13 | pt 18.12 | 13:00 | A15 | N1 | Gdzie w Polsce jest najmniej seniorów? | 32 | ok. 15 s |
| T14 | pt 18.12 | 17:30 | A25 | M | Gdzie jest najwięcej m² na osobę? | 51 | ok. 23 s |
| T15 | pt 18.12 | 21:00 | B15 | N7 | Prawie wszędzie więcej zgonów niż urodzeń | 35 | ok. 14 s |
| T16 | sob 19.12 | 13:00 | A25 | N | Która wiejska gmina urosła najbardziej? | 61 | ok. 27 s |
| T17 | sob 19.12 | 17:30 | B15 | M | Najwięcej seniorów wśród powiatów ma Sopot | 35 | ok. 14 s |
| T18 | sob 19.12 | 21:00 | B25 | N | Dwie gminy, jedna nazwa: przedszkola 173% i 20% | 62 | ok. 25 s |
| T19 | nd 20.12 | 13:00 | B15 | P1 | Tu jest prawie tyle firm, co mieszkańców | 37 | ok. 15 s |
| T20 | nd 20.12 | 17:30 | B25 | L | Tu co drugi mieszkaniec czyta w bibliotece | 65 | ok. 26 s |
| T21 | nd 20.12 | 21:00 | A15 | M | Która gmina ma najwięcej pieniędzy na osobę? | 35 | ok. 16 s |
| T22 | pn 21.12 | 13:00 | B25 | L | Tu połowa mieszkańców ma 49 lat lub więcej | 62 | ok. 25 s |
| T23 | pn 21.12 | 17:30 | A15 | N6 | Gdzie przybywa najwięcej nowych mieszkańców? | 35 | ok. 16 s |
| T24 | pn 21.12 | 21:00 | A25 | M | Gdzie w Polsce buduje się najwięcej mieszkań? | 57 | ok. 25 s |

## Rolki
### T01 · pn 14.12, 13:00 · A15 · M

| | |
|---|---|
| Teza na ekranie | „Gdzie śpi najwięcej” / „turystów?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `tourist-nights-per-1000`, powiat, 2025; progi 500 / 1000 / 2000 / 10000 |
| Długość | 34 słowa, szacunek ok. 16 s (cel 13–17 s); odpowiedź ok. 6. s |
| Skąd | brief 12 |
| Plik dla generatora | `rolki/14-21-12/T01-turysci.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-A15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Który powiat ma najwięcej noclegów turystów na mieszkańca? | Polska | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | Powiat kołobrzeski nad morzem: ponad osiemdziesiąt jeden tysięcy na tysiąc mieszkańców. | pow. kołobrzeski | kółko: pow. kołobrzeski; etykiety: pow. kołobrzeski | **81 630** noclegów turystów na 1000 mieszkańców, pow. kołobrzeski |
| 3 | Tatry są dopiero drugie, a w typowym powiecie wypada mniej niż jeden nocleg na osobę. | Polska | etykiety: pow. kołobrzeski, pow. tatrzański | **63 739** noclegów turystów na 1000 mieszkańców, pow. tatrzański |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Który powiat ma najwięcej noclegów turystów na mieszkańca? Podpowiedź: to nie Tatry.
Dane: GUS, BDL, 2025

#polska #ciekawostki #turystyka #quiz #faktografia
```
Tytuł na YouTube Shorts: **Gdzie w Polsce śpi najwięcej turystów?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): W 2002 r. powiat kołobrzeski miał 31,5 tys. noclegów na 1000 mieszkańców, dziś 81,6 tys. Trzeci jest karkonoski: 61 tys.

### T02 · pn 14.12, 17:30 · A25 · N2

| | |
|---|---|
| Teza na ekranie | „Gdzie w Polsce” / „nie ma lasu?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `forest-cover`, gmina, 2025; progi 10 / 20 / 30 / 50 |
| Długość | 53 słowa, szacunek ok. 24 s (cel 23–27 s); odpowiedź ok. 9. s |
| Skąd | nowy temat (bez briefu) |
| Plik dla generatora | `rolki/14-21-12/T02-bez-lasu.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-A25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Gdzie w Polsce las zajmuje zero procent powierzchni gminy? | Polska | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2,5 s | – |
| 3 | W siedemnastu gminach, prawie samych miastach, jak Inowrocław, Malbork czy Piastów. | Inowrocław | kółko: Inowrocław; etykiety: Inowrocław | **0,0** % powierzchni pod lasem, Inowrocław |
| 4 | W typowej gminie las zajmuje dwadzieścia dwa procent, mniej więcej tyle co w Olsztynie. | Olsztyn | kółko: Olsztyn; etykiety: Olsztyn | **21,9** % powierzchni pod lasem, Olsztyn |
| 5 | Rekord ma gmina Cisna w Bieszczadach: las zajmuje tam ponad osiemdziesiąt osiem procent. | Cisna | kółko: Cisna; etykiety: Cisna | **88,4** % powierzchni pod lasem, gmina Cisna |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
W kilkunastu polskich gminach nie ma lasu wcale. Zgadniesz gdzie?
Dane: GUS, BDL, 2025

#polska #ciekawostki #las #quiz #faktografia
```
Tytuł na YouTube Shorts: **Gdzie w Polsce nie ma lasu?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Pełna lista gmin z 0% lasu: Inowrocław, Malbork, Piastów, Oświęcim, Czeladź, Świętochłowice, Sandomierz, Łęczyca, Kościan, Jawor, Dzierżoniów, Puck, Radymno, Kowal, Gręboszów, Suchy Dąb i Gronowo Elbląskie.

**Sprawdź przed renderem:** Pierwsze zdanie mówi „zero procent”: w danych 0,0 (zaokrąglone). Sprawdź w BDL, czy to 0 ha czy np. 0,03%. Jeśli nie zero, powiedz „prawie zero procent”.

### T03 · pn 14.12, 21:00 · B15 · M

| | |
|---|---|
| Teza na ekranie | „Tu jest więcej aut” / „niż mieszkańców” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `cars-per-1000`, powiat, 2025; progi 600 / 650 / 700 / 800 |
| Długość | 35 słów, szacunek ok. 14 s (cel 13–17 s) |
| Skąd | brief 22 |
| Plik dla generatora | `rolki/14-21-12/T03-auta.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-B15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W powiecie warszawskim zachodnim na tysiąc mieszkańców przypada tysiąc dwadzieścia samochodów osobowych. | pow. warszawski zachodni | kółko: pow. warszawski zachodni; etykiety: pow. warszawski zachodni | **1021** samochodów osobowych na 1000 mieszkańców, pow. warszawski zachodni |
| 2 | Najpewniej to firmy i leasing, które rejestrują pod Warszawą całe floty aut. | (bez zmian) | kółko: pow. warszawski zachodni; etykiety: pow. warszawski zachodni | **1021** samochodów osobowych na 1000 mieszkańców, pow. warszawski zachodni |
| 3 | W typowym powiecie jest ich około sześciuset pięćdziesięciu na tysiąc osób. | Polska | etykiety: pow. warszawski zachodni | **1021** samochodów osobowych na 1000 mieszkańców, pow. warszawski zachodni |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Ożarów Mazowiecki
```
Powiat warszawski zachodni ma więcej aut niż mieszkańców: 1020 na 1000 osób.
Dane: GUS, BDL, 2025

#polska #ciekawostki #samochody #warszawa #faktografia
```
Tytuł na YouTube Shorts: **Tu jest więcej aut niż mieszkańców**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): W 2009 r. było tu 521 aut na 1000 osób, dziś 1020. Drugi jest Przemyśl: 893.

### T04 · wt 15.12, 13:00 · A25 · M

| | |
|---|---|
| Teza na ekranie | „Gdzie więcej seniorów:” / „Gdańsk czy Gdynia?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `share-65plus`, powiat, 2025; progi 19 / 21 / 23 / 26 |
| Długość | 52 słowa, szacunek ok. 23 s (cel 23–27 s); odpowiedź ok. 9. s |
| Skąd | brief 11 |
| Plik dla generatora | `rolki/14-21-12/T04-gdansk-gdynia.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-A25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Gdzie jest więcej seniorów: w Gdańsku czy w Gdyni? | pow. Gdańsk + pow. Gdynia | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 3 | W Gdyni ponad dwadzieścia cztery procent mieszkańców ma sześćdziesiąt pięć lat albo więcej. | (bez zmian) | kółko: pow. Gdynia; etykiety: pow. Gdańsk, pow. Gdynia | **24,2** % mieszkańców w wieku 65+, pow. Gdynia |
| 4 | W Gdańsku prawie dwadzieścia jeden, czyli mniej niż w typowym powiecie. | (bez zmian) | kółko: pow. Gdańsk; etykiety: pow. Gdańsk, pow. Gdynia | **20,9** % mieszkańców w wieku 65+, pow. Gdańsk |
| 5 | A w dwa tysiące trzecim roku oba miasta miały po czternaście procent seniorów. | (bez zmian) | kółko: pow. Gdynia; etykiety: pow. Gdańsk, pow. Gdynia | **14,0** % mieszkańców w wieku 65+ w 2003 roku, pow. Gdynia |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Gdańsk czy Gdynia: gdzie mieszka więcej seniorów? Odpowiedź w filmie.
Dane: GUS, BDL, 2025

#polska #ciekawostki #gdańsk #gdynia #trójmiasto
```
Tytuł na YouTube Shorts: **Gdańsk czy Gdynia: gdzie więcej seniorów?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Gdynia 24,2%, Gdańsk 20,9% osób 65+. W 2003 r.: Gdynia 14,0%, Gdańsk 14,1%. Gdynia starzeje się szybciej.

### T05 · wt 15.12, 17:30 · B15 · P2

| | |
|---|---|
| Teza na ekranie | „Pół tej gminy” / „to las” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `forest-cover`, gmina, 2025; progi 10 / 20 / 30 / 45 |
| Długość | 37 słów, szacunek ok. 15 s (cel 13–17 s) |
| Skąd | brief powtórka Dobrodzień |
| Plik dla generatora | `rolki/14-21-12/T05-dobrodzien-las.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-B15-P` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W gminie Dobrodzień na Opolszczyźnie las zajmuje prawie połowę powierzchni, ponad czterdzieści siedem procent. | Dobrodzień | kółko: Dobrodzień; etykiety: Dobrodzień | **47,4** % powierzchni pod lasem, gmina Dobrodzień |
| 2 | W typowej polskiej gminie, na przykład w Olsztynie, to dwadzieścia dwa procent. | Olsztyn | kółko: Olsztyn; etykiety: Dobrodzień, Olsztyn | **21,9** % powierzchni pod lasem, Olsztyn |
| 3 | Dobrodzień ma więc ponad dwa razy więcej lasu niż typowa gmina. | Dobrodzień | kółko: Dobrodzień; etykiety: Dobrodzień, Olsztyn | **2,2** tyle razy więcej lasu niż w Olsztynie |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Dobrodzień
```
Gmina Dobrodzień na Opolszczyźnie: las zajmuje tu 47% powierzchni, ponad dwa razy więcej niż w typowej gminie.
Dane: GUS, BDL, 2025

#polska #ciekawostki #dobrodzień #opolskie #las
```
Tytuł na YouTube Shorts: **Pół tej gminy to las**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): W województwie opolskim więcej lasu mają m.in. Murów (73,5%) i Kolonowskie (71,3%). Dobrodzień: 47,4%.

**Sprawdź przed renderem:** Po publikacji wyślij link do lokalnej grupy na Facebooku (oryginał miał 19 udostępnień). Zapisz to w `uwagi`.

### T06 · wt 15.12, 21:00 · B25 · N

| | |
|---|---|
| Teza na ekranie | „Najniższe bezrobocie” / „w Polsce: 1,2%” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `unemployment-rate`, powiat, 2025; progi 4 / 6 / 8 / 11 |
| Długość | 62 słowa, szacunek ok. 25 s (cel 23–27 s) |
| Skąd | brief 14 |
| Plik dla generatora | `rolki/14-21-12/T06-bezrobocie.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-B25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Najniższe bezrobocie wśród powiatów w Polsce ma powiat poznański: jeden przecinek dwa procent. | pow. poznański | kółko: pow. poznański; etykiety: pow. poznański | **1,2** % – stopa bezrobocia, pow. poznański |
| 2 | Tuż za nim jest sam Poznań, a dopiero trzecia jest Warszawa. | pow. Poznań | kółko: pow. Poznań; etykiety: pow. poznański, pow. Poznań | **1,4** % – stopa bezrobocia, pow. Poznań |
| 3 | W stolicy bez pracy jest półtora procent. | pow. Warszawa | kółko: pow. Warszawa; etykiety: pow. Warszawa | **1,5** % – stopa bezrobocia, pow. Warszawa |
| 4 | Najwyższe bezrobocie ma powiat szydłowiecki, też na Mazowszu: ponad dwadzieścia dwa procent. | pow. szydłowiecki | kółko: pow. szydłowiecki; etykiety: pow. szydłowiecki | **22,1** % – stopa bezrobocia, pow. szydłowiecki |
| 5 | To ponad osiemnaście razy więcej niż pod Poznaniem. | (bez zmian) | kółko: pow. szydłowiecki; etykiety: pow. szydłowiecki | **18** tyle razy wyższe bezrobocie niż w powiecie poznańskim |
| 6 | W dwa tysiące jedenastym roku było tu jeszcze trzydzieści siedem procent. | (bez zmian) | kółko: pow. szydłowiecki; etykiety: pow. szydłowiecki | **37,1** % – stopa bezrobocia w 2011 roku, pow. szydłowiecki |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Poznań
```
Najniższe bezrobocie w Polsce ma powiat poznański: 1,2%. Warszawa jest dopiero trzecia.
Dane: GUS, BDL, 2025

#polska #ciekawostki #praca #poznań #bezrobocie
```
Tytuł na YouTube Shorts: **Najniższe bezrobocie w Polsce: 1,2%**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Typowy powiat ma 7,3% bezrobocia. Drugi od końca jest brzozowski: 20,5%.

### T07 · śr 16.12, 13:00 · B15 · M

| | |
|---|---|
| Teza na ekranie | „Tu buduje się najwięcej” / „mieszkań w Polsce” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `dwellings-per-1000`, gmina, 2025; progi 2 / 4 / 6 / 10 |
| Długość | 38 słów, szacunek ok. 15 s (cel 13–17 s) |
| Skąd | brief 16 |
| Plik dla generatora | `rolki/14-21-12/T07-lesznowola-teza.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-B15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W gminie Lesznowola pod Warszawą oddaje się rocznie trzydzieści sześć nowych mieszkań na tysiąc mieszkańców. | Lesznowola | kółko: Lesznowola; etykiety: Lesznowola | **36** nowych mieszkań na 1000 mieszkańców, Lesznowola |
| 2 | W typowej gminie to niecałe trzy, prawie trzynaście razy mniej. | Polska | etykiety: Lesznowola | **36** nowych mieszkań na 1000 mieszkańców, Lesznowola |
| 3 | Najpewniej to ludzie, którzy pracują w Warszawie, a mieszkają tuż za jej granicą. | Lesznowola | kółko: Lesznowola; etykiety: Warszawa, Lesznowola | **36** nowych mieszkań na 1000 mieszkańców, Lesznowola |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Lesznowola
```
Lesznowola pod Warszawą: 36 nowych mieszkań na 1000 mieszkańców rocznie, najwięcej w Polsce.
Dane: GUS, BDL, 2025

#polska #ciekawostki #mieszkania #lesznowola #warszawa
```
Tytuł na YouTube Shorts: **Tu buduje się najwięcej mieszkań w Polsce**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): W 2002 r. Lesznowola oddała 3,3 mieszkania na 1000 osób, dziś 36,1. Warszawa: 10,6.

### T08 · śr 16.12, 17:30 · B25 · N

| | |
|---|---|
| Teza na ekranie | „Najmniej ludna gmina” / „w Polsce: 1127 osób” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `population`, gmina, 2025; progi 3000 / 5000 / 10000 / 20000 |
| Długość | 58 słów, szacunek ok. 23 s (cel 23–27 s) |
| Skąd | brief 13 (przerobiona) |
| Plik dla generatora | `rolki/14-21-12/T08-krynica-najmniejsza.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-B25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Najmniej ludna gmina w Polsce to Krynica Morska na Mierzei Wiślanej: tysiąc sto dwadzieścia siedem osób. | Krynica Morska | kółko: Krynica Morska; etykiety: Krynica Morska | **1127** mieszkańców, gmina Krynica Morska |
| 2 | Typowa polska gmina ma ponad siedem tysięcy mieszkańców. | Polska | etykiety: Krynica Morska | **1127** mieszkańców, gmina Krynica Morska |
| 3 | Za to ponad połowa mieszkańców jest tu zapisana do biblioteki, najwięcej w kraju. | Krynica Morska | kółko: Krynica Morska; etykiety: Krynica Morska; **nowy wskaźnik:** library-readers-per-1000 | **560** czytelników bibliotek na 1000 mieszkańców, Krynica Morska |
| 4 | Dochody gminy to prawie dwadzieścia sześć tysięcy złotych na mieszkańca, drugi wynik w Polsce. | (bez zmian) | kółko: Krynica Morska; etykiety: Krynica Morska; **nowy wskaźnik:** income-per-capita | **25 667** zł dochodu budżetu gminy na mieszkańca, Krynica Morska |
| 5 | W typowej gminie to niecałe dziewięć tysięcy. | (bez zmian) | kółko: Krynica Morska; etykiety: Krynica Morska | **25 667** zł dochodu budżetu gminy na mieszkańca, Krynica Morska |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Krynica Morska
```
Krynica Morska to najmniej ludna gmina w Polsce: 1127 mieszkańców. I rekord w bibliotekach.
Dane: GUS, BDL, 2025

#polska #ciekawostki #krynicamorska #mierzejawiślana #faktografia
```
Tytuł na YouTube Shorts: **Najmniej ludna gmina w Polsce: 1127 osób**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Kolejne najmniej ludne: Dubicze Cerkiewne (1261) i Podedwórze (1431). Typowa gmina: 7226 osób.

### T09 · śr 16.12, 21:00 · A15 · L

| | |
|---|---|
| Teza na ekranie | „Gdzie na Pomorzu” / „jest najwięcej urodzeń?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `natural-increase`, gmina, 2025; progi -6 / -4 / -2 / 0 |
| Długość | 32 słowa, szacunek ok. 15 s (cel 13–17 s); odpowiedź ok. 6. s |
| Skąd | brief 17 |
| Plik dla generatora | `rolki/14-21-12/T09-sierakowice-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-A15-L` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Która gmina na Pomorzu ma najwyższy przyrost naturalny? | pomorskie | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | Sierakowice na Kaszubach: na tysiąc mieszkańców urodzeń jest prawie o siedem więcej niż zgonów. | Sierakowice | kółko: Sierakowice; etykiety: Sierakowice | **6,8** urodzeń więcej niż zgonów na 1000 mieszkańców, Sierakowice |
| 3 | W dziewięćdziesięciu trzech gminach na sto w Polsce jest odwrotnie. | Polska | etykiety: Sierakowice | **6,8** urodzeń więcej niż zgonów na 1000 mieszkańców, Sierakowice |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Która gmina na Pomorzu ma najwięcej urodzeń w stosunku do zgonów? Sprawdziłem.
Dane: GUS, BDL, 2025

#polska #ciekawostki #pomorze #kaszuby #quiz
```
Tytuł na YouTube Shorts: **Gdzie na Pomorzu rodzi się najwięcej dzieci?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Sierakowice to też najmłodsza gmina w Polsce: mediana wieku 39 lat. W 1995 r. mieszkało tu 14,9 tys. osób, dziś 21,2 tys.

**Sprawdź przed renderem:** Kamera „22” to całe województwo pomorskie. Jeśli generator nie przyjmie kodu województwa, daj kamera „2205” (powiat kartuski).

### T10 · czw 17.12, 13:00 · B25 · N5

| | |
|---|---|
| Teza na ekranie | „Najwyższe płace w Polsce” / „nie są w Warszawie” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `avg-wage`, powiat, 2025; progi 7800 / 8200 / 8700 / 10000 |
| Długość | 58 słów, szacunek ok. 24 s (cel 23–27 s) |
| Skąd | brief 07 |
| Plik dla generatora | `rolki/14-21-12/T10-place.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-B25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Najwyższą przeciętną płacę w Polsce ma powiat lubiński: prawie piętnaście tysięcy złotych brutto. | pow. lubiński | kółko: pow. lubiński; etykiety: pow. lubiński | **14 874** zł brutto, przeciętna płaca, pow. lubiński |
| 2 | Drugie jest Jastrzębie-Zdrój: prawie trzynaście tysięcy. | pow. Jastrzębie-Zdrój | kółko: pow. Jastrzębie-Zdrój; etykiety: pow. Jastrzębie-Zdrój | **12 939** zł brutto, przeciętna płaca, pow. Jastrzębie-Zdrój |
| 3 | Warszawa jest dopiero trzecia: niecałe dwanaście tysięcy. | pow. Warszawa | kółko: pow. Warszawa; etykiety: pow. Warszawa | **11 678** zł brutto, przeciętna płaca, pow. Warszawa |
| 4 | Najpewniej to zasługa kopalń: miedzi pod Lubinem i węgla w Jastrzębiu. | Polska | kółko: pow. lubiński; etykiety: pow. lubiński, pow. Jastrzębie-Zdrój, pow. Warszawa | **14 874** zł brutto, przeciętna płaca, pow. lubiński |
| 5 | Najniższe płace ma powiat krotoszyński w Wielkopolsce: niecałe sześć i pół tysiąca. | pow. krotoszyński | kółko: pow. krotoszyński; etykiety: pow. krotoszyński | **6464** zł brutto, przeciętna płaca, pow. krotoszyński |
| 6 | Pod Lubinem zarabia się więc ponad dwa razy więcej. | (bez zmian) | kółko: pow. krotoszyński; etykiety: pow. krotoszyński | **2,3** tyle razy wyższa płaca w powiecie lubińskim |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Lubin
```
Najwyższe przeciętne płace w Polsce ma powiat lubiński: prawie 15 tys. zł brutto. Warszawa jest trzecia.
Dane: GUS, BDL, 2025

#polska #ciekawostki #zarobki #lubin #praca
```
Tytuł na YouTube Shorts: **Najwyższe płace w Polsce nie są w Warszawie**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Mediana powiatów to 8101 zł brutto. W 2002 r. Lubin miał 3385 zł, Warszawa 3238 zł.

**Sprawdź przed renderem:** Plan każe sprawdzić, czy rolka 07 była już na TikToku. Jeśli tak, w tym miejscu idzie zamiennik nr 1 z planu (§5), w tej samej formie B25.

### T11 · czw 17.12, 17:30 · A15 · M

| | |
|---|---|
| Teza na ekranie | „Gdzie więcej czytelników:” / „Poznań czy Łódź?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `library-readers-per-1000`, powiat, 2025; progi 100 / 125 / 150 / 250 |
| Długość | 35 słów, szacunek ok. 16 s (cel 13–17 s); odpowiedź ok. 7. s |
| Skąd | brief 18 |
| Plik dla generatora | `rolki/14-21-12/T11-poznan-lodz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-A15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Gdzie więcej osób chodzi do biblioteki: w Poznaniu czy w Łodzi? | pow. Poznań + pow. Łódź | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | W Łodzi: dwustu dziesięciu czytelników na tysiąc mieszkańców. W Poznaniu stu dwudziestu dziewięciu. | (bez zmian) | kółko: pow. Łódź; etykiety: pow. Poznań, pow. Łódź | **210** czytelników bibliotek na 1000 mieszkańców, pow. Łódź |
| 3 | W dwa tysiące drugim roku było odwrotnie: Poznań miał ich więcej. | (bez zmian) | kółko: pow. Poznań; etykiety: pow. Poznań, pow. Łódź | **194** czytelników na 1000 mieszkańców w 2002 roku, pow. Poznań |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Poznań czy Łódź: gdzie więcej osób chodzi do biblioteki? Odpowiedź w filmie.
Dane: GUS, BDL, 2025

#polska #ciekawostki #poznań #łódź #książki
```
Tytuł na YouTube Shorts: **Poznań czy Łódź: gdzie więcej czytelników?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Rekord wśród powiatów ma Kraków: 326 czytelników na 1000 mieszkańców. Typowy powiat: 116.

### T12 · czw 17.12, 21:00 · A25 · P3

| | |
|---|---|
| Teza na ekranie | „Które miasto straciło” / „ćwierć mieszkańców?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `population`, gmina, 2025; progi 5000 / 10000 / 20000 / 50000 |
| Długość | 57 słów, szacunek ok. 25 s (cel 23–27 s); odpowiedź ok. 8. s |
| Skąd | brief 09 (powtórka „Polska, która rośnie i która znika”) |
| Plik dla generatora | `rolki/14-21-12/T12-bytom-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-A25-P` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Które duże miasto straciło co czwartego mieszkańca? | Polska | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 3 | Bytom: w dwa tysiące drugim roku miał ponad sto dziewięćdziesiąt dwa tysiące mieszkańców. | Bytom | kółko: Bytom; etykiety: Bytom | **192 597** mieszkańców Bytomia w 2002 roku |
| 4 | Dziś niecałe sto czterdzieści pięć tysięcy, prawie dwadzieścia pięć procent mniej. | (bez zmian) | kółko: Bytom; etykiety: Bytom | **144 598** mieszkańców Bytomia dziś |
| 5 | Tuż obok Zabrze straciło ponad dwadzieścia dwa procent. | Zabrze | kółko: Zabrze; etykiety: Bytom, Zabrze | **150 780** mieszkańców Zabrza dziś |
| 6 | A gmina Stawiguda pod Olsztynem urosła w tym czasie ponad trzy razy. | Stawiguda | kółko: Stawiguda; etykiety: Stawiguda | **3,3** tyle razy więcej mieszkańców niż w 2002, gmina Stawiguda |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Które duże polskie miasto straciło co czwartego mieszkańca od 2002 roku?
Dane: GUS, BDL, 2025

#polska #ciekawostki #miasta #demografia #quiz
```
Tytuł na YouTube Shorts: **Które miasto straciło ćwierć mieszkańców?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Wśród miast, które w 2002 r. miały ponad 100 tys. mieszkańców: Bytom −24,9%, Zabrze −22,5%, Sosnowiec −21%. Część różnicy to korekta po spisie 2021.

### T13 · pt 18.12, 13:00 · A15 · N1

| | |
|---|---|
| Teza na ekranie | „Gdzie w Polsce jest” / „najmniej seniorów?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `share-65plus`, gmina, 2025; progi 16 / 20 / 24 / 28 |
| Długość | 32 słowa, szacunek ok. 15 s (cel 13–17 s); odpowiedź ok. 6. s |
| Skąd | nowy temat (bez briefu) |
| Plik dla generatora | `rolki/14-21-12/T13-najmniej-seniorow.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-A15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Która gmina w Polsce ma najmniej seniorów? | Polska | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | Kleszczewo pod Poznaniem: niecałe dziesięć procent mieszkańców ma tu sześćdziesiąt pięć lat albo więcej. | Kleszczewo | kółko: Kleszczewo; etykiety: Kleszczewo | **9,7** % mieszkańców w wieku 65+, gmina Kleszczewo |
| 3 | W typowej gminie to co piąty mieszkaniec, czyli dwa razy więcej. | Polska | etykiety: Kleszczewo | **9,7** % mieszkańców w wieku 65+, gmina Kleszczewo |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Która gmina w Polsce ma najmniej osób po 65. roku życia? Zgadnij, zanim zobaczysz.
Dane: GUS, BDL, 2025

#polska #ciekawostki #seniorzy #demografia #quiz
```
Tytuł na YouTube Shorts: **Gdzie w Polsce jest najmniej seniorów?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Kleszczewo 9,7%, Komorniki 10,5%, Lesznowola 10,6%. Najwięcej: Dubicze Cerkiewne, 36,2%.

### T14 · pt 18.12, 17:30 · A25 · M

| | |
|---|---|
| Teza na ekranie | „Gdzie jest najwięcej” / „m² na osobę?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `dwelling-area-per-person`, gmina, 2025; progi 29 / 32 / 35 / 41 |
| Długość | 51 słów, szacunek ok. 23 s (cel 23–27 s); odpowiedź ok. 9. s |
| Skąd | brief 19 |
| Plik dla generatora | `rolki/14-21-12/T14-metry.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-A25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W której gminie na mieszkańca przypada najwięcej metrów kwadratowych mieszkania? | Polska | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 3 | Dziwnów nad morzem: dziewięćdziesiąt siedem metrów kwadratowych na osobę. | Dziwnów | kółko: Dziwnów; etykiety: Dziwnów | **97** m² mieszkania na mieszkańca, gmina Dziwnów |
| 4 | Drugie jest Mielno, dziewięćdziesiąt sześć metrów. | Mielno | kółko: Mielno; etykiety: Dziwnów, Mielno | **96** m² mieszkania na mieszkańca, gmina Mielno |
| 5 | Najpewniej to mieszkania wakacyjne: dużo lokali, a mało zameldowanych mieszkańców. | Polska | etykiety: Dziwnów, Mielno | **96** m² mieszkania na mieszkańca, gmina Mielno |
| 6 | W typowej gminie to trzydzieści dwa metry, trzy razy mniej. | (bez zmian) | etykiety: Dziwnów, Mielno | **96** m² mieszkania na mieszkańca, gmina Mielno |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
W której gminie na mieszkańca przypada najwięcej metrów mieszkania? Typowa gmina: 32 m².
Dane: GUS, BDL, 2025

#polska #ciekawostki #mieszkania #nieruchomości #quiz
```
Tytuł na YouTube Shorts: **Gdzie w Polsce jest najwięcej m² na osobę?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Trzeci jest Rewal: 70 m². Najmniej: Gardeja i Stary Targ, po 23 m² na osobę.

### T15 · pt 18.12, 21:00 · B15 · N7

| | |
|---|---|
| Teza na ekranie | „Prawie wszędzie więcej” / „zgonów niż urodzeń” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `natural-increase`, gmina, 2025; progi -6 / -4 / -2 / 0 |
| Długość | 35 słów, szacunek ok. 14 s (cel 13–17 s) |
| Skąd | nowy temat (bez briefu) |
| Plik dla generatora | `rolki/14-21-12/T15-zgony-urodzenia.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-B15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W Łodzi na tysiąc mieszkańców zgonów jest o osiem więcej niż urodzeń. | Łódź | kółko: Łódź; etykiety: Łódź | **−8,0** urodzeń minus zgony na 1000 mieszkańców, Łódź |
| 2 | Tak jest w dziewięćdziesięciu trzech gminach na sto w całej Polsce. | Polska | etykiety: Łódź | **−8,0** urodzeń minus zgony na 1000 mieszkańców, Łódź |
| 3 | Na plusie jest tylko co szesnasta gmina, na przykład Czernica pod Wrocławiem. | Czernica | kółko: Czernica; etykiety: Czernica | **5,5** urodzeń minus zgony na 1000 mieszkańców, gmina Czernica |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Łódź
```
W 93 gminach na 100 w Polsce więcej ludzi umiera, niż się rodzi. Na plusie jest co szesnasta.
Dane: GUS, BDL, 2025

#polska #ciekawostki #demografia #urodzenia #faktografia
```
Tytuł na YouTube Shorts: **W 93 gminach na 100 więcej zgonów niż urodzeń**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Na 2479 gmin: 2307 na minusie, 156 na plusie, 16 na zero. Typowa gmina: −5,2 na 1000 mieszkańców.

**Sprawdź przed renderem:** Teza celowo bez cyfr: generator sprawdza, czy liczba w tezie jest wartością z danych, a „93 na 100” nią nie jest. Liczba na ekranie od 0 s to Łódź (−8,0), więc warunek wersji B jest spełniony.

### T16 · sob 19.12, 13:00 · A25 · N

| | |
|---|---|
| Teza na ekranie | „Która wiejska gmina” / „urosła najbardziej?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `population`, gmina, 2025; progi 5000 / 10000 / 20000 / 50000 |
| Długość | 61 słów, szacunek ok. 27 s (cel 23–27 s); odpowiedź ok. 9. s |
| Skąd | brief 21 |
| Plik dla generatora | `rolki/14-21-12/T16-wies-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-A25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Która wiejska gmina urosła najbardziej od dwa tysiące drugiego roku? | Polska | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 3 | Dobra pod Szczecinem: w dwa tysiące drugim roku dziewięć i pół tysiąca mieszkańców. | Dobra (Szczecińska) | kółko: Dobra (Szczecińska); etykiety: Dobra (Szczecińska) | **9522** mieszkańców gminy Dobra w 2002 roku |
| 4 | Dziś ponad trzydzieści jeden tysięcy, ponad trzy razy więcej. | (bez zmian) | kółko: Dobra (Szczecińska); etykiety: Dobra (Szczecińska) | **31 574** mieszkańców gminy Dobra dziś |
| 5 | Najpewniej to ludzie z miasta, którzy budują tu domy. | Polska | etykiety: Dobra (Szczecińska), Dopiewo | **31 574** mieszkańców gminy Dobra dziś |
| 6 | Prawie tak samo urosło Dopiewo pod Poznaniem: z jedenastu do ponad trzydziestu siedmiu tysięcy. | Dopiewo | kółko: Dopiewo; etykiety: Dopiewo | **3,3** tyle razy więcej mieszkańców niż w 2002, gmina Dopiewo |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Wieś się wyludnia? Nie każda. Która wiejska gmina urosła najbardziej od 2002 roku?
Dane: GUS, BDL, 2025

#polska #ciekawostki #wieś #demografia #quiz
```
Tytuł na YouTube Shorts: **Która wiejska gmina urosła najbardziej?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Dobra (Szczecińska) ×3,32, Dopiewo ×3,31, Kosakowo ×3,30, Stawiguda ×3,26, Rokietnica ×3,16. Wszystkie leżą tuż przy dużych miastach.

### T17 · sob 19.12, 17:30 · B15 · M

| | |
|---|---|
| Teza na ekranie | „Najwięcej seniorów wśród” / „powiatów ma Sopot” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `share-65plus`, powiat, 2025; progi 19 / 21 / 23 / 26 |
| Długość | 35 słów, szacunek ok. 14 s (cel 13–17 s) |
| Skąd | brief 24 |
| Plik dla generatora | `rolki/14-21-12/T17-sopot.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-B15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W Sopocie ponad trzydzieści procent mieszkańców ma sześćdziesiąt pięć lat albo więcej. | pow. Sopot | kółko: pow. Sopot; etykiety: pow. Sopot | **30,4** % mieszkańców w wieku 65+, pow. Sopot |
| 2 | To najwięcej wśród wszystkich powiatów w Polsce, drugi jest powiat hajnowski na Podlasiu. | pow. Sopot + pow. hajnowski | etykiety: pow. Sopot, pow. hajnowski | **30,4** % mieszkańców w wieku 65+, pow. Sopot |
| 3 | W typowym powiecie seniorów jest nieco ponad dwadzieścia jeden procent. | Polska | kółko: pow. Sopot; etykiety: pow. Sopot | **30,4** % mieszkańców w wieku 65+, pow. Sopot |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Sopot
```
Sopot ma najwięcej seniorów wśród powiatów w Polsce: ponad 30% mieszkańców ma 65 lat lub więcej.
Dane: GUS, BDL, 2025

#polska #ciekawostki #sopot #seniorzy #trójmiasto
```
Tytuł na YouTube Shorts: **Najwięcej seniorów wśród powiatów ma Sopot**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): W 2003 r. seniorów było w Sopocie 19,3%, dziś 30,4%. Trzecia jest Jelenia Góra: 28,5%.

### T18 · sob 19.12, 21:00 · B25 · N

| | |
|---|---|
| Teza na ekranie | „Dwie gminy, jedna nazwa:” / „przedszkola 173% i 20%” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `preschool-3-6`, gmina, 2025; progi 70 / 85 / 100 / 130 |
| Długość | 62 słowa, szacunek ok. 25 s (cel 23–27 s) |
| Skąd | brief 23 |
| Plik dla generatora | `rolki/14-21-12/T18-przedszkola.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-B25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Do przedszkoli w mieście Wysokie Mazowieckie chodzi sto siedemdziesiąt troje dzieci na każde sto, które tu mieszkają. | Wysokie Mazowieckie + Wysokie Mazowieckie | kółko: Wysokie Mazowieckie; etykiety: Wysokie Mazowieckie, Wysokie Mazowieckie | **173** dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, miasto Wysokie Mazowieckie |
| 2 | W gminie wiejskiej o tej samej nazwie tylko dwadzieścia na sto, najmniej w Polsce. | (bez zmian) | kółko: Wysokie Mazowieckie; etykiety: Wysokie Mazowieckie, Wysokie Mazowieckie | **20** dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, gmina wiejska Wysokie Mazowieckie |
| 3 | Najpewniej dzieci ze wsi chodzą do przedszkola w mieście i tam są liczone. | (bez zmian) | kółko: Wysokie Mazowieckie; etykiety: Wysokie Mazowieckie, Wysokie Mazowieckie | **20** dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, gmina wiejska Wysokie Mazowieckie |
| 4 | W typowej gminie to prawie dziewięćdziesiąt na sto. | Polska | etykiety: Wysokie Mazowieckie, Wysokie Mazowieckie | **20** dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, gmina wiejska Wysokie Mazowieckie |
| 5 | Rekord ma Podkowa Leśna pod Warszawą: ponad dwieście na sto. | Podkowa Leśna | kółko: Podkowa Leśna; etykiety: Podkowa Leśna | **211** dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, Podkowa Leśna |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Wysokie Mazowieckie
```
Wysokie Mazowieckie: w mieście 173 przedszkolaków na 100 dzieci, w gminie wiejskiej obok tylko 20.
Dane: GUS, BDL, 2025

#polska #ciekawostki #przedszkole #podlasie #dzieci
```
Tytuł na YouTube Shorts: **Dwie gminy, jedna nazwa: przedszkola 173% i 20%**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Ponad 100 wychodzi, gdy do przedszkoli w gminie chodzą też dzieci spoza niej. Drugie miejsce: Sejny, 186.

### T19 · nd 20.12, 13:00 · B15 · P1

| | |
|---|---|
| Teza na ekranie | „Tu jest prawie tyle” / „firm, co mieszkańców” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `regon-per-10k`, gmina, 2025; progi 800 / 1000 / 1300 / 2000 |
| Długość | 37 słów, szacunek ok. 15 s (cel 13–17 s) |
| Skąd | brief powtórka Rewal (06), przerobiona |
| Plik dla generatora | `rolki/14-21-12/T19-karpacz-firmy.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-B15-P` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W Karpaczu na dziesięć tysięcy mieszkańców przypada ponad dziewięć i pół tysiąca firm. | Karpacz | kółko: Karpacz; etykiety: Karpacz | **9518** firm na 10 tys. mieszkańców, Karpacz |
| 2 | Drugi jest Rewal nad morzem: ponad cztery i pół tysiąca. | Rewal | kółko: Rewal; etykiety: Karpacz, Rewal | **4591** firm na 10 tys. mieszkańców, gmina Rewal |
| 3 | Najpewniej to pensjonaty i kwatery, a w typowej gminie firm jest dziewięć razy mniej. | Polska | etykiety: Karpacz, Rewal | **4591** firm na 10 tys. mieszkańców, gmina Rewal |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Karpacz
```
Karpacz: ponad 9,5 tys. firm na 10 tys. mieszkańców, prawie tyle firm, co ludzi. Drugi jest Rewal.
Dane: GUS, BDL, 2025

#polska #ciekawostki #karpacz #rewal #firmy
```
Tytuł na YouTube Shorts: **Tu jest prawie tyle firm, co mieszkańców**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Warszawa ma 3209 firm na 10 tys. mieszkańców, typowa gmina 1017. Firma = każdy wpis w REGON, także jednoosobowa działalność i najem kwater.

**Sprawdź przed renderem:** Karpacz w 2002 r. miał w danych 1789, dziś 9518 (ponad 5 razy więcej). Sprawdź w BDL, czy to nie zmiana sposobu liczenia. Jeśli wygląda podejrzanie, rolka idzie o Rewalu (teza „Tu na dwie osoby / prawie jedna firma”) i bez Karpacza.

### T20 · nd 20.12, 17:30 · B25 · L

| | |
|---|---|
| Teza na ekranie | „Tu co drugi mieszkaniec” / „czyta w bibliotece” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `library-readers-per-1000`, gmina, 2025; progi 70 / 100 / 150 / 250 |
| Długość | 65 słów, szacunek ok. 26 s (cel 23–27 s) |
| Skąd | brief 10 |
| Plik dla generatora | `rolki/14-21-12/T20-sucha-biblioteki.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-B25-L` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W Suchej Beskidzkiej na tysiąc mieszkańców przypada ponad pięciuset czytelników bibliotek publicznych. | Sucha Beskidzka | kółko: Sucha Beskidzka; etykiety: Sucha Beskidzka | **507** czytelników bibliotek na 1000 mieszkańców, Sucha Beskidzka |
| 2 | To najwięcej w Małopolsce i drugi wynik w całej Polsce, choć Sucha to małe miasto. | (bez zmian) | kółko: Sucha Beskidzka; etykiety: Sucha Beskidzka | **507** czytelników bibliotek na 1000 mieszkańców, Sucha Beskidzka |
| 3 | W dwa tysiące drugim roku było ich tu nieco ponad trzystu na tysiąc osób. | (bez zmian) | kółko: Sucha Beskidzka; etykiety: Sucha Beskidzka | **317** czytelników na 1000 mieszkańców w 2002 roku, Sucha Beskidzka |
| 4 | W typowej gminie czytelników jest prawie pięć razy mniej, nieco ponad stu na tysiąc. | Polska | etykiety: Sucha Beskidzka | **507** czytelników bibliotek na 1000 mieszkańców, Sucha Beskidzka |
| 5 | Więcej ma tylko Krynica Morska nad Zalewem Wiślanym: pięćset sześćdziesiąt. | Krynica Morska | kółko: Krynica Morska; etykiety: Sucha Beskidzka, Krynica Morska | **560** czytelników na 1000 mieszkańców, Krynica Morska |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Sucha Beskidzka
```
Sucha Beskidzka: ponad 500 czytelników bibliotek na 1000 mieszkańców, najwięcej w Małopolsce.
Dane: GUS, BDL, 2025

#polska #ciekawostki #suchabeskidzka #biblioteka #małopolska
```
Tytuł na YouTube Shorts: **Tu co drugi mieszkaniec czyta w bibliotece**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Trzecia w Polsce jest Limanowa: 497 na 1000. Typowa gmina: 105.

**Sprawdź przed renderem:** Krynica Morska i jej czytelnicy pojawiają się też w środę (T08). To celowo inna rolka, ale jeśli ktoś to wytknie w komentarzach, zapisz w `uwagi`.

### T21 · nd 20.12, 21:00 · A15 · M

| | |
|---|---|
| Teza na ekranie | „Która gmina ma najwięcej” / „pieniędzy na osobę?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `income-per-capita`, gmina, 2025; progi 8000 / 9000 / 10500 / 13000 |
| Długość | 35 słów, szacunek ok. 16 s (cel 13–17 s); odpowiedź ok. 6. s |
| Skąd | brief 15 |
| Plik dla generatora | `rolki/14-21-12/T21-kleszczow-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-A15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Która gmina ma najwyższe dochody budżetu na mieszkańca? | Polska | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | Kleszczów w łódzkim: ponad trzydzieści pięć tysięcy złotych na każdego mieszkańca. | Kleszczów | kółko: Kleszczów; etykiety: Kleszczów | **35 169** zł dochodu budżetu na mieszkańca, gmina Kleszczów |
| 3 | Najpewniej to podatki od kopalni i elektrowni Bełchatów, a typowa gmina ma prawie cztery razy mniej. | Polska | etykiety: Kleszczów | **35 169** zł dochodu budżetu na mieszkańca, gmina Kleszczów |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Która gmina w Polsce ma najwięcej pieniędzy w budżecie na mieszkańca? Typowa ma niecałe 9 tys. zł.
Dane: GUS, BDL, 2025

#polska #ciekawostki #pieniądze #gminy #quiz
```
Tytuł na YouTube Shorts: **Która gmina ma najwięcej pieniędzy na osobę?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Kleszczów 35 169 zł, Krynica Morska 25 667 zł, Rewal 24 259 zł. Sąsiedni Bełchatów: 7796 zł.

### T22 · pn 21.12, 13:00 · B25 · L

| | |
|---|---|
| Teza na ekranie | „Tu połowa mieszkańców” / „ma 49 lat lub więcej” |
| Hook | B, teza z liczbą: liczba pod mapą od 0 s |
| Wskaźnik | `median-age`, gmina, 2025; progi 41 / 43 / 44 / 46 |
| Długość | 62 słowa, szacunek ok. 25 s (cel 23–27 s) |
| Skąd | brief 20 |
| Plik dla generatora | `rolki/14-21-12/T22-podkowa-wiek.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1300-B25-L` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W Podkowie Leśnej pod Warszawą połowa mieszkańców ma czterdzieści dziewięć lat albo więcej. | Podkowa Leśna | kółko: Podkowa Leśna; etykiety: Podkowa Leśna | **49** lat – mediana wieku, gmina Podkowa Leśna |
| 2 | To najwyższa mediana wieku w Polsce, typowa gmina ma czterdzieści trzy lata. | (bez zmian) | kółko: Podkowa Leśna; etykiety: Podkowa Leśna | **49** lat – mediana wieku, gmina Podkowa Leśna |
| 3 | W dwa tysiące trzecim roku seniorów było tu szesnaście procent. | (bez zmian) | kółko: Podkowa Leśna; etykiety: Podkowa Leśna; **nowy wskaźnik:** share-65plus | **16** % mieszkańców w wieku 65+, Podkowa Leśna, 2003 |
| 4 | Dziś to prawie dwadzieścia dziewięć procent. | (bez zmian) | kółko: Podkowa Leśna; etykiety: Podkowa Leśna | **29** % mieszkańców w wieku 65+, Podkowa Leśna, 2025 |
| 5 | Za to las zajmuje tu ponad trzy czwarte powierzchni, najwięcej na Mazowszu. | (bez zmian) | kółko: Podkowa Leśna; etykiety: Podkowa Leśna; **nowy wskaźnik:** forest-cover | **77** % powierzchni pod lasem, gmina Podkowa Leśna |
| 6 | Najmłodsza jest gmina Sierakowice na Kaszubach: trzydzieści dziewięć lat. | Sierakowice | kółko: Sierakowice; etykiety: Sierakowice; **nowy wskaźnik:** median-age | **39** lat – mediana wieku, gmina Sierakowice |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: Podkowa Leśna
```
Podkowa Leśna pod Warszawą: połowa mieszkańców ma 49 lat lub więcej, najwięcej w Polsce.
Dane: GUS, BDL, 2025

#polska #ciekawostki #podkowaleśna #mazowsze #demografia
```
Tytuł na YouTube Shorts: **Tu połowa mieszkańców ma 49 lat lub więcej**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Po Podkowie Leśnej (49) najstarsze są Konstancin-Jeziorna i Izabelin: po 47 lat.

**Sprawdź przed renderem:** Scena 6 zmienia wskaźnik i kamerę na sam koniec, więc rolka nie wraca do kadru z 0 s (brak zapętlenia). Jeśli wolisz zapętlenie, usuń scenę 6. Rolka ma wtedy ok. 22 s, czyli nadal mieści się w 23–27 s po dodaniu 1 s pauzy na końcu (`pauza: 1` w scenie 5).

### T23 · pn 21.12, 17:30 · A15 · N6

| | |
|---|---|
| Teza na ekranie | „Gdzie przybywa najwięcej” / „nowych mieszkańców?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `migration-balance`, gmina, 2025; progi -5 / -2 / 0 / 5 |
| Długość | 35 słów, szacunek ok. 16 s (cel 13–17 s); odpowiedź ok. 6. s |
| Skąd | nowy temat (bez briefu) |
| Plik dla generatora | `rolki/14-21-12/T23-migracje-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-1730-A15` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | Do której gminy w Polsce przeprowadza się najwięcej ludzi? | Polska | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 2 | Grabówka pod Białymstokiem: na tysiąc mieszkańców przybyło tu w rok czterdzieści jeden osób. | Grabówka | kółko: Grabówka; etykiety: Grabówka | **41,0** osób na plus na 1000 mieszkańców, gmina Grabówka |
| 3 | Druga jest Żabia Wola pod Warszawą, a z typowej gminy więcej osób wyjeżdża. | Żabia Wola | kółko: Żabia Wola; etykiety: Grabówka, Żabia Wola | **36,4** osób na plus na 1000 mieszkańców, gmina Żabia Wola |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
Do której gminy w Polsce przeprowadza się najwięcej ludzi? Zgadnij, zanim zobaczysz.
Dane: GUS, BDL, 2025

#polska #ciekawostki #przeprowadzka #demografia #quiz
```
Tytuł na YouTube Shorts: **Dokąd w Polsce przeprowadza się najwięcej ludzi?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Grabówka +41, Żabia Wola +36,4, Stargard +31,8 na 1000 mieszkańców. Typowa gmina: −1,8.

**Sprawdź przed renderem:** Grabówka ma w danych tylko rok 2025 (liczba mieszkańców też tylko z 2025), więc to najpewniej nowa gmina. Sprawdź w BDL. Jeśli wynik się nie potwierdzi, wersja zapasowa: scena 2 = Żabia Wola (+36,4, dane od 2003 r.), scena 3 = Stargard (+31,8) „Trzeci jest Stargard, a z typowej gminy więcej osób wyjeżdża.”

### T24 · pn 21.12, 21:00 · A25 · M

| | |
|---|---|
| Teza na ekranie | „Gdzie w Polsce buduje się” / „najwięcej mieszkań?” |
| Hook | A, pytanie-quiz: mapa bez kolorów, odpowiedź po odliczaniu |
| Wskaźnik | `dwellings-per-1000`, gmina, 2025; progi 2 / 4 / 6 / 10 |
| Długość | 57 słów, szacunek ok. 25 s (cel 23–27 s); odpowiedź ok. 9. s |
| Skąd | brief kontynuacja albo 16 jako quiz |
| Plik dla generatora | `rolki/14-21-12/T24-lesznowola-quiz.json` |
| Kolumna `test` w `wyniki.csv` | `T1-2100-A25` |

| # | Lektor | Kamera | Na mapie | Liczba pod mapą |
|---|---|---|---|---|
| 1 | W której gminie buduje się najwięcej nowych mieszkań na mieszkańca? | Polska | zagadka (bez kolorów i liczb, odliczanie) | – |
| 2 | Zatrzymaj film i wpisz swój typ. | (bez zmian) | zagadka (bez kolorów i liczb, odliczanie); pauza 2 s | – |
| 3 | Lesznowola pod Warszawą: trzydzieści sześć nowych mieszkań rocznie na tysiąc mieszkańców. | Lesznowola | kółko: Lesznowola; etykiety: Lesznowola | **36** nowych mieszkań na 1000 mieszkańców, Lesznowola |
| 4 | Druga jest Choroszcz pod Białymstokiem: trzydzieści jeden. | Choroszcz | kółko: Choroszcz; etykiety: Lesznowola, Choroszcz | **31** nowych mieszkań na 1000 mieszkańców, Choroszcz |
| 5 | W typowej gminie to niecałe trzy, prawie trzynaście razy mniej. | Polska | etykiety: Lesznowola, Choroszcz | **31** nowych mieszkań na 1000 mieszkańców, Choroszcz |
| 6 | Lesznowola jest też jedną z najmłodszych gmin: seniorów jest tu niecałe jedenaście procent. | Lesznowola | kółko: Lesznowola; etykiety: Lesznowola; **nowy wskaźnik:** share-65plus | **11** % mieszkańców w wieku 65+, Lesznowola |

**Opis (TikTok i YouTube Shorts)**, lokalizacja: brak
```
W której gminie w Polsce buduje się najwięcej nowych mieszkań na mieszkańca? Typowa: niecałe 3 na 1000.
Dane: GUS, BDL, 2025

#polska #ciekawostki #mieszkania #nieruchomości #quiz
```
Tytuł na YouTube Shorts: **Gdzie w Polsce buduje się najwięcej mieszkań?**

Gotowa odpowiedź na komentarz (gdy ktoś zapyta o więcej): Lesznowola 36,1, Choroszcz 31, Grabówka 28,7 nowych mieszkań na 1000 mieszkańców. Warszawa: 10,6.

**Sprawdź przed renderem:** Zostaje, jeśli do 20.12 żadna rolka nie przekroczy 3× mediany wyświetleń. Inaczej w tym miejscu idzie kontynuacja przeboju, w tej samej formie A25 (`TESTY.md` §5).
