# 16 – Lesznowola: 11 razy więcej mieszkań (Było–jest)

| Pole | Treść |
|---|---|
| Rama / filar | Było–jest / Kasa |
| Formuła hooka | Dawniej vs dziś |
| Data publikacji | 2026-12-16 (środa), 19:30 |
| Wskaźnik i poziom | `dwellings-per-1000`, gmina (rok 2002) |
| **Teza** | „Tu buduje się” / „11 razy więcej” → na końcu „Jak zmieniła się Twoja gmina?” |
| Progi kartogramu | 2 / 4 / 6 / 10 |
| Liczby – sprawdzone w `public/data` | `dwellings-per-1000` 1418032: 2002 = 3,3, 2025 = 36,1 (1. w Polsce, 10,9 raza); Warszawa 10,6 (3,4 raza mniej). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | ludzie pracujący w stolicy mieszkają tuż za granicą (hipoteza) |
| Uwaga do mapy i tezy | Scena 1 – mapa 2002, od sceny 2 – mapa 2025 (podmiejskie pierścienie ciemnieją). |
| Pytanie końcowe | „Jak zmieniła się Twoja gmina? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Lesznowola |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,8 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 67)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | W gminie Lesznowola pod Warszawą w dwa tysiące drugim roku oddano trzy nowe mieszkania na tysiąc mieszkańców. | Lesznowola | Lesznowola | 3,3 nowych mieszkań na 1000 mieszkańców, Lesznowola, 2002 | dwellings-per-1000 |
| 2 | W dwa tysiące dwudziestym piątym roku już trzydzieści sześć. | – | Lesznowola | 36,1 nowych mieszkań na 1000 mieszkańców, Lesznowola, 2025 | dwellings-per-1000 |
| 3 | To prawie jedenaście razy więcej i najwięcej w całej Polsce. | – | Lesznowola | 11× tyle razy więcej niż w 2002 | dwellings-per-1000 |
| 4 | W Warszawie buduje się na mieszkańca ponad trzy razy mniej. | Warszawa | Lesznowola / Warszawa 10,6, Lesznowola 36,1 | 10,6 nowych mieszkań na 1000 mieszkańców w Warszawie | dwellings-per-1000 |
| 5 | Najpewniej to ludzie, którzy pracują w stolicy, a mieszkają tuż za jej granicą. | – | Lesznowola / Warszawa 10,6, Lesznowola 36,1 | 10,6 nowych mieszkań na 1000 mieszkańców w Warszawie | dwellings-per-1000 |
| 6 | Jak zmieniła się Twoja gmina? Napisz w komentarzu. | powrót do sceny 1 | Lesznowola | faktografia.eu (adres zamiast liczby) | dwellings-per-1000 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
W Lesznowoli pod Warszawą buduje się najwięcej w Polsce: 36 nowych mieszkań na 1000 mieszkańców, prawie 11 razy więcej niż w 2002 roku.
Jak zmieniła się Twoja gmina?
Dane: GUS, Bank Danych Lokalnych, 2025. Przyczyna to hipoteza.

#polska #mieszkania #nieruchomości #lesznowola #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `16-lesznowola-mieszkania.json`.
