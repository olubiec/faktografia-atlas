# 04 – Pojedynek: Kraków kontra Wrocław

Pierwsza rolka serii „Pojedynek”: dwa miasta, pięć rund, w każdej rundzie inny wskaźnik. Mapa, legenda, jednostka i liczba pod mapą przenikają się przy zmianie rundy, pod tezą stoi wynik („Kraków 1 : 0 Wrocław”). Seria buduje nawyk: widz typuje zwycięzcę i proponuje kolejną parę miast.

| Pole | Treść |
|---|---|
| Filar | Porównania |
| Formuła hooka | Pojedynek dwóch miast + wynik na ekranie od pierwszej klatki |
| Data publikacji | do ustalenia |
| Wskaźniki i poziom | `avg-wage`, `unemployment-rate`, `tourist-nights-per-1000`, `dwellings-per-1000`, `library-readers-per-1000`; powiaty (Kraków `1261`, Wrocław `0264`) |
| Rok danych | 2025 (wszystkie rundy) |
| **Teza** | „Kraków kontra Wrocław” / „Pięć rund” → na końcu „Które miasto następne?” |
| Tytuł | „Kraków kontra Wrocław.” |
| Progi kartogramu | płace 7 500 / 8 000 / 9 000 / 11 000 · bezrobocie 3 / 5 / 8 / 12 · noclegi 500 / 1 000 / 2 000 / 5 000 · mieszkania 2 / 4 / 6 / 10 · biblioteki 100 / 125 / 150 / 250 |
| Liczby – sprawdzone | `public/data` (2025): płaca 11 404,02 vs 10 147,90 zł; bezrobocie 2,5 vs 2,3 %; noclegi na 1000 8 841,43 vs 4 065,63; mieszkania na 1000 9,8 vs 11,4; czytelnicy na 1000 326 vs 215. Różnica płac 1 256 zł („ponad tysiąc”), noclegi ×2,17 („ponad dwa razy”), Kraków 326 – najwięcej wśród 380 powiatów. BDL: **do potwierdzenia** |
| Wynik | 1:0 (płace) → 1:1 (bezrobocie niższe we Wrocławiu) → 2:1 (noclegi) → 2:2 (mieszkania) → **3:2 dla Krakowa** (biblioteki) |
| Zastrzeżenie | płace bez firm do 9 pracowników (przypis GUS, w linijce jednostki) |
| Pytanie końcowe | „Które miasto następne? Napisz w komentarzu.” |
| Zakreślone na czerwono | zwycięzca rundy: Kraków (rundy 1, 3, 5, koniec), Wrocław (rundy 2, 4) |
| Opis – linijka 1 | Kraków kontra Wrocław: płace, bezrobocie, turyści, nowe mieszkania i biblioteki. Wygrywa Kraków 3:2. |
| Opis – linijka 2 | Które miasto następne? Napisz w komentarzu. |
| Opis – linijka 3 | Dane: GUS, Bank Danych Lokalnych, 2025. |
| Hashtagi | `#polska` `#krakow` `#wroclaw` `#ciekawostki` `#faktografia` |
| Lokalizacja posta | Kraków (TikTok), Wrocław (IG) – test zasięgu |
| Dźwięk w aplikacji | instrumentalny z trendów, spokojny, 5–10% (`PLATFORMY.md` §2) |
| Lektor | do nagrania (ElevenLabs, ten sam głos co 01); plik `faktografia-rolki/wyjscie/04-pojedynek-krakow-wroclaw/lektor.mp3` |

## Sceny i skrypt lektora (62 słowa, ok. 28 s w szacunku; tempo 1,05–1,08 skróci do ok. 26 s)
| # | Lektor | Mapa | Zakreślenie / etykiety | Liczba pod mapą | Wynik |
|---|---|---|---|---|---|
| 1 | Kraków kontra Wrocław: pięć rund z danych GUS. | płace | – / Kraków 11 404, Wrocław 10 148 | – | 0 : 0 |
| 2 | Runda pierwsza, płace: Kraków wyżej o ponad tysiąc złotych. | płace | Kraków | 11 404 – zł brutto, przeciętna płaca w Krakowie | 1 : 0 |
| 3 | Bezrobocie jest niższe we Wrocławiu, więc jeden do jednego. | bezrobocie | Wrocław / Kraków 2,5 | 2,3 – % stopa bezrobocia we Wrocławiu | 1 : 1 |
| 4 | Noclegów turystów na mieszkańca Kraków ma ponad dwa razy więcej. | noclegi | Kraków / Wrocław 4 066 | 8 841 – noclegów na 1000 mieszkańców Krakowa | 2 : 1 |
| 5 | Nowych mieszkań więcej oddaje Wrocław i jest remis. | mieszkania | Wrocław / Kraków 9,8 | 11,4 – nowych mieszkań na 1000 mieszkańców Wrocławia | 2 : 2 |
| 6 | Biblioteki: Kraków ma najwięcej czytelników wśród powiatów i wygrywa trzy do dwóch. | biblioteki | Kraków / Wrocław 215 | 326 – czytelników na 1000 mieszkańców | 3 : 2 |
| 7 | Które miasto następne? Napisz w komentarzu. | biblioteki | jak scena 6 | adres faktografia.eu | 3 : 2 |

Kamera przez całą rolkę na obu miastach naraz (`"kamera": ["1261", "0264"]`). Wymowa „GUS” (gus), „we Wrocławiu” – odsłuchać.

## Pakiet publikacji
**TikTok / Instagram**
```
Kraków kontra Wrocław: płace, bezrobocie, turyści, nowe mieszkania i biblioteki. Wygrywa Kraków 3:2.
Które miasto następne? Napisz w komentarzu.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #krakow #wroclaw #ciekawostki #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Podaj dwa miasta – zrobimy kolejny pojedynek.”

**Story po publikacji:** szablon „Zgadnij” (`faktografia-rolki/out/marka/story-zgadnij.png`) z ankietą „Kto wygra: Kraków czy Wrocław?” na dzień przed premierą.

Plik dla generatora: `04-pojedynek-krakow-wroclaw.json`.
