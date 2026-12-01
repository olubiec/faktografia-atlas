# 15 – Rekord (robocza nazwa): Kleszczów, najwyższe dochody budżetu gminy

| Pole | Treść |
|---|---|
| Rama / filar | Rekord / Kasa |
| Formuła hooka | Ekstremum |
| Data publikacji | **zapas** (bez terminu; 15.12 zajmuje rolka 24 – seniorzy w Sopocie; Kleszczów jest w 4 wpisach na X) |
| Wskaźnik i poziom | `income-per-capita`, gmina (rok 2025) |
| **Teza** | „Ta gmina ma” / „35 tys. zł na osobę” → na końcu „Którą gminę sprawdzić następną?” |
| Progi kartogramu | 8000 / 9000 / 10500 / 13000 |
| Liczby – sprawdzone w `public/data` | `income-per-capita` 1001042 = 35 168,51 zł (1.), mediana gmin 8 961,92 zł (3,9 raza mniej), Bełchatów (miasto) 7 796,38 zł. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | elektrownia nazywa się Bełchatów, a pieniądze ma sąsiedni Kleszczów (hipoteza „najpewniej”) |
| Uwaga do mapy i tezy | Teza „35 tys. zł” – generator sprawdza ją z liczbą 35 169. |
| Pytanie końcowe | „Którą gminę sprawdzić następną? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Kleszczów |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 27,4 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 61)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Budżet gminy Kleszczów w łódzkim ma ponad trzydzieści pięć tysięcy złotych dochodu na mieszkańca. | Kleszczów | Kleszczów | 35 169 zł dochodu budżetu na mieszkańca, gmina Kleszczów | income-per-capita |
| 2 | To najwięcej w Polsce. | – | Kleszczów | 35 169 zł dochodu budżetu na mieszkańca, gmina Kleszczów | income-per-capita |
| 3 | Typowa gmina ma niecałe dziewięć tysięcy, czyli prawie cztery razy mniej. | – | Kleszczów | 35 169 zł dochodu budżetu na mieszkańca, gmina Kleszczów | income-per-capita |
| 4 | Najpewniej to podatki od kopalni i elektrowni Bełchatów, które leżą na terenie tej gminy. | – | Kleszczów | 35 169 zł dochodu budżetu na mieszkańca, gmina Kleszczów | income-per-capita |
| 5 | W sąsiednim Bełchatowie dochody gminy to niecałe osiem tysięcy na mieszkańca. | Bełchatów | Bełchatów / Kleszczów 35 169, Bełchatów 7 796 | 7 796 zł dochodu budżetu na mieszkańca w Bełchatowie | income-per-capita |
| 6 | Którą gminę sprawdzić następną? Napisz w komentarzu. | powrót do sceny 1 | Kleszczów | faktografia.eu (adres zamiast liczby) | income-per-capita |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najwyższe dochody budżetu gminy na mieszkańca w Polsce ma Kleszczów: ponad 35 tys. zł. Sąsiedni Bełchatów – niecałe 8 tys.
Którą gminę sprawdzić następną?
Dane: GUS, Bank Danych Lokalnych, 2025. Przyczyna to hipoteza.

#polska #pieniądze #gmina #kleszczów #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `15-rekord-kleszczow.json`.
