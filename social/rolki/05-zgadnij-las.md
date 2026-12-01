# 05 – Zgadnij: gdzie jest najwięcej lasu

| Pole | Treść |
|---|---|
| Rama / filar | Zgadnij / Rekordy |
| Formuła hooka | Zgadnij |
| Data publikacji | 2026-12-05 (sobota), 19:30 |
| Wskaźnik i poziom | `forest-cover`, gmina (rok 2025) |
| **Teza** | „Zgadnij, gdzie jest” / „najwięcej lasu” → na końcu „Zgadłeś? Napisz, co obstawiałeś.” |
| Progi kartogramu | 10 / 20 / 30 / 50 |
| Liczby – sprawdzone w `public/data` | `forest-cover`: Cisna 88,4% (1. z 2479), Białowieża 87,9%, mediana gmin 22,0%; 17 gmin ma 0% (14 z nich to miasta). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | Białowieża to dobry trop, ale wygrywa Cisna; na drugim końcu 17 gmin bez lasu |
| Uwaga do mapy i tezy | Scena 1 – cała Polska bez kółka (zagadka), odpowiedź pada w 3. zdaniu (ok. 9 s). |
| Pytanie końcowe | „Zgadłeś? Napisz, co obstawiałeś.” |
| Lokalizacja posta (IG) | Cisna |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 65)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Która gmina w Polsce ma największą część powierzchni pod lasem? | Polska | – | – | forest-cover |
| 2 | Wiele osób obstawia Puszczę Białowieską i to dobry trop: gmina Białowieża ma prawie osiemdziesiąt osiem procent lasu. | Białowieża | – / Białowieża 87,9 | 87,9 % powierzchni pod lasem, gmina Białowieża | forest-cover |
| 3 | Ale więcej ma gmina Cisna w Bieszczadach, ponad osiemdziesiąt osiem procent. | Cisna | Cisna / Cisna 88,4 | 88,4 % powierzchni pod lasem, gmina Cisna | forest-cover |
| 4 | W typowej gminie las zajmuje dwadzieścia dwa procent, czyli cztery razy mniej. | – | Cisna / Cisna 88,4 | 88,4 % powierzchni pod lasem, gmina Cisna | forest-cover |
| 5 | Na drugim końcu jest siedemnaście gmin bez lasu, prawie same miasta. | Polska | – / Cisna 88,4 | 88,4 % powierzchni pod lasem, gmina Cisna | forest-cover |
| 6 | Zgadłeś? Napisz, co obstawiałeś. | powrót do sceny 1 | – | faktografia.eu (adres zamiast liczby) | forest-cover |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najbardziej zalesiona gmina w Polsce to nie Białowieża, tylko Cisna w Bieszczadach – ponad 88% powierzchni pod lasem.
Zgadłeś? Napisz, co obstawiałeś.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #ciekawostki #las #bieszczady #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 1); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.”

Plik dla generatora: `05-zgadnij-las.json`.
