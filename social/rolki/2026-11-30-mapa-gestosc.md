# Rolka pon 30.11.2026: gęstość zaludnienia (TikTok 19:30, IG rolka 18:00)

Szablon: rolka z mapą i analizą, bez etykiety serii na tytule (ROLKI.md §6.1, §10), **166 s** (długość wynika z treści; 33 zdania, każde to osobna myśl i osobny klip głosu), podkład „Mapa” bez sygnałów, motyw jasny. Wejście: `2026-11-30-mapa-gestosc.json`. Gotowe pliki: `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/` (`rolka.mp4`, `lektor.mp3`, `napisy.srt`, `okladka.png`).
Liczby: `public/data`, rok 2025, osób na km². Średnia Polski ≈ 119 (118,9). Powiaty (314) osobno od miast (66); w głosie i na ekranie tylko „powiaty” i „miasta”.

## Zasada zgrania (ROLKI.md §6.10)
- Każde zdanie lektora to osobny klip ElevenLabs („Faktografia lektor”, eleven_v4, jeden klip na zdanie lub dwa bliskie). Klipy sklejone z przerwą 0,55 s; tam, gdzie scena musi postać 2 s po ostatnim elemencie, przerwa jest dłuższa (do 1,9 s).
- Źródłem czasu animacji są starty zdań (`starts.json`, z `ffprobe`) i czasy słów w zdaniu. Element wchodzi 0,12 s po początku swojego słowa, nigdy przed nim. Skrypt kontrolny potwierdził: opóźnienie 0–0,3 s, najwyżej 2 nowe elementy na zdanie, scena zmienia się po końcu zdania i stoi co najmniej 2 s po ostatnim elemencie, napis nie wyprzedza głosu, brak słów zakazanych.
- Nagłówek sceny i etykiety wierszy tabeli to rusztowanie: wchodzą z początkiem zdania, w którym o nich mowa.
- Układ: jedna lewa krawędź x = 60, szerokość 900, treść w y 220–1230 (pod nią napis, y 1254–1420), pasek „Źródło: GUS, BDL, 2025” y 1440–1500. Tytuł i plansza końcowa wyśrodkowane. Napis nie pokazuje się na planszy końcowej.

## Skrypt lektora i plan scen (czasy startu zdania, s)
| Zdanie | Czas | Scena | Co wchodzi razem z głosem |
|---|---|---|---|
| Średnio w Polsce mieszka prawie sto dwadzieścia osób na kilometr kwadratowy. | 0,0 | tytuł | tytuł i logo 128 px od pierwszej klatki; karta „≈ 119” przy „sto” |
| Tak wygląda to w województwach. Im ciemniej, tym gęściej. | 5,4 | mapa 16 województw | mapa przy „województwach”, legenda przy „ciemniej” |
| Najgęściej jest w śląskim: prawie trzysta pięćdziesiąt osób na kilometr. | 10,5 | ranking województw | wiersz śląskie, potem liczba 346 |
| Dalej są małopolskie i mazowieckie. | 15,8 | ranking | dwa wiersze (226, 155) |
| Najrzadziej jest w warmińsko-mazurskim i podlaskim: około pięćdziesięciu pięciu osób. | 19,1 | ranking | dwa wiersze (55, 56) |
| Średnia w Polsce to sto dwadzieścia. | 25,4 | ranking | linia średniej 119 |
| Śląskie ma prawie trzy razy więcej, a warmińsko-mazurskie mniej niż połowę. | 28,5 | ranking | znaczniki „prawie 3× średnia” i „< ½ średniej” |
| Teraz powiaty i miasta. | 35,5 | mapa powiatów | mapa 380 jednostek, legenda |
| W siedemdziesięciu trzech powiatach mieszka mniej niż pięćdziesiąt osób na kilometr. | 38,0 | mapa powiatów | obrys 73 powiatów (mapa bez przyciemniania), licznik 73 ze średnią 119 |
| Najwięcej takich powiatów jest w warmińsko-mazurskim: czternaście. | 43,4 | gdzie leżą | lista, wiersz 14 |
| Potem w podlaskim i zachodniopomorskim. | 48,5 | gdzie leżą | wiersze 12 i 11 |
| Najrzadziej zaludniony jest powiat bieszczadzki. | 52,5 | ranking powiatów | wiersz 17,7, kółko na mapie |
| Dalej są powiaty sejneński i hajnowski. | 55,9 | ranking powiatów | wiersze 21,3 i 23,2 |
| To prawie siedem razy mniej niż średnia. | 59,6 | ranking powiatów | znacznik „7×”, linia średniej 119 |
| Najgęściej jest w powiecie pruszkowskim: ponad siedemset czterdzieści osób. | 62,7 | ranking powiatów | wiersz 741 |
| Za nim są powiaty wodzisławski i mikołowski. | 68,2 | ranking powiatów | wiersze 517 i 429 |
| To ponad sześć razy więcej niż średnia. | 72,1 | ranking powiatów | znacznik „6×” |
| Miasta liczymy osobno. Rekord ma Warszawa: ponad trzy tysiące sześćset osób na kilometr. | 75,3 | miasta | karta Warszawa 3 609 ze średnią 119, słupek |
| To trzydzieści razy więcej niż średnia. | 82,1 | miasta | słupek średniej, znacznik „30×” |
| Porównajmy powiaty gęstsze z rzadszymi. | 86,5 | tabela | kolumny „gęstsze” (mediana 158) i „rzadsze” (mediana 39) |
| W gęstszych ludności przybyło ponad dwa procent, w rzadszych ubyło ponad osiem. | 90,0 | tabela | +2,5% i −8,3% (2015–2025, łącznie w grupie) |
| W całej Polsce ubyło prawie trzy procent. | 96,1 | tabela | Polska −2,9% |
| W gęstszych więcej osób się wprowadza, niż wyprowadza. W rzadszych jest odwrotnie. | 99,6 | tabela | saldo migracji +0,2 i −3,4 (mediana na 1000 osób) |
| Takie gęstsze powiaty leżą głównie wokół dużych miast i na Śląsku. | 107,0 | mapa gęstszych | obrys 79 powiatów (górna ćwiartka, od 112 os./km²), podpis Śląsk |
| Od roku dwa tysiące drugiego gęstość w Polsce lekko spada: ze stu dwudziestu dwóch do stu dziewiętnastu. | 113,6 | zmiana w czasie | linia Polska, wartości 122 i 119 |
| Najmocniej w śląskim: z blisko czterystu do prawie trzystu pięćdziesięciu. | 121,5 | zmiana w czasie | linia śląskie, wartości 384 i 346 |
| Najwięcej powiatów, sto trzydzieści dziewięć, ma od pięćdziesięciu do stu osób na kilometr. | 128,1 | rozkład | słupek 139 |
| Siedemdziesiąt trzy mają mniej, a siedemdziesiąt dziewięć od stu do dwustu. | 134,6 | rozkład | słupki 73 i 79 |
| Ponad dwieście osób ma tylko dwadzieścia trzy powiaty. | 140,5 | rozkład | słupek 23 |
| Zestawmy gęstość z saldem migracji: każdy punkt to jeden powiat. | 144,8 | zależność | osie, potem 314 punktów |
| Tam, gdzie gęściej, zwykle więcej osób się wprowadza. To zależność, a nie przyczyna. | 150,5 | zależność | linia trendu (ρ Spearmana ≈ 0,55), uwaga „zależność, nie przyczyna” |
| Dane: GUS. | 156,9 | plansza końcowa | logo 128 px, mapa województw |
| Sprawdź swoje miejsce lub swoją gminę na faktografia.eu. | 159,0 | plansza końcowa | zaproszenie i adres; na planszy nie ma słowa „GUS” |

Odsłuchać: „bieszczadzki”, „sejneński”, „hajnowski”, „warmińsko-mazurskim”, „zachodniopomorskim”, „wodzisławski”, „mikołowski”. Nie zrobiono: porównania ze światem (brak źródła w repo), ciekawostki „obok”, rankingu powiatów w pełnych dziesiątkach (3 + 3 wiersze).

## Opis
- **TikTok:** Średnio 119 osób na km², ale od 18 w powiecie bieszczadzkim do ponad 3,6 tys. w Warszawie. Gdzie gęściej, zwykle więcej osób się wprowadza. Źródło: GUS, BDL, 2025. Napisz swoją gminę – odpowiem filmem. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.
- Dodatkowo (do opisu, nie do głosu): powiaty z gęstością poniżej 50 osób zajmują ok. 30% powierzchni kraju, mieszka w nich ok. 9% ludności.

## Okładka (PNG 1080×1920)
Logo 128 px (x 60, y 240), tytuł „Gęstość zaludnienia”, „119” z czerwonym kółkiem i „osób na km² średnio w Polsce”, pod spodem „od 17 w powiecie bieszczadzkim do 3 609 w Warszawie”, mapa województw. Wszystko wyrównane do lewej.

## Kontrola (ROLKI.md §12)
- [x] Pierwsza klatka czytelna bez ruchu · [x] logo 128 px na tytule, planszy końcowej i okładce · [x] brak sygnałów dźwiękowych · [x] średnia 119 przy liczbach · [x] ≥ 5 klocków (mapa województw, rankingi, grupa 73 z obrysem, wykres w czasie, rozkład, zależność z drugim wskaźnikiem)
- [x] „GUS” na ekranie tylko na pasku, słychać w „Dane: GUS.” · [x] plansza końcowa bez „GUS” · [x] bez zakazanych słów z ZASADY.md §1 (sprawdzone wyszukiwaniem) · [x] zgranie z głosem sprawdzone skryptem
- [ ] Odsłuchać wymowę nazw · [ ] obejrzeć na telefonie bez dźwięku
