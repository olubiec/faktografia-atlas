# 19 – Zgadnij: gdzie mieszkania są największe

| Pole | Treść |
|---|---|
| Rama / filar | Zgadnij / Rekordy / Kasa |
| Formuła hooka | Zgadnij |
| Data publikacji | 2026-12-19 (sobota), 19:30 |
| Wskaźnik i poziom | `dwelling-area-per-person`, gmina (rok 2025) |
| **Teza** | „Zgadnij, gdzie jest” / „najwięcej m² na osobę” → na końcu „Zgadłeś? Napisz, co obstawiałeś.” |
| Progi kartogramu | 29 / 32 / 35 / 41 |
| Liczby – sprawdzone w `public/data` | `dwelling-area-per-person`: Dziwnów 97,1 m², Mielno 95,5 m², mediana gmin 32,1 m². BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | mieszkania wakacyjne – dużo lokali, mało zameldowanych (mówimy to w rolce) |
| Uwaga do mapy i tezy | Scena 1 bez kółka (zagadka). |
| Pytanie końcowe | „Zgadłeś? Napisz, co obstawiałeś.” |
| Lokalizacja posta (IG) | Dziwnów |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 23,4 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 51)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | W której gminie na jednego mieszkańca przypada najwięcej metrów kwadratowych mieszkania? | Polska | – | – | dwelling-area-per-person |
| 2 | W typowej gminie są to trzydzieści dwa metry na osobę. | – | – | – | dwelling-area-per-person |
| 3 | Rekordzista to Dziwnów nad morzem: dziewięćdziesiąt siedem metrów na osobę. | Dziwnów | Dziwnów | 97 m² mieszkania na mieszkańca, gmina Dziwnów | dwelling-area-per-person |
| 4 | Drugie jest Mielno, dziewięćdziesiąt sześć metrów. | Mielno | Mielno | 96 m² mieszkania na mieszkańca, gmina Mielno | dwelling-area-per-person |
| 5 | Najpewniej to mieszkania wakacyjne: dużo lokali, a mało zameldowanych mieszkańców. | – | Mielno | 96 m² mieszkania na mieszkańca, gmina Mielno | dwelling-area-per-person |
| 6 | Zgadłeś? Napisz, co obstawiałeś. | powrót do sceny 1 | Mielno | faktografia.eu (adres zamiast liczby) | dwelling-area-per-person |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Najwięcej metrów mieszkania na osobę w Polsce ma Dziwnów: 97 m². Typowa gmina – 32 m².
Zgadłeś? Napisz, co obstawiałeś.
Dane: GUS, Bank Danych Lokalnych, 2025. Najpewniej mieszkania wakacyjne (meldunek).

#polska #mieszkania #morze #dziwnów #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.”

Plik dla generatora: `19-zgadnij-mieszkania.json`.
