# Rolka pon 30.11.2026: Mapa tygodnia, gęstość zaludnienia (TikTok 19:30, IG rolka 18:00)

Szablon: „Mapa tygodnia” (ROLKI.md §10), ok. 33 s, podkład „Mapa”, motyw jasny. Wejście dla generatora: `2026-11-30-mapa-gestosc.json`.
Liczby: `public/data/values/density.json`, rok 2025, osób na km², dane dla powiatów i województw (380 powiatów).

## Skrypt lektora (ElevenLabs, liczby słownie, ok. 80 słów)
> Najgęściej zaludniony powiat w Polsce to Warszawa: trzy tysiące sześćset dziewięć osób na kilometr kwadratowy.
> Najrzadziej – powiat bieszczadzki: prawie osiemnaście osób na kilometr. To ponad dwieście razy mniej.
> Wśród województw najgęściej jest w śląskim, trzysta czterdzieści pięć i pół osoby na kilometr, a najluźniej w warmińsko-mazurskim: pięćdziesiąt pięć.
> W siedemdziesięciu trzech powiatach przypada mniej niż pięćdziesiąt osób na kilometr.
> Dane: GUS. Swoją gminę sprawdzisz w Faktografii.

Odsłuchaj: „bieszczadzki”, „warmińsko-mazurskim” i „na kilometr”.

## Plan kadrów (30 fps)
| s | Kadr | Elementy | Napisy |
|---|---|---|---|
| 0–2 | tytuł „Gęstość zaludnienia”, pod spodem „powiaty, 2025” + czerwona kreska | 6.1 + sygnał | – |
| 2–4 | rysowanie konturu Polski (1,2 s), start kartogramu | kontur `tusz` | – |
| 4–9 | kartogram 5 klas `data.sequential` + legenda z rokiem | 6.2 | „Najgęściej: Warszawa, 3 609 osób na km²” |
| 9–15 | najazd na Warszawę, karta: **3 609,3** „osób na km²”, „GUS, BDL, 2025, dane dla powiatu” + kółko | 6.3, 6.4 | chowamy |
| 15–21 | odjazd, najazd na powiat bieszczadzki, karta: **17,7** + kółko | 6.3, 6.4 | chowamy |
| 21–27 | mapa województw/powiatów, karta: śląskie 345,5 i druga karta warmińsko-mazurskie 55,4 (dwie karty, jedna liczba na kadr) | 6.3 | „Ponad dwieście razy mniej” → „73 powiaty: poniżej 50 osób na km²” |
| 27–33 | plansza końcowa: „Swoją gminę sprawdzisz w Faktografii” + adres, logo, sygnał | 6.7 | – |

Uwaga: hak „ponad dwieście razy” = 3 609,3 / 17,7 ≈ 204. Wynik wyliczony z tych dwóch wartości, nie wpisany z pamięci.

## Opis
- **TikTok:** Najgęściej zaludniony powiat w Polsce ma 3 609 osób na km², najrzadziej zaludniony 17,7. Dane GUS, 2025. Napisz swoją gminę – odpowiem filmem. `#Faktografia #PolskaWLiczbach #mapa #demografia #ciekawostki`
- **IG rolka:** to samo, ostatnie zdanie: „Link w bio.” `#Faktografia #PolskaWLiczbach #mapa #demografia`
- Bio: „Lektor: głos syntetyczny”.

## Okładka (PNG 1080×1920, treść w pasie 1080×1440)
Mapa gęstości powiatów, tytuł 96 px „Gęstość zaludnienia”, liczba 188 px „3 609” z czerwonym kółkiem, pod nią „osób na km², Warszawa, 2025”.

## Kontrola (ROLKI.md §12)
- [ ] Pierwsza klatka czytelna bez ruchu · [ ] tekst w strefie 60–960 × 220–1500 · [ ] każda liczba z jednostką, rokiem, poziomem, min. 2 s · [ ] jedna czerwona rzecz na kadr · [ ] podkład −20 dB · [ ] obejrzane na telefonie bez dźwięku
