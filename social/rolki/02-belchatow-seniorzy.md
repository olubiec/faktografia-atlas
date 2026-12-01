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
| Twist / „dlaczego” | miasto wyrosło przy kopalni (lata 70.), przyjeżdżali młodzi → dziś emeryci (hipoteza; od 1.12 wieczorem w filmie tylko pierwsza część: „przy kopalni, przyjeżdżali młodzi”, wniosek zostawiamy widzowi) |
| Uwaga do mapy i tezy | Mapa w scenie 1 pokazuje rok 2003 (prawie cała Polska jasna), od sceny 2 rok 2025 – kraj ciemnieje na oczach widza. To główny efekt tej rolki. |
| Pytanie końcowe | „Jak zmieniła się Twoja gmina?” – tylko napis nad mapą na ostatnie 1,5 s, lektor go nie czyta (zasady z 2.12) |
| Lokalizacja posta (IG) | Bełchatów |
| Wideo | **14,8 s** (skrócone 1.12 wieczorem z 24,7 s według `ROLKA.md` „Długość i tempo”), bez nowego lektora: sceny wycięte z istniejącego `lektor.mp3` (pole `wycinek`), tempo 1,08: `tresci/tydzien-2026-12-01/2026-12-02-sr/rolka/` |

## Sceny i skrypt lektora (słowa: 37, czas 14,8 s)
| # | Czas | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|---|
| 1 | 0,0–5,7 s | W Bełchatowie w dwa tysiące trzecim roku tylko pięć procent mieszkańców miało sześćdziesiąt pięć lat albo więcej. | Bełchatów (najazd od 1. klatki) | Bełchatów | 5% mieszkańców w wieku 65+ w Bełchatowie, 2003 | 2003 |
| 2 | 5,9–8,9 s | Dziś to ponad dwadzieścia cztery procent, prawie co czwarty. | – | Bełchatów | 24% mieszkańców w wieku 65+ w Bełchatowie, 2025 | 2025 (kraj ciemnieje) |
| 3 | 9,1–13,1 s | Miasto wyrosło w latach siedemdziesiątych przy kopalni, do pracy przyjeżdżali młodzi. | Polska | Bełchatów | 4,5× tyle razy większy udział seniorów niż w 2003 | 2025 |
| koniec | 13,3–14,8 s | (bez lektora) | powrót do kadru sceny 1 | Bełchatów | – | napis „Jak zmieniła się Twoja gmina?” zamiast tezy |

**Wycięte 1.12 (nagranie to samo, bez nowego lektora):** „Ich udział wzrósł cztery i pół raza, najszybciej wśród gmin powyżej pięciu tysięcy mieszkańców.” (iloraz 4,5× zostaje na ekranie w scenie 3), „Najpewniej to oni są dziś na emeryturze.” (kontekst: najwyżej jedno zdanie) i czytane pytanie „Jak zmieniła się Twoja gmina? Napisz w komentarzu.” (zostaje jako napis). Fakt o najszybszym wzroście (iloraz, gminy powyżej 5 tys.) można podać w odpowiedziach na komentarze.

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi; `napisy.srt` ma 3 zdania (koniec bez lektora nie ma napisu).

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
