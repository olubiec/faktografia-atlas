# 03 – Sprawdzam: Wieliczka (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Kasa |
| Formuła hooka | Ekstremum w województwie |
| Data publikacji | zapas (zdjęta z 3.12); kandydatka na pn 7.12, 19:30 |
| Wskaźnik i poziom | `dwellings-per-1000`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Wieliczka buduje” / „najwięcej w Małopolsce” → na końcu „Wiecie, dlaczego tyle się buduje?” |
| Progi kartogramu | 2 / 4 / 6 / 10 |
| Liczby – sprawdzone w `public/data` | `dwellings-per-1000` 1219053 = 13,4 (1. z 183 gmin w Małopolsce, 56. w Polsce); Kraków 9,8; `population` 1995 = 43 660, 2025 = 70 471. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | sąsiedni Kraków buduje mniej na mieszkańca; ludność urosła o ponad 60% od 1995 |
| Uwaga do mapy i tezy | Od sceny 4 mapa zmienia się na ludność (wskaźnik od sceny), ostatnia scena wraca do mieszkań. |
| Pytanie końcowe | „Kto jest z Wieliczki: wiecie, dlaczego tak się tu buduje? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Wieliczka |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,8 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 67)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Wieliczka: w dwa tysiące dwudziestym piątym roku oddano tu ponad trzynaście nowych mieszkań na tysiąc mieszkańców. | Wieliczka | Wieliczka | 13,4 nowych mieszkań na 1000 mieszkańców, gmina Wieliczka | dwellings-per-1000 |
| 2 | To najwięcej w całej Małopolsce. | – | Wieliczka | 13,4 nowych mieszkań na 1000 mieszkańców, gmina Wieliczka | dwellings-per-1000 |
| 3 | W sąsiednim Krakowie buduje się mniej, niecałe dziesięć mieszkań na tysiąc osób. | Kraków | Wieliczka / Kraków 9,8, Wieliczka 13,4 | 9,8 nowych mieszkań na 1000 mieszkańców w Krakowie | dwellings-per-1000 |
| 4 | W tysiąc dziewięćset dziewięćdziesiątym piątym roku mieszkało tu prawie czterdzieści cztery tysiące osób. | Wieliczka | Wieliczka | 43 660 mieszkańców gminy Wieliczka w 1995 roku | population |
| 5 | Dziś jest ich ponad siedemdziesiąt tysięcy. | – | Wieliczka | 70 471 mieszkańców gminy Wieliczka dziś | population |
| 6 | Kto jest z Wieliczki: wiecie, dlaczego tak się tu buduje? Napisz w komentarzu. | powrót do sceny 1 | Wieliczka | faktografia.eu (adres zamiast liczby) | dwellings-per-1000 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Wieliczka: najwięcej nowych mieszkań na mieszkańca w całej Małopolsce, a ludzi o ponad połowę więcej niż w 1995 roku.
Wiecie, dlaczego tyle się buduje?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #ciekawostki #mieszkania #wieliczka #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 1); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `03-wieliczka-sprawdzam.json`.
