# Rolka pon 30.11.2026: gęstość zaludnienia (TikTok 19:30, IG rolka 18:00)

Szablon: rolka z mapą i analizą, bez etykiety serii na tytule (ROLKI.md §6.1, §10), **65,8 s** (długość wg treści), głos w 7 blokach A–G (te same co wcześniej, bloki C i E nagrane ponownie bez zakazanego określenia powiatów), podkład „Mapa” bez sygnałów, motyw jasny. Wejście dla generatora: `2026-11-30-mapa-gestosc.json`. Gotowe pliki: `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/` (`rolka.mp4`, `lektor.mp3`, `napisy.srt`, `okladka.png`).
Liczby: `public/data`, rok 2025, osób na km². Średnia Polski ≈ 119 (118,9). Powiaty (314) osobno od miast (66); w głosie i na ekranie tylko „powiaty” i „miasta”.

## Zasada zgrania (ROLKI.md §6.10)
- Scena zmienia się dopiero po zakończeniu zdania lektora (granice scen liczone z końców zdań w `lektor.wav`, +0,1 s), nigdy w jego trakcie. Przerwy między blokami głosu 0,3 s, tempo jak w poprzedniej wersji.
- Element wchodzi 0,12 s po początku słowa, którym lektor o nim mówi, nigdy przed nim; grupa (kolumna tabeli, reszta rankingu) wchodzi przy słowie, które ją nazywa. Skrypt kontrolny: 21 elementów, opóźnienie 0,12 s, najwyżej 2 nowe elementy na zdanie, brak słów zakazanych.
- Czasy słów w zdaniu są szacowane z długości bloku i pauz (granice zdań odpowiadają wykrytym pauzom).
- Układ: lewa krawędź x = 60, szerokość 900, treść w y 220–1230, napis pod nią, jeden pasek „Źródło: GUS, BDL, 2025” na dole. „GUS” na ekranie tylko na pasku; plansza końcowa i napis nie mają „GUS”.

## Skrypt lektora i plan scen (ElevenLabs „Faktografia lektor”, liczby słownie)
| Blok | Start | Sceny (czas) | Tekst |
|---|---|---|---|
| A | 0,0 | tytuł (0–4,9), mapa 16 województw z legendą i średnią (4,9–7,5) | Średnio w Polsce na kilometrze kwadratowym mieszka prawie sto dwadzieścia osób. Ale to bardzo zależy od miejsca. |
| B | 7,7 | ranking 16 województw ze średnią 119 (7,5–17,3) | Wśród województw najgęściej jest w śląskim: prawie trzysta pięćdziesiąt osób. Najrzadziej w warmińsko-mazurskim: około pięćdziesięciu pięciu. |
| C | 17,5 | mapa powiatów, obrys 73 powiatów (bez przyciemniania), lista „gdzie leżą” (17,3–28,1) | W siedemdziesięciu trzech powiatach mieszka mniej niż pięćdziesiąt osób na kilometr. Najwięcej takich powiatów jest w warmińsko-mazurskim, podlaskim i zachodniopomorskim. |
| D | 28,3 | ranking powiatów 5 + 5 z kartą rekordu bieszczadzkiego (28,1–34,0), miasta: Warszawa, 30× średnia (34,0–41,2) | Najrzadziej zaludniony jest powiat bieszczadzki: blisko osiemnaście osób na kilometr. W miastach rekord ma Warszawa: ponad trzy tysiące sześćset, czyli trzydzieści razy więcej niż średnia. |
| E | 41,4 | tabela gęstszych i rzadszych powiatów + wykres 2002–2025 (41,2–54,2) | Porównajmy typowe powiaty. W gęstszych, głównie wokół dużych miast i na Śląsku, przybywa mieszkańców i jest mniej bezrobocia. W rzadszych przez dziesięć lat ubyło osiem procent mieszkańców. |
| F | 54,4 | wykres zależności: gęstość a saldo migracji (54,2–59,1) | Tam, gdzie jest gęściej, zwykle więcej osób się wprowadza, niż wyprowadza. |
| G | 59,3 | plansza końcowa: logo 128 px, mapa, adres (59,1–65,8) | Dane: GUS. Sprawdź swoje miejsce lub swoją gminę na faktografia.eu. |

Co wchodzi przy których słowach: A: karta „≈ 119” przy „sto”, mapa przy „Ale”, legenda ze średnią przy „zależy”. B: wiersze 1–15 przy „województw”, wyróżnienie śląskiego przy „śląskim”, 16. wiersz przy „warmińsko”. C: licznik 73 przy „trzech”, obrys przy „powiatach”, wiersz 14 przy „warmińsko”, pozostałe wiersze przy „podlaskim”. D: kółko i nazwa przy „bieszczadzki”, liczba 17,7 przy „osiemnaście”; liczba 3 609 ze słupkiem przy „trzy”, średnia 119 i „30×” przy „trzydzieści”. E: kolumny przy „gęstszych” i „rzadszych”, wykres przy „dziesięć”. F: linia trendu przy „gęściej”, podpisy punktów i uwaga „zależność, nie przyczyna” przy „wprowadza”. G: zaproszenie przy „Sprawdź”, adres przy „faktografia”.

Odsłuchać: „bieszczadzki”, „warmińsko-mazurskim”, „zachodniopomorskim”. Nie zrobiono: porównania ze światem (brak źródła w repo) i ciekawostki „obok”.

## Opis
- **TikTok:** Średnio 119 osób na km², ale od 18 w powiecie bieszczadzkim do ponad 3,6 tys. w Warszawie. Gdzie gęściej, zwykle więcej osób się wprowadza. Źródło: GUS, BDL, 2025. Napisz swoją gminę – odpowiem filmem. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.
- Dodatkowo (do opisu): powiaty poniżej 50 osób na km² zajmują ok. 30% powierzchni kraju, mieszka w nich ok. 9% ludności.

## Okładka (PNG 1080×1920)
Logo 128 px, tytuł „Gęstość zaludnienia”, „119” z czerwonym kółkiem, „od 17 w powiecie bieszczadzkim do 3 609 w Warszawie”, mapa województw; wszystko wyrównane do lewej.

## Kontrola (ROLKI.md §12)
- [x] Logo 128 px na tytule, planszy końcowej i okładce · [x] brak sygnałów · [x] średnia 119 przy liczbach · [x] ≥ 5 klocków (mapa województw, rankingi, grupa 73 z obrysem, tabela, wykres w czasie, zależność z drugim wskaźnikiem)
- [x] „GUS” na ekranie tylko na pasku, słychać w „Dane: GUS.” · [x] plansza końcowa bez „GUS” · [x] brak zakazanych słów (sprawdzone wyszukiwaniem) · [x] scena zmienia się po końcu zdania, elementy wchodzą ze słowem
- [ ] Odsłuchać wymowę nazw · [ ] obejrzeć na telefonie bez dźwięku
