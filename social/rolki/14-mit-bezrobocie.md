# 14 – Mit (robocza nazwa): najmniej bezrobotnych jest w Warszawie

| Pole | Treść |
|---|---|
| Rama / filar | Mit / Mit |
| Formuła hooka | Obalenie mitu |
| Data publikacji | **zapas** (bez terminu; 14.12 zajmuje rolka 23 – przedszkola; najniższe bezrobocie w powiecie poznańskim jest już w ankiecie na X, wpis 6) |
| Wskaźnik i poziom | `unemployment-rate`, powiat (rok 2025) |
| **Teza** | „Najmniej bezrobotnych” / „w Warszawie? Nie.” → na końcu „Co jeszcze sprawdzić?” |
| Progi kartogramu | 4 / 6 / 8 / 11 |
| Liczby – sprawdzone w `public/data` | `unemployment-rate` (powiaty): poznański 1,2%, Poznań 1,4%, Warszawa 1,5%, szydłowiecki 22,1% (18,4 raza więcej niż poznański). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | najwyższe bezrobocie też na Mazowszu |
| Uwaga do mapy i tezy | Kartogram powiatów. |
| Pytanie końcowe | „Co jeszcze sprawdzić? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Poznań |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 24,1 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 54)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Najniższe bezrobocie wśród powiatów ma powiat poznański: jeden przecinek dwa procent. | powiat poznański | powiat poznański | 1,2 % – stopa bezrobocia, powiat poznański | unemployment-rate |
| 2 | Tuż za nim jest sam Poznań, a dopiero potem Warszawa. | – | powiat poznański / Poznań 1,4 | 1,2 % – stopa bezrobocia, powiat poznański | unemployment-rate |
| 3 | W stolicy bezrobocie wynosi półtora procent. | Warszawa | Warszawa | 1,5 % – stopa bezrobocia w Warszawie | unemployment-rate |
| 4 | Najwyższe jest w powiecie szydłowieckim, też na Mazowszu: ponad dwadzieścia dwa procent. | powiat szydłowiecki | powiat szydłowiecki | 22,1 % – stopa bezrobocia, powiat szydłowiecki | unemployment-rate |
| 5 | To ponad osiemnaście razy więcej niż pod Poznaniem. | – | powiat szydłowiecki | 18× tyle razy wyższe bezrobocie niż w powiecie poznańskim | unemployment-rate |
| 6 | Co jeszcze sprawdzić? Napisz w komentarzu. | powrót do sceny 1 | powiat poznański | faktografia.eu (adres zamiast liczby) | unemployment-rate |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najniższe bezrobocie w Polsce nie jest w Warszawie, tylko w powiecie poznańskim: 1,2%. Najwyższe – w szydłowieckim na Mazowszu.
Co jeszcze sprawdzić w danych GUS?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #praca #bezrobocie #poznań #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `14-mit-bezrobocie.json`.
