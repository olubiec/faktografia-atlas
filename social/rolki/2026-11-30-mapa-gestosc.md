# Rolka pon 30.11.2026: gęstość zaludnienia – **WZORZEC formatu** (ROLKI.md §6.11)

Publikacja: pon 30.11 ok. 20:00–20:10 (TikTok i IG), plik `rolka-bez-podkladu.mp4`.

Wersja z **mapą jako osią**: mapa jest w centrum przez większość czasu, luźno, bez okienek i kart; wartości, obrysy i kółka są etykietami bezpośrednio na mapie, a kamera płynnie najeżdża (Polska → województwa → powiaty → Warszawa → Bieszczady). Przy tabeli i wykresach mapa zmniejsza się (bez przygaszania), a tabela i wykresy są rysowane luźno, bez tła karty. **53,1 s**, 15 zdań lektora (każde to osobny klip ElevenLabs „Faktografia lektor v2”, `eleven_v3`), podkład „Mapa” bez sygnałów (−20 dB), bez napisów-transkrypcji na wideo. Na ekranie od pierwszej klatki: „Gęstość zaludnienia. Osoby na km²” i mapa województw z kolorami i legendą (bez pytania otwierającego). Finał: prawdziwa strona faktografia.eu na cały ekran, wjeżdża z dołu i dwa razy się przewija, bez napisów i stopki. Wejście: `2026-11-30-mapa-gestosc.json`. Pliki: `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/` (`rolka.mp4`, `lektor.mp3`, `napisy.srt` jako osobny plik, `okladka.png`).
Liczby: `public/data`, rok 2025, osób na km². Średnia Polski ≈ 119 (118,9). Powiaty (314) osobno od miast (66).

## Zasada zgrania
- Jednostka „osób na km²” pada w głosie tylko raz (średnia); przy śląskim i medianie jednostka jest na ekranie, w głosie jej nie powtarzamy. Mapa pomniejszona (0,85), liczba, legenda i źródło rozsunięte pod mapą.
- Element wchodzi 0,12 s po początku słowa, którym lektor o nim mówi, nigdy przed; najwyżej 2 nowe elementy na zdanie. Zmiana sceny i ruch kamery dopiero po końcu zdania. Skrypt kontrolny: 26 elementów, opóźnienie 0,12 s.
- Czasy słów w zdaniu są szacowane z długości klipu i pauz; granice zdań są dokładne.
- Logo 128 px w stałym miejscu (x 60, y 232) na wszystkich scenach. „GUS” na ekranie tylko na dolnym pasku; w głosie nie ma „Dane: GUS.” (zgodnie z ostatnią decyzją); ostatnie zdanie to tylko zaproszenie.

## Skrypt lektora i plan kadrów
| Zdanie | Mapa | Liczba luźno na dole |
|---|---|---|
| W Polsce średnia gęstość zaludnienia to sto dziewiętnaście osób na kilometr kwadratowy. | 4,2 | — | liczba 119 (średnia w Polsce) luźno przy mapie |
| W województwie śląskim najgęściej: trzysta czterdzieści sześć. | 10,6 | najazd na śląskie: wartości województw na mapie, obrys i „346” | — |
| A w województwie warmińsko-mazurskim najrzadziej: pięćdziesiąt pięć. | 17,0 | najazd na warmińsko-mazurskie: obrys i „55” | — |
| Połowa powiatów ma mniej niż osiemdziesiąt siedem. | 22,0 | odjazd, kartogram powiatów | liczba 87 (mediana powiatu) |
| W siedemdziesięciu trzech powiatach mieszka mniej niż pięćdziesiąt osób. | 26,0 | obrys 73 powiatów (bez przyciemniania) | liczba 73 |
| Najwięcej ich w województwach warmińsko-mazurskim, podlaskim i zachodniopomorskim. | 30,6 | obrysy trzech województw z liczbami 14, 12, 11 | — |
| Najgęściej w Warszawie: ponad trzy tysiące sześćset osób. | 36,9 | najazd na Warszawę: kółko, nazwa, „3 609” | — |
| To trzydzieści razy więcej niż średnia. | 41,3 | „30× średnia” | — |
| Najrzadziej w powiecie bieszczadzkim: osiemnaście osób. | 44,4 | najazd na powiat bieszczadzki: kółko, nazwa, „18” | — |
| Ponad dwieście razy mniej niż w Warszawie. | 48,1 | odjazd: kółka 5 + 5 powiatów ziemskich (bez Warszawy, była w poprzedniej scenie) | lista najrzadszych i najgęstszych, „ponad 200× mniej niż w Warszawie” |
| Gęsto to zwykle więcej firm i mniej bezrobocia. | 51,4 | mapa zmniejszona, kółka Warszawy i bieszczadzkiego | tabela: mieszkańcy, firmy na 10 tys., bezrobocie |
| Od dwa tysiące drugiego roku Warszawa gęstnieje, a powiat bieszczadzki się wyludnia. | 55,4 | j.w. | wykres gęstości 2002–2025 (2002 = 100) |
| W powiatach poza miastami im gęściej, tym zwykle więcej osób się wprowadza. | 61,6 | j.w. | wykres zależności: gęstość a saldo migracji |
| Sprawdź swoje miejsce na faktografia.eu. | 65,4 | strona faktografia.eu na cały ekran, wjazd z dołu, dwa scrolle | zaproszenie głosem, bez napisu |

(kolumny: zdanie | co dzieje się z mapą od początku zdania | liczba lub zestawienie luźno pod mapą; starty zdań w sekundach: m02 0.0, m03 5.1, m04 10.4, n04 14.5, n05 17.8, m06 21.4, n07 26.4, n08 30.0, n09 32.6, n10 35.7, n11 38.4, n12 41.7, n13 46.7, n15 50.1; długość 53,1 s, głos „Faktografia lektor v2” (eleven_v3, bez tagów))

## Co sprawdzono na danych (`public/data/values`)
- Średnia Polski 118,9 (119). Warszawa 3 609,3, czyli 30,4 razy średnia (30×). Powiat bieszczadzki 17,7 (18), 204 razy mniej niż Warszawa (ponad 200×).
- 73 powiaty poniżej 50 osób na km²; rozkład: warmińsko-mazurskie 14, podlaskie 12, zachodniopomorskie 11 (razem 37).
- Mediana wszystkich 380 powiatów: 87,1 (87); samych 314 ziemskich 73,85 (74). Śląskie 345,5 (346), warmińsko-mazurskie 55,4 (55).
- Gęstość a bezrobocie: ρ Spearmana −0,53 (380 jednostek), gęstość a liczba firm na 10 tys.: +0,49; gęstość a saldo migracji: +0,55 w 314 powiatach ziemskich (z miastami 380: +0,32, same miasta −0,07, więc zdanie ogranicza się do powiatów poza miastami; saldo za 2025). Warszawa 2002–2025: 3 266 → 3 609, powiat bieszczadzki 19,6 → 17,7.

## Metodologia (uwagi)
- Warszawa (3 609) jest najgęstsza ze wszystkich 380 powiatów, więc „najgęściej w Warszawie” jest prawdą; kolejne to Świętochłowice 3 355, Chorzów 2 954, Białystok 2 832, Kraków 2 498. To miasto na prawach powiatu; na mapie z rankingiem 5 + 5 nie jest zaznaczone (rząd wielkości pokazuje poprzednia scena i zdanie „ponad 200× mniej niż w Warszawie”).
- Rankingi 5 + 5 pod mapą dotyczą powiatów ziemskich (bez 66 miast), podpisane na ekranie. Najrzadszych pięć to same powiaty ziemskie.
- Ponad 200× mniej: 3 609,3 / 17,7 = 204 (miasto vs powiat ziemski, oba to powiaty w danych GUS).
- Korelacje to Spearman, zależność, nie przyczyna.

## Opis
- **TikTok:** Średnio 119 osób na km², ale od 18 w powiecie bieszczadzkim do ponad 3,6 tys. w Warszawie. Gdzie gęściej, zwykle więcej osób się wprowadza. Źródło: GUS, BDL, 2025. Sprawdź swoje miejsce na faktografia.eu. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.
- Wersja do dodania muzyki w aplikacji: `rolka-bez-podkladu.mp4` (sam lektor, bez podkładu); dźwięk z biblioteki TikToka/IG dodaje się w aplikacji cicho (ok. 5–10%), utwór instrumentalny.

## Okładka (PNG 1080×1920)
Logo 128 px, tytuł „Gęstość zaludnienia”, „3 609” z czerwonym kółkiem („osób na km² w Warszawie”, „średnia w Polsce: 119”), mapa gęstości powiatów.

## Kontrola
- [x] Mapa w centrum, najazdy kamery po końcu zdań · [x] wartości jako etykiety na mapie, tabela i wykresy luźno · [x] logo 128 px stałe · [x] brak transkrypcji na wideo · [x] brak sygnałów · [x] średnia 119 przy liczbach · [x] „GUS” na ekranie tylko na pasku · [x] zakazane słowa sprawdzone wyszukiwaniem
- [x] Odsłuchana wymowa (województwie warmińsko-mazurskim, bieszczadzkim) · [ ] obejrzeć na telefonie bez dźwięku
