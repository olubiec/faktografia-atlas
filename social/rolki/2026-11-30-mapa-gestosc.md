# Rolka pon 30.11.2026: Mapa tygodnia, gęstość zaludnienia (TikTok 19:30, IG rolka 18:00)

Szablon: „Mapa tygodnia” (ROLKI.md §10), 67,5 s (długość wg treści, bez sztywnego limitu), podkład „Mapa” bez sygnałów, motyw jasny. Wejście dla generatora: `2026-11-30-mapa-gestosc.json`. Gotowe pliki: `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/`.
Liczby: `public/data`, rok 2025, osób na km². Średnia Polski ≈ 119 (z ludności i powierzchni województw). Powiaty ziemskie (314) osobno od miast na prawach powiatu (66); miasta tylko jako kontekst.

## Skrypt lektora (ElevenLabs „Faktografia lektor”, 7 fragmentów, liczby słownie)
> **A (0–7,4 s)** Średnio w Polsce na kilometrze kwadratowym mieszka prawie sto dwadzieścia osób. Ale to bardzo zależy od miejsca.
> **B (7,7–17,2 s)** Wśród województw najgęściej jest w śląskim: prawie trzysta pięćdziesiąt osób. Najrzadziej w warmińsko-mazurskim: około pięćdziesięciu pięciu.
> **C (17,5–28,8 s)** W siedemdziesięciu trzech powiatach ziemskich mieszka mniej niż pięćdziesiąt osób na kilometr. Najwięcej takich powiatów jest w warmińsko-mazurskim, podlaskim i zachodniopomorskim.
> **D (29,1–41,8 s)** Najrzadziej zaludniony jest powiat bieszczadzki: blisko osiemnaście osób na kilometr. W miastach rekord ma Warszawa: ponad trzy tysiące sześćset, czyli trzydzieści razy więcej niż średnia.
> **E (42,1–55,8 s)** Porównajmy typowe powiaty ziemskie. W gęstszych, głównie wokół dużych miast i na Śląsku, przybywa mieszkańców i jest mniej bezrobocia. W rzadszych przez dziesięć lat ubyło osiem procent mieszkańców.
> **F (56,1–60,8 s)** Tam, gdzie jest gęściej, zwykle więcej osób się wprowadza, niż wyprowadza.
> **G (61,1–67,2 s)** Dane: GUS. Sprawdź swoje miejsce lub swoją gminę na faktografia.eu.

Odsłuchaj: „bieszczadzki”, „warmińsko-mazurskim”, „zachodniopomorskim”.

## Plan kadrów (30 fps, scena = fragment lektora)
| Scena | Kadr | Elementy |
|---|---|---|
| A | tytuł z logiem 128 px, potem mapa 16 województw (5 klas, legenda, znacznik średniej 119) | 6.1, mapa, legenda |
| B | ranking województw ze średnią 119 (346, 226, 155 … 55) | ranking 6.8 |
| C | mapa powiatów z obrysem 73 powiatów ziemskich <50 os./km² (bez przyciemniania reszty) + ranking „gdzie” (warmińsko-mazurskie 14, podlaskie 12, zachodniopomorskie 11 …; ok. 30% powierzchni, ok. 9% ludności) | mapa + ranking |
| D | ranking powiatów ziemskich: 5 najrzadszych i 5 najgęstszych, linia średniej, osobno miasta (Warszawa 3 609, 30× średnia); karta rekordu: bieszczadzki 17,7, średnia 119, kółko | ranking, karta |
| E | tabelka „typowy gęstszy vs rzadszy powiat ziemski” (górny/dolny kwartyl; saldo migracji +0,2 / −3,4 na 1000; bezrobocie 6,1% / 10,6%; zmiana ludności 2015–2025 +2,5% / −8,3%, Polska −2,9%) + wykres gęstości 2002–2025 (Polska, śląskie, warmińsko-mazurskie) + wyjaśnienie | tabela, wykres |
| F | wykres punktowy: gęstość (log) × saldo migracji, 314 powiatów ziemskich, linia trendu, Spearman ≈ 0,55 („zależność, nie przyczyna”) | wykres zależności |
| G | plansza końcowa: logo 128 px, „Sprawdź swoje miejsce lub swoją gminę na faktografia.eu”, „Dane: GUS” | 6.7 |

Na każdym kadrze stały pasek „Źródło: GUS, BDL, 2025”. Bez sygnałów dźwiękowych. Nie zrobiono: porównania ze światem (brak źródła w repo) i ciekawostki „obok”.

## Opis
- **TikTok:** Średnio 119 osób na km², ale od 17 w powiecie bieszczadzkim do ponad 3,6 tys. w Warszawie. Gdzie gęściej, zwykle więcej osób się wprowadza. Dane GUS, 2025. Napisz swoją gminę – odpowiem filmem. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.

## Okładka (PNG 1080×1920)
Tytuł „Gęstość zaludnienia”, logo 128 px, napis „119 osób/km² średnio · od 17 do 3 609”.

## Kontrola (ROLKI.md §12)
- [x] Źródło GUS widać cały czas i słychać na końcu · [x] brak sygnałów · [x] logo 128 px · [x] średnia kraju przy liczbach · [x] ≥5 bloków analizy · [x] grupa bez przyciemniania
- [ ] Odsłuchać wymowę · [ ] obejrzeć na telefonie bez dźwięku
