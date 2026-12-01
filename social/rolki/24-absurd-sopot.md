# 24 – Absurdy w danych: najwięcej seniorów wśród powiatów ma Sopot

Rolka „Absurdy w danych” (robocza nazwa serii – nie pada w rolce): liczba, która brzmi niewiarygodnie, a jest prawdziwa, plus spokojne wyjaśnienie. Ciekawość, nie żart z mieszkańców.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | Absurdy w danych / Polska w skali |
| Formuła hooka | rekord w miejscu, którego nikt nie obstawia |
| Data publikacji | 2026-12-15 (wtorek), 7:30 (test godziny) – w miejsce rolki 15 (Kleszczów, teraz zapas; Kleszczów jest w 4 wpisach na X) |
| Wskaźnik i poziom | `share-65plus`, powiat (Sopot `2264`, hajnowski `2005`), rok 2025; scena 3 – rok 2003 |
| **Teza** | „Najwięcej seniorów wśród” / „powiatów ma Sopot” |
| Progi kartogramu | 19 / 21 / 23 / 26 |
| Liczby – sprawdzone w `public/data` | Sopot 30,4% (1. z 380 powiatów), hajnowski 29,0% (2.), Jelenia Góra 28,5% (3.); Sopot 2003 = 19,3%; mediana powiatów 21,4%. BDL: **do potwierdzenia** |
| Uwaga | nie „najstarszy powiat” (to byłaby mediana wieku), tylko „najwięcej osób 65+”; bez żartów o emerytach. Nie używamy 0,2 nowego mieszkania na 1000 w Sopocie – w 2024 r. było 6,7 (skok jednego roku) |
| Pytanie końcowe | „Ilu seniorów jest u Ciebie? Jak myślisz? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Sopot |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 24,2 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 54)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | W Sopocie ponad trzydzieści procent mieszkańców ma sześćdziesiąt pięć lat albo więcej. | Sopot | Sopot | % mieszkańców w wieku 65+, Sopot |   |
| 2 | To najwięcej spośród wszystkich powiatów w Polsce. Drugi jest hajnowski na Podlasiu. | Sopot + powiat hajnowski |  | – |   |
| 3 | W dwa tysiące trzecim roku seniorów było tu dziewiętnaście procent. | Sopot |  | % mieszkańców w wieku 65+ w 2003 roku, Sopot (rok 2003) |   |
| 4 | W typowym powiecie to dziś nieco ponad dwadzieścia jeden procent. | Polska | – | – |   |
| 5 | Ilu seniorów jest u Ciebie? Jak myślisz? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
Najwięcej seniorów wśród 380 powiatów w Polsce nie ma wiejski powiat na Podlasiu, tylko Sopot: ponad 30% mieszkańców ma 65 lat albo więcej.
Ilu seniorów jest u Ciebie? Jak myślisz?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #sopot #seniorzy #ciekawostki #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Napisz swój powiat – podam, jaka część mieszkańców ma 65+.”

Plik dla generatora: `24-absurd-sopot.json`.
