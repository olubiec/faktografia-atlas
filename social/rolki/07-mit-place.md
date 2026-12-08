# 07 – Mit (robocza nazwa): najwięcej zarabia się w Warszawie

> **Wersja 2 (8.12):** nowy tekst i scenariusz pod nowy format i głos Mikail są w `PLAN-9-15-12.md` (§3–4). Poniżej wersja 1 nagrana 2.12; JSON zmieniamy po nowym nagraniu.

| Pole | Treść |
|---|---|
| Rama / filar | Mit / Mit / Kasa |
| Formuła hooka | Obalenie mitu |
| Data publikacji | 2026-12-06 (niedziela), 19:30 |
| Wskaźnik i poziom | `avg-wage`, powiat (rok 2025) |
| **Teza** | „Najwyższe płace w Polsce” / „są w powiecie lubińskim” (bez pytania w tezie – bez przynęty) |
| Progi kartogramu | 7800 / 8200 / 8700 / 10000 |
| Liczby – sprawdzone w `public/data` | `avg-wage` (powiaty): lubiński 14 874,22 zł, Jastrzębie-Zdrój 12 938,72 zł, Warszawa 11 677,57 zł (3.), mediana 380 powiatów 8 099,35 zł. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | drugie miejsce też górnicze (Jastrzębie-Zdrój); kopalnie jako „najpewniej”; GUS liczy firmy powyżej 9 osób |
| Uwaga do mapy i tezy | Kartogram powiatów: Lubin → Jastrzębie-Zdrój → Warszawa → cała Polska z trzema etykietami, kółko wraca na Lubin. Przypis GUS (firmy powyżej 9 osób) tylko w odpowiedziach, nie w lektorze. |
| Lokalizacja posta (IG) | Lubin |
| Render | 2.12: lektor ElevenLabs (jedno nagranie, 313 znaków), tempo 1,08, rolka 17,6 s |

## Sceny i skrypt lektora (słowa: 43; nagranie 2.12, rolka 17,6 s, bez pytania na końcu – decyzja 2.12)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa / tryb | Wycinek z lektor.mp3 (s) |
|---|---|---|---|---|---|---|
| 1 | Najwyższą przeciętną płacę w Polsce ma powiat lubiński: prawie piętnaście tysięcy złotych brutto. | powiat lubiński | powiat lubiński | zł brutto, przeciętna płaca, powiat lubiński |   | 0–5.33 |
| 2 | Drugie jest Jastrzębie-Zdrój: prawie trzynaście tysięcy. | Jastrzębie-Zdrój | Jastrzębie-Zdrój | zł brutto, przeciętna płaca w Jastrzębiu-Zdroju |   | 5.46–8.46 |
| 3 | Warszawa jest trzecia: niecałe dwanaście tysięcy, a typowy powiat ma nieco ponad osiem. | Warszawa | Warszawa | zł brutto, przeciętna płaca w Warszawie |   | 8.59–13.68 |
| 4 | Najpewniej to zasługa kopalń: miedzi pod Lubinem i węgla w Jastrzębiu. | Polska | powiat lubiński / powiat lubiński, Jastrzębie-Zdrój, Warszawa | zł brutto, przeciętna płaca, powiat lubiński |   | 13.79–17.71 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najwyższa przeciętna płaca w Polsce jest w powiecie lubińskim: 14 874 zł brutto.

#polska #zarobki #pensja #lubin #faktografia
```
**X:** rolka idzie na X następnego dnia o 9:00, wpisy w folderze dnia (`tresci/tydzien-2026-12-01/<dzień>/x/x.md`).

Plik dla generatora: `07-mit-place.json`.
