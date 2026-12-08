# 05 – Zgadnij (robocza nazwa): gdzie jest najwięcej lasu

> **Wersja 2 (8.12):** nowy tekst i scenariusz pod nowy format i głos Mikail są w `PLAN-9-15-12.md` (§3–4). Poniżej wersja 1 nagrana 2.12; JSON zmieniamy po nowym nagraniu.

| Pole | Treść |
|---|---|
| Rama / filar | Zgadnij / Rekordy |
| Formuła hooka | Zgadnij |
| Data publikacji | 2026-12-04 (piątek), 19:30 |
| Wskaźnik i poziom | `forest-cover`, gmina (rok 2025) |
| **Teza** | „Gdzie w Polsce jest” / „najwięcej lasu?” |
| Progi kartogramu | 10 / 20 / 30 / 50 |
| Liczby – sprawdzone w `public/data` | `forest-cover`: Cisna 88,4% (1. z 2479), Białowieża 87,9%, mediana gmin 22,0%; 17 gmin ma 0% (14 z nich to miasta). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | Białowieża to dobry trop, ale wygrywa Cisna; na drugim końcu 17 gmin bez lasu |
| Uwaga do mapy i tezy | Sceny 1–2 w trybie `zagadka`: mapa neutralna, pasek odliczania 3 s w scenie 2 („Trzy sekundy na typ.” + pauza). Odsłona na całej Polsce (kamera nie zdradza miejsca w czasie odliczania), odpowiedź ok. 6 s. Koniec: Inowrocław, 0,0. |
| Lokalizacja posta (IG) | Polska (nazwa miejsca zdradziłaby odpowiedź) |
| Render | 2.12: lektor ElevenLabs (jedno nagranie, 314 znaków), tempo 1,08, rolka 20,1 s |

## Sceny i skrypt lektora (słowa: 47; nagranie 2.12, rolka 20,1 s, bez pytania na końcu – decyzja 2.12)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa / tryb | Wycinek z lektor.mp3 (s) |
|---|---|---|---|---|---|---|
| 1 | W której gminie las zajmuje największą część powierzchni? | Polska |  | – |  **zagadka** | 0–3.31 |
| 2 | Trzy sekundy na typ. |  |  | – |  **zagadka** pauza 1.9 s | 3.46–4.54 |
| 3 | Najwięcej lasu ma gmina Cisna w Bieszczadach: ponad osiemdziesiąt osiem procent. | Polska | Cisna / Cisna | % powierzchni pod lasem, gmina Cisna |   | 4.99–9.29 |
| 4 | Druga jest Białowieża, a w typowej gminie las zajmuje dwadzieścia dwa procent. | Cisna + Białowieża | Białowieża / Cisna, Białowieża | % powierzchni pod lasem, gmina Białowieża |   | 9.44–14.16 |
| 5 | Siedemnaście gmin nie ma lasu wcale, to prawie same miasta, jak Inowrocław. | Inowrocław | Inowrocław / Inowrocław | % powierzchni pod lasem, gmina Inowrocław |   | 14.34–18.91 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
W 17 gminach w Polsce lasu nie ma wcale, a w najbardziej lesistej zajmuje ponad 88 proc. powierzchni.

#polska #las #lasy #ciekawostki #faktografia
```
**X:** rolka idzie na X następnego dnia o 9:00, wpisy w folderze dnia (`tresci/tydzien-2026-12-01/<dzień>/x/x.md`).

Plik dla generatora: `05-zgadnij-las.json`.
