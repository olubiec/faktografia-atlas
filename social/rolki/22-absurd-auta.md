# 22 – Absurdy w danych: więcej aut niż mieszkańców

Rolka „Absurdy w danych” (robocza nazwa serii – nie pada w rolce): liczba, która brzmi niewiarygodnie, a jest prawdziwa, plus spokojne wyjaśnienie. Ciekawość, nie żart z mieszkańców.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | Absurdy w danych / Polska w skali |
| Formuła hooka | liczba, która brzmi niemożliwie |
| Data publikacji | 2026-12-09 (środa), 7:30 (test godziny) – w miejsce rolki 09 (Bytom, teraz zapas) |
| Wskaźnik i poziom | `cars-per-1000`, powiat (warszawski zachodni `1432`), rok 2025; scena 3 – rok 2009 (pierwszy w danych) |
| **Teza** | „Tu jest więcej aut” / „niż mieszkańców” |
| Progi kartogramu | 600 / 650 / 700 / 800 |
| Liczby – sprawdzone w `public/data` | powiat warszawski zachodni 1 020,5 aut na 1000 mieszkańców (1. z 380), 2009 = 520,8; mediana powiatów 653,7. Powyżej 1000 pierwszy raz w 2025 (2023: 966,9; 2024: 927,2) – mówimy o roku 2025. BDL: **do potwierdzenia** |
| Wyjaśnienie | „najpewniej” rejestracje firm i leasingu (opis wskaźnika na stronie: floty zawyżają wynik) – `ZASADY.md` §2 |
| Pytanie końcowe | „Ile aut jest w Twoim powiecie? Jak myślisz? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Ożarów Mazowiecki |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 28,2 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 63)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | W powiecie warszawskim zachodnim na tysiąc mieszkańców przypada tysiąc dwadzieścia zarejestrowanych samochodów osobowych. | powiat warszawski zachodni | powiat warszawski zachodni | samochodów osobowych na 1000 mieszkańców, powiat warszawski zachodni |   |
| 2 | Czyli więcej aut niż ludzi, licząc razem z dziećmi. |  |  | – |   |
| 3 | W dwa tysiące dziewiątym roku było ich tu nieco ponad pięćset. |  |  | samochodów osobowych na 1000 mieszkańców w 2009 roku, powiat warszawski zachodni (rok 2009) |   |
| 4 | Najpewniej to sprawa rejestracji: firmy i leasing zapisują tu całe floty. | Polska | – | – |   |
| 5 | W typowym powiecie: około sześciuset pięćdziesięciu na tysiąc. |  |  | – |   |
| 6 | Ile aut jest w Twoim powiecie? Jak myślisz? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
W powiecie warszawskim zachodnim jest więcej zarejestrowanych samochodów osobowych niż mieszkańców: 1020 na 1000 osób.
Ile aut jest w Twoim powiecie? Jak myślisz?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #samochody #ciekawostki #mazowsze #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Napisz swój powiat – podam liczbę aut na 1000 mieszkańców.”

Plik dla generatora: `22-absurd-auta.json`.
