# Tematy

> **Bank tematów (liczby sprawdzone w `public/data`, rok 2025).** Przed użyciem sprawdź w [`../MATERIALY.md`](../MATERIALY.md), czy temat już był. Gdy coś tu przeczy [`../ZASADY.md`](../ZASADY.md) – obowiązuje `ZASADY.md`.

## 1. Jak dobieramy temat
Osie tematów i serie są w [`../ZASADY.md`](../ZASADY.md) §1 i §5. Dwa filmy pod rząd nie powinny być o tym samym zjawisku. Jeden wskaźnik daje kilka filmów: rekord, przeciwieństwo rekordu, zmianę w czasie i zagadkę.

## 2. Bank tematów – sprawdzony na danych
Liczby z `public/data/values/*.json`, **dane za 2025** (GUS, BDL), stan pobrania z października 2026. Przed publikacją i tak sprawdź jeszcze raz w BDL (zasada: liczba w tezie = liczba w danych). „Mediana” = mediana wśród jednostek danego poziomu.

**Gotowe (dane są u nas):**

| # | Film w `MATERIALY.md` | Teza na ekranie (robocza) | Liczby, które ją niosą | Wskaźnik | Twist / uwaga |
|---|---|---|---|---|---|
| 1 | 01, N22 | „Tu 4 osoby na km². W Ząbkach ponad 4 tysiące” | Lutowiska 4,0; Ząbki 4157,9 (Warszawa 3609) | `density`, gminy | Twist: najgęściej nie jest w Warszawie |
| 2 | 07 ❓, N27 ❓ | „Najwyższe pensje w Polsce. I to nie Warszawa” | powiat lubiński 14 874 zł; Warszawa 11 678 zł; mediana powiatów 8 099 zł | `avg-wage`, powiaty | Najpewniej miedź (KGHM) – podać jako hipotezę lub ze źródłem. Uwaga: GUS liczy tu płace w firmach powyżej 9 osób – napisać w opisie |
| 3 | N24 ❓, P02 | „Ta gmina ma w budżecie 4 razy więcej na mieszkańca niż typowa” | Kleszczów 35 169 zł; mediana gmin 8 962 zł | `income-per-capita` (dochody budżetu gminy), gminy | Elektrownia Bełchatów (podatki) – twist ze źródłem. Drugie: Krynica Morska 25 667 zł |
| 4 | N11, P21 | „Młodzi uciekają ze wsi? Do 570 gmin wiejskich ludzie się wprowadzają” | 570 z 1459 gmin wiejskich ma dodatnie saldo migracji; rekord Grabówka +41 na 1000 | `migration-balance`, gminy | Prawie wszystkie wokół dużych miast – „wieś” to dziś przedmieścia |
| 5 | N15 | „Tu co trzeci mieszkaniec jest seniorem. Tam co dziesiąty” | Dubicze Cerkiewne 36,2%; Kleszczewo 9,7% osób 65+ | `share-65plus`, gminy | – |
| 6 | P09 | „Rodzi się mniej dzieci niż umiera ludzi. Prawie wszędzie” | dodatni przyrost tylko w 9 z 380 powiatów | `natural-increase`, powiaty | Twist: 3 z 9 to Małopolska (limanowski, nowosądecki, wielicki), reszta to okolice dużych miast |
| 7 | N13 | „Jedyny powiat, gdzie aut jest więcej niż ludzi” | powiat warszawski zachodni 1020 na 1000 mieszk.; mediana 654 | `cars-per-1000`, powiaty | **Artefakt rejestracji** (firmy, leasing) – to jest twist, nie ukrywamy. Hipotezę oznaczyć |
| 8 | **wolny** | „Bezrobocie to problem wschodu? Rekord jest na Mazowszu” | powiat szydłowiecki 22,1%; poznański 1,2% (18 razy mniej) | `unemployment-rate`, powiaty | Szydłowiec ok. 120 km od Warszawy, to samo województwo co najbogatszy powiat |
| 9 | **wolny** | „Zgadnij, które miasto buduje najwięcej mieszkań na osobę” | Rzeszów 15,6 na 1000 mieszk.; Warszawa 10,6; mediana 3,6 | `dwellings-per-1000`, powiaty | Odpowiedź w ok. 3. s. Wśród gmin rekord Lesznowola 36,1 |
| 10 | N12 | „Najmniejsze miasto w Polsce ma 1127 mieszkańców” | Krynica Morska 1127 | `population`, gminy | Twist: to samo miasto ma rekord czytelników bibliotek (560 na 1000) i drugi najwyższy budżet gminy na mieszkańca – turystyka (hipoteza) |
| 11 | **wolny** | „Polska się wyludnia? Pod Wrocławiem przybyło 45% ludzi” | powiat wrocławski +45% (2015–2025); rośnie tylko 54 z 380 powiatów | `population`, powiaty | – |
| 12 | **wolny** | „Wieś, w której mieszka więcej ludzi niż w 217 miastach” | gmina wiejska Długołęka 45 826; większa niż 217 z 302 gmin miejskich | `population`, gminy | Rodzaj gminy z 7. cyfry TERYT (2 = wiejska) |
| 13 | 04 ❓, N14 ❓ | quiz „Gdzie więcej mieszkań: Kraków czy Wrocław?” | czytelnicy bibliotek 326 vs 215 na 1000; saldo migracji 7,2 vs 1,2; pensja 11 404 vs 10 148 zł; mieszkania 9,8 vs 11,4; mediana wieku 40 vs 40 | różne, powiaty | Do quizów bierzemy jedną liczbę z zaskakującą odpowiedzią, bez punktacji. Wolne pytanie: Gdańsk–Gdynia (seniorzy) |
| 14 | N20 ❓ | „Tu na jednego mieszkańca przypadają 82 noclegi turystów” | powiat kołobrzeski 81 630 na 1000 mieszk.; mediana 875 | `tourist-nights-per-1000`, powiaty | Drugi: tatrzański 63 739 |
| 15 | P05 | „Najszybciej wyludniają się nie śląskie miasta. Tylko kurorty” | Hel −24,5%, Łeba −21,7%, Duszniki-Zdrój −21,1%, Szklarska Poręba −19,0% (2015–2025, gminy miejskie) | `population`, gminy | Najpewniej meldunek: mieszkania wakacyjne zamiast stałych mieszkańców – hipoteza. Wśród 66 miast-powiatów rekord to Sopot (−16,2%) |
| 16 | N23 ❓, P19 | „Granicę zaborów widać w kanalizacji?” | kanalizacja: pomorskie 85,2% vs lubelskie 55,5% | `sewerage-share`, powiaty/gminy | **Robimy tylko, jeśli mapa gmin naprawdę pokazuje dawną granicę.** Przyczyna – hipoteza |
| 17 | 05, N25 | „Gmina, w której 88% to las” | Cisna 88,4%; Białowieża 87,9% | `forest-cover`, gminy | Nie zestawiać z „gminami bez lasu”: tam brakuje danych, to nie 0% (błąd filmu N29) |

**Do sprawdzenia przed użyciem:** natural-increase dla gminy Ogrodzieniec (−34 na 1000) wygląda na skutek jednej instytucji (np. DPS) – nie używać jako rekordu bez wyjaśnienia. Ta sama ostrożność przy rekordach małych gmin (mała liczba ludzi = duże wahania) i przy powierzchni mieszkań w kurortach (Dziwnów 97 m²/os. – mieszkania wakacyjne).

## 3. Tematy wymagające nowych danych
Tych wskaźników nie ma w `public/data`. Liczby z BDL wpisujemy ręcznie tylko do opisu wewnętrznego briefu; do filmu idą dopiero po dodaniu wskaźnika robotem (osobne zadanie w repo).

| Teza robocza | Potrzebne dane (BDL) | Filar |
|---|---|---|
| „Ile pensji potrzebujesz na 50 m² w swoim mieście” | ceny 1 m² lokali mieszkalnych (powiaty) | Kasa |
| „Gdzie emeryt dostaje najwięcej?” | przeciętna emerytura (ZUS/GUS, województwa) | Kasa |
| „Miasto, w którym na 100 mężczyzn przypada [X] kobiet” | współczynnik feminizacji (gminy) | Rekordy |
| „Rozwody na wschodzie i zachodzie Polski – jak bardzo się różnią?” | rozwody na 1000 ludności (powiaty) | Polska podzielona |
| „Urodzeni w [województwo] statystycznie dożyją [X] lat” | przeciętne dalsze trwanie życia (województwa) | Kasa / Ty w danych |
| „Gdzie ludzie najczęściej biorą ślub przed 25. rokiem życia” | małżeństwa wg wieku (województwa/powiaty) | Polska podzielona |

## 4. Gdzie szukać nowych tez
- **Kontrast w jednym województwie** (najwyższa i najniższa wartość obok siebie, np. dochody budżetu) – zawsze lepszy niż „całe województwo”.
- **Ten sam rekordzista w dwóch wskaźnikach** (Krynica Morska, Sopot, Kleszczów, Hel) – gotowy twist.
- **Odwrotnie niż trend kraju** (rośnie, gdy wszędzie spada).
- **Kalendarz GUS** (`public/data/calendar.json`) – nowe dane = świeży temat w dniu publikacji.
- **Komentarze widzów** – każdy komentarz z nazwą miejsca zapisujemy jako kandydata do serii „Jedno miejsce”.

## 5. Uwagi o danych
- **Brak danych to nie zero.** Gmina bez wartości wypada z filmu.
- **Gdańsk i Gdynia:** gęstość i lesistość w 2025 spadają skokowo (Gdańsk 1 765 → 717 os./km², lesistość 17,5 → 6,6%) – pewnie zmiana powierzchni w BDL. Nie używać w filmie o gęstości, dopóki ktoś tego nie sprawdzi.
- **Saldo migracji 2015 = 0 we wszystkich gminach** – luka w danych, roku 2015 nie używamy dla tego wskaźnika.
- **Mediana wieku:** używamy roku 2025 (2026 różni się na dole listy).
- **Grabówka** (saldo migracji +41 na 1000) – dane od 2021, sprawdzić, od kiedy gmina istnieje.
- **Ogrodzieniec** (przyrost naturalny −34,3 na 1000 w 2025) – podejrzanie dużo, możliwy artefakt rejestru (np. dom opieki).
