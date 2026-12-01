# 21 – Mit (robocza nazwa): wieś się wyludnia

| Pole | Treść |
|---|---|
| Rama / filar | Mit / Mit |
| Formuła hooka | Obalenie mitu |
| Data publikacji | 2026-12-21 (poniedziałek), 7:30 (test godziny) |
| Wskaźnik i poziom | `population`, gmina (rok 2025) |
| **Teza** | „Wieś się wyludnia?” / „Nie każda.” → na końcu „Co jeszcze sprawdzić?” |
| Progi kartogramu | 5000 / 10000 / 20000 / 50000 |
| Liczby – sprawdzone w `public/data` | `population`: Dobra (Szczecińska) 3211012: 2002 = 9 522, 2025 = 31 574 (3,32 raza); Dopiewo 3021052: 11 302 → 37 373 (3,31 raza). Ranking wśród gmin z danymi od 2002 r. (Kosakowo 3,30 odpada – zmiana granic/powierzchni). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | „wieś” pod dużym miastem to dziś przedmieścia (hipoteza) |
| Uwaga do mapy i tezy | Obie gminy są wiejskie (7. cyfra TERYT = 2). |
| Pytanie końcowe | „Co jeszcze sprawdzić? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Dobra (Szczecińska) |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 30,2 s szacunku (zostaje w granicy po nagraniu – prawdziwy lektor jest krótszy); prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 69)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Wiejska gmina Dobra pod Szczecinem w dwa tysiące drugim roku miała ponad dziewięć i pół tysiąca mieszkańców. | Dobra (Szczecińska) | Dobra (Szczecińska) | 9 522 mieszkańców gminy Dobra w 2002 roku | population |
| 2 | Dziś ponad trzydzieści jeden i pół tysiąca, ponad trzy razy więcej. | – | Dobra (Szczecińska) | 31 574 mieszkańców gminy Dobra dziś | population |
| 3 | Podobnie jest w Dopiewie pod Poznaniem: z jedenastu do ponad trzydziestu siedmiu tysięcy. | Dopiewo | Dopiewo | 3,3× tyle razy więcej mieszkańców niż w 2002, gmina Dopiewo | population |
| 4 | To najszybszy wzrost wśród gmin z danymi od dwa tysiące drugiego roku. | Polska | – | 3,3× tyle razy więcej mieszkańców niż w 2002, gmina Dopiewo | population |
| 5 | Najpewniej to ludzie z miasta, którzy budują tu domy. | – | – | 3,3× tyle razy więcej mieszkańców niż w 2002, gmina Dopiewo | population |
| 6 | Co jeszcze sprawdzić? Napisz w komentarzu. | powrót do sceny 1 | Dobra (Szczecińska) | faktografia.eu (adres zamiast liczby) | population |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Nie każda wieś się wyludnia: wiejska gmina Dobra pod Szczecinem ma dziś ponad 3 razy więcej mieszkańców niż w 2002 roku.
Co jeszcze sprawdzić w danych GUS?
Dane: GUS, Bank Danych Lokalnych, 2025. Przyczyna to hipoteza.

#polska #wieś #demografia #szczecin #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `21-mit-wies.json`.
