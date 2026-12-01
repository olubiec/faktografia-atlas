# 18 – Pojedynek: Poznań kontra Łódź

| Pole | Treść |
|---|---|
| Rama / filar | Pojedynek / Polska podzielona |
| Formuła hooka | Kontrast dwóch miejsc |
| Data publikacji | 2026-12-18 (piątek), 7:30 (test godziny) |
| Wskaźnik i poziom | `unemployment-rate`, powiat (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Poznań kontra Łódź.” / „Pięć rund.” → na końcu „Które miasta zestawić następne?” |
| Progi kartogramu | 4 / 6 / 8 / 11 |
| Liczby – sprawdzone w `public/data` | powiaty (miasta): bezrobocie 1,4 / 5,5%; firmy na 10 tys. 2576 / 1703 (1,5 raza); czytelnicy na 1000: 129 / 210; płace 10 284,81 / 9 367 zł; nowe mieszkania na 1000: 10,5 / 9,0. **4:1 dla Poznania.** BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | Łódź wygrywa bibliotekami – podkreślone, żeby nie było wyśmiewania |
| Uwaga do mapy i tezy | Runda „seniorzy” z `SERIE.md` zamieniona na płace (jak w Gdańsku – bez oceniania wieku). Wynik bez zmian: 4:1. |
| Pytanie końcowe | „Które miasta zestawić następne?” |
| Lokalizacja posta (IG) | Łódź |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 30,5 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 67)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Poznań kontra Łódź, pięć rund. | Poznań + Łódź | – | – | unemployment-rate |
| 2 | Bezrobocie: Poznań niecałe półtora procent, Łódź pięć i pół. | – | – / Poznań 1,4, Łódź 5,5 | – | unemployment-rate, wynik 1 : 0 |
| 3 | Firmy: Poznań ma ich na mieszkańca półtora raza więcej niż Łódź. | – | – / Poznań 2 576, Łódź 1 703 | – | regon-per-10k, wynik 2 : 0 |
| 4 | Biblioteki: w Łodzi czyta co piąty mieszkaniec, w Poznaniu co ósmy. | – | – / Poznań 129, Łódź 210 | – | library-readers-per-1000, wynik 2 : 1 |
| 5 | Płace: Poznań ponad dziesięć tysięcy brutto, Łódź niecałe dziewięć i pół. | – | – / Poznań 10 285, Łódź 9 367 | – | avg-wage, wynik 3 : 1 |
| 6 | Nowe mieszkania: Poznań dziesięć i pół na tysiąc osób, Łódź dziewięć. | – | – / Poznań 10,5, Łódź 9,0 | – | dwellings-per-1000, wynik 4 : 1 |
| 7 | Wygrywa Poznań, cztery do jednego. | – | – / Poznań 10,5, Łódź 9,0 | – | dwellings-per-1000, wynik 4 : 1 |
| 8 | Które miasta zestawić następne? | powrót do sceny 1 | – | faktografia.eu (adres zamiast liczby) | dwellings-per-1000, wynik 4 : 1 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Poznań kontra Łódź w pięciu liczbach z GUS. Poznań wygrywa 4:1, ale w bibliotekach lepsza jest Łódź.
Które miasta zestawić następne?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #poznań #łódź #miasta #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.”

Plik dla generatora: `18-pojedynek-poznan-lodz.json`.
