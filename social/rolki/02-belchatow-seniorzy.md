# 02 – Bełchatów: seniorzy (Było–jest)

| Pole | Treść |
|---|---|
| Rama / filar | Było–jest / Rekordy / Polska podzielona |
| Formuła hooka | Dawniej vs dziś |
| Data publikacji | 2026-12-02 (środa), 19:30 |
| Wskaźnik i poziom | `share-65plus`, gmina (rok 2003) |
| **Teza** | „Tu seniorów było 5%,” / „dziś 24%” → na końcu „Jak zmieniła się Twoja gmina?” |
| Progi kartogramu | 15 / 18 / 21 / 24 |
| Liczby – sprawdzone w `public/data` | `share-65plus` 1001011: 2003 = 5,4%, 2025 = 24,3% (4,5 raza). Wzrost 4,5 raza to najszybszy wśród gmin powyżej 5 tys. mieszkańców **liczony jako iloraz**; w punktach procentowych o włos wyżej jest Ustka (+19,1 vs +18,9) – dlatego lektor mówi „wzrósł cztery i pół raza”, a nie „o najwięcej punktów”. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | miasto wyrosło przy kopalni (lata 70.), przyjeżdżali młodzi → dziś emeryci (hipoteza, „najpewniej”) |
| Uwaga do mapy i tezy | Mapa w scenie 1 pokazuje rok 2003 (prawie cała Polska jasna), od sceny 2 rok 2025 – kraj ciemnieje na oczach widza. To główny efekt tej rolki. |
| Pytanie końcowe | „Jak zmieniła się Twoja gmina? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Bełchatów |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,4 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 66)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | W Bełchatowie w dwa tysiące trzecim roku tylko pięć procent mieszkańców miało sześćdziesiąt pięć lat albo więcej. | Bełchatów | Bełchatów | 5 % mieszkańców w wieku 65+ w Bełchatowie, 2003 | share-65plus |
| 2 | Dziś to ponad dwadzieścia cztery procent, prawie co czwarty. | – | Bełchatów | 24 % mieszkańców w wieku 65+ w Bełchatowie, 2025 | share-65plus |
| 3 | Ich udział wzrósł cztery i pół raza, najszybciej wśród gmin powyżej pięciu tysięcy mieszkańców. | – | Bełchatów | 4,5× tyle razy większy udział seniorów niż w 2003 | share-65plus |
| 4 | Miasto wyrosło w latach siedemdziesiątych przy kopalni, do pracy przyjeżdżali młodzi. | Polska | Bełchatów | 4,5× tyle razy większy udział seniorów niż w 2003 | share-65plus |
| 5 | Najpewniej to oni są dziś na emeryturze. | – | Bełchatów | 4,5× tyle razy większy udział seniorów niż w 2003 | share-65plus |
| 6 | Jak zmieniła się Twoja gmina? Napisz w komentarzu. | powrót do sceny 1 | Bełchatów | faktografia.eu (adres zamiast liczby) | share-65plus |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Bełchatów w 2003 roku był jednym z najmłodszych miast w Polsce. Dziś co czwarty mieszkaniec ma 65 lat albo więcej.
Jak zmieniła się Twoja gmina?
Dane: GUS, Bank Danych Lokalnych, 2025. Przyczyna to hipoteza.

#polska #ciekawostki #demografia #bełchatów #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 1); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `02-belchatow-seniorzy.json`.
