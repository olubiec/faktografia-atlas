# 07 – Mit (robocza nazwa): najwięcej zarabia się w Warszawie

| Pole | Treść |
|---|---|
| Rama / filar | Mit / Mit / Kasa |
| Formuła hooka | Obalenie mitu |
| Data publikacji | 2026-12-06 (niedziela), 19:30 |
| Wskaźnik i poziom | `avg-wage`, powiat (rok 2025) |
| **Teza** | „Najwięcej zarabia się” / „w Warszawie? Nie.” → na końcu „Co jeszcze sprawdzić?” |
| Progi kartogramu | 7800 / 8200 / 8700 / 10000 |
| Liczby – sprawdzone w `public/data` | `avg-wage` (powiaty): lubiński 14 874,22 zł, Jastrzębie-Zdrój 12 938,72 zł, Warszawa 11 677,57 zł (3.), mediana 380 powiatów 8 099,35 zł. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | drugie miejsce też górnicze (Jastrzębie-Zdrój); kopalnie jako „najpewniej”; GUS liczy firmy powyżej 9 osób |
| Uwaga do mapy i tezy | Kartogram powiatów; scena 3 – cała Polska z trzema etykietami. |
| Pytanie końcowe | „Co jeszcze sprawdzić? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Lubin |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 66)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Najwyższą przeciętną płacę wśród powiatów ma powiat lubiński: prawie piętnaście tysięcy złotych brutto. | powiat lubiński | powiat lubiński | 14 874 zł brutto, przeciętna płaca, powiat lubiński | avg-wage |
| 2 | W Warszawie to niecałe dwanaście tysięcy, a w typowym powiecie nieco ponad osiem. | Warszawa | Warszawa | 11 678 zł brutto, przeciętna płaca w Warszawie | avg-wage |
| 3 | Stolica jest dopiero trzecia, drugie jest Jastrzębie-Zdrój: prawie trzynaście tysięcy. | Polska | Jastrzębie-Zdrój / powiat lubiński 14 874, Jastrzębie-Zdrój 12 939, Warszawa 11 678 | 12 939 zł brutto, przeciętna płaca w Jastrzębiu-Zdroju | avg-wage |
| 4 | Najpewniej to zasługa kopalń: miedzi pod Lubinem i węgla w Jastrzębiu. | – | Jastrzębie-Zdrój / powiat lubiński 14 874, Jastrzębie-Zdrój 12 939, Warszawa 11 678 | 12 939 zł brutto, przeciętna płaca w Jastrzębiu-Zdroju | avg-wage |
| 5 | GUS liczy tu tylko firmy, w których pracuje więcej niż dziewięć osób. | – | Jastrzębie-Zdrój / powiat lubiński 14 874, Jastrzębie-Zdrój 12 939, Warszawa 11 678 | 12 939 zł brutto, przeciętna płaca w Jastrzębiu-Zdroju | avg-wage |
| 6 | Co jeszcze sprawdzić? Napisz w komentarzu. | powrót do sceny 1 | powiat lubiński | faktografia.eu (adres zamiast liczby) | avg-wage |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najwyższa przeciętna płaca w Polsce jest w powiecie lubińskim: 14 874 zł brutto. Warszawa dopiero trzecia, za Jastrzębiem-Zdrojem.
Co jeszcze sprawdzić w danych GUS?
Dane: GUS, Bank Danych Lokalnych, 2025. Płace w firmach zatrudniających więcej niż 9 osób.

#polska #zarobki #pensja #lubin #faktografia
```
**X:** rolka idzie na X następnego dnia o 9:00, wpisy w folderze dnia (`tresci/tydzien-2026-12-01/<dzień>/x/x.md`).

**Przypięty komentarz (TikTok, IG):** „Napisz swój powiat – odpiszę, jaka jest tam przeciętna płaca według GUS i które to miejsce w Polsce.”

Plik dla generatora: `07-mit-place.json`.
