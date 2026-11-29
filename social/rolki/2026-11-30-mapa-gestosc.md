# Rolka pon 30.11.2026: gęstość zaludnienia (TikTok 19:30, IG rolka 18:00)

Wersja z **mapą jako osią**: mapa powiatów i województw jest głównym kadrem przez cały film i płynnie najeżdża (Polska → województwa → powiaty → Warszawa → Bieszczady), zestawienia są panelem w dolnej części kadra. **62,1 s**, 15 zdań lektora (każde to osobny klip ElevenLabs „Faktografia lektor”, `eleven_v4`), podkład „Mapa” bez sygnałów (−20 dB), bez napisów-transkrypcji na wideo. Wejście: `2026-11-30-mapa-gestosc.json`. Pliki: `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/` (`rolka.mp4`, `lektor.mp3`, `napisy.srt` jako osobny plik, `okladka.png`).
Liczby: `public/data`, rok 2025, osób na km². Średnia Polski ≈ 119 (118,9). Powiaty (314) osobno od miast (66).

## Zasada zgrania
- Element wchodzi 0,12 s po początku słowa, którym lektor o nim mówi, nigdy przed; najwyżej 2 nowe elementy na zdanie. Zmiana sceny i ruch kamery dopiero po końcu zdania (kamera najeżdża w przerwie, przed następnym zdaniem). Skrypt kontrolny: 25 elementów, opóźnienie 0,12 s.
- Czasy słów w zdaniu są szacowane z długości klipu i pauz; granice zdań są dokładne.
- Układ: lewa krawędź x = 60, szerokość 900. Logo 128 px w stałym miejscu (x 60, y 232) na wszystkich scenach. „GUS” na ekranie tylko na dolnym pasku; plansza końcowa bez „GUS”.

## Skrypt lektora i plan kadrów (start zdania, s)
| Zdanie | Czas | Mapa (u góry) | Panel (dół) |
|---|---|---|---|
| W Polsce średnia wynosi sto dziewiętnaście osób na kilometr kwadratowy. | 0,0 | kontur Polski rysuje się, kartogram powiatów 5 klas i legenda | karta „średnia 119 osób na km²” |
| Najgęściej jest w śląskim: trzysta czterdzieści sześć osób. | 5,2 | najazd na śląskie, obrys, karta 346 | ranking 16 województw ze średnią 119 |
| Najrzadziej w warmińsko-mazurskim: pięćdziesiąt pięć. | 9,6 | najazd na warmińsko-mazurskie, karta 55 | 16. wiersz rankingu |
| Połowa powiatów ma mniej niż siedemdziesiąt cztery osoby. | 13,7 | odjazd, kartogram powiatów | karta: mediana powiatu 74, średnia 119 |
| W siedemdziesięciu trzech powiatach mieszka mniej niż pięćdziesiąt osób. | 17,8 | obrys 73 powiatów (bez przyciemniania) | licznik 73 |
| Gdzie? Głównie Warmia i Mazury, Podlasie i Pomorze Zachodnie. | 22,3 | — | lista 14, 12, 11 |
| Najgęściej w Warszawie: ponad trzy tysiące sześćset osób. | 27,7 | najazd na Warszawę, obrys i kółko | karta 3 609, słupek |
| To trzydzieści razy więcej niż średnia. | 32,2 | — | słupek średniej 119, znacznik „30×” |
| Najrzadziej w powiecie bieszczadzkim: osiemnaście osób. | 35,2 | odjazd, najazd na Bieszczady, kółko, karta 18 | ranking powiatów 5 + 5 ze średnią |
| Ponad dwieście razy mniej niż w Warszawie. | 38,9 | — | znacznik „ponad 200× mniej niż w Warszawie” |
| Gęsto to zwykle więcej firm i mniej bezrobocia. | 42,2 | podgląd Polski z kółkami Warszawy i bieszczadzkiego | tabela: mieszkańcy, firmy na 10 tys. (3 209 / 1 368), bezrobocie (1,5% / 16%) |
| Od dwa tysiące drugiego roku Warszawa gęstnieje, a powiat bieszczadzki się wyludnia. | 46,2 | podgląd | wykres: gęstość 2002 = 100 (Warszawa 3 266 → 3 609, bieszczadzki 20 → 18) |
| Im gęściej, tym zwykle więcej osób się wprowadza. | 52,4 | podgląd | wykres zależności: gęstość a saldo migracji, 314 powiatów |
| Dane: GUS. | 56,3 | mapa województw | — |
| Sprawdź swoje miejsce na faktografia.eu. | 58,2 | mapa województw | zaproszenie i adres |

## Co sprawdzono na danych (`public/data/values`)
- Średnia Polski 118,9 (119). Warszawa 3 609,3, czyli 30,4 razy więcej niż średnia (30×). Powiat bieszczadzki 17,7 (18), 204 razy mniej niż Warszawa (ponad 200×).
- 73 powiaty poniżej 50 osób na km²; rozkład: warmińsko-mazurskie 14, podlaskie 12, zachodniopomorskie 11 (razem 37), dalej mazowieckie 8, lubelskie 6, lubuskie 5 … Bieszczady (podkarpackie) to tylko 3 z 73, dlatego w zdaniu „gdzie” ich nie ma.
- Mediana 314 powiatów (bez miast): 73,85 (74). Śląskie 345,5 (346), warmińsko-mazurskie 55,4 (55).
- Gęstość a bezrobocie: ρ Spearmana −0,53 (380 jednostek), gęstość a liczba firm na 10 tys.: +0,49; gęstość a saldo migracji: +0,55 (314 powiatów). Warszawa 2002–2025: 3 266 → 3 609 (+10,5%), powiat bieszczadzki 19,6 → 17,7 (−10%).

## Opis
- **TikTok:** Średnio 119 osób na km², ale od 18 w powiecie bieszczadzkim do ponad 3,6 tys. w Warszawie. Gdzie gęściej, zwykle więcej osób się wprowadza. Źródło: GUS, BDL, 2025. Sprawdź swoje miejsce na faktografia.eu. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.

## Okładka (PNG 1080×1920)
Logo 128 px, tytuł „Gęstość zaludnienia”, „3 609” z czerwonym kółkiem („osób na km² w Warszawie”, „średnia w Polsce: 119”), mapa gęstości powiatów.

## Kontrola
- [x] Mapa głównym kadrem, najazdy kamery po końcu zdań · [x] panel zestawień w dolnej części · [x] logo 128 px stałe · [x] brak transkrypcji na wideo · [x] brak sygnałów · [x] średnia 119 przy liczbach · [x] „GUS” na ekranie tylko na pasku, plansza końcowa bez „GUS” · [x] zakazane słowa sprawdzone wyszukiwaniem
- [ ] Odsłuchać wymowę (warmińsko-mazurskim, bieszczadzkim, Pomorze Zachodnie) · [ ] obejrzeć na telefonie bez dźwięku
