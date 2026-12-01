# 23 – Absurdy w danych: dwie gminy, jedna nazwa, przedszkola 173% i 20%

Rolka „Absurdy w danych” (robocza nazwa serii – nie pada w rolce): liczba, która brzmi niewiarygodnie, a jest prawdziwa, plus spokojne wyjaśnienie. Ciekawość, nie żart z mieszkańców.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | Absurdy w danych / Polska w skali |
| Formuła hooka | dwie skrajności obok siebie |
| Data publikacji | 2026-12-14 (poniedziałek), 19:30 – w miejsce rolki 14 (bezrobocie, teraz zapas; ta sama liczba jest już w ankiecie na X, wpis 6) |
| Wskaźnik i poziom | `preschool-3-6`, gmina (Wysokie Mazowieckie miasto `2013011`, gmina wiejska `2013102`, Podkowa Leśna `1405021`), rok 2025 |
| **Teza** | „Dwie gminy, jedna nazwa:” / „przedszkola 173% i 20%” |
| Progi kartogramu | 70 / 85 / 100 / 130 |
| Liczby – sprawdzone w `public/data` | miasto Wysokie Mazowieckie 173,3 (3. z 2479), gmina wiejska 20,1 (ostatnia, 2479.); Podkowa Leśna 211,3 (1.); mediana gmin 87,9. Gmina wiejska jest nisko od lat (2022–2025: 19,9 / 18,5 / 18,9 / 20,1). BDL: **do potwierdzenia** |
| Wyjaśnienie | wskaźnik to dzieci w przedszkolach na terenie gminy na 100 dzieci w wieku 3–6 lat tam mieszkających; dzieci ze wsi chodzą do przedszkoli w mieście („najpewniej”) |
| Pytanie końcowe | „Jak jest w Twojej gminie? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Wysokie Mazowieckie |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 28,6 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 64)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | Wysokie Mazowieckie to dwie gminy: miasto i gmina wiejska dookoła. | Wysokie Mazowieckie + Wysokie Mazowieckie |  | – |   |
| 2 | Do przedszkoli w mieście chodzi sto siedemdziesiąt troje dzieci na każde sto, które tu mieszkają. |  | Wysokie Mazowieckie | dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, miasto Wysokie Mazowieckie |   |
| 3 | W gminie wiejskiej tylko dwadzieścia na sto, najmniej w Polsce. |  | Wysokie Mazowieckie | dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, gmina wiejska Wysokie Mazowieckie |   |
| 4 | Najpewniej dzieci ze wsi chodzą do przedszkola w mieście i tam są liczone. |  |  | – |   |
| 5 | Rekord ma Podkowa Leśna: ponad dwieście na sto. | Podkowa Leśna | Podkowa Leśna | dzieci w przedszkolach na 100 dzieci w wieku 3–6 lat, Podkowa Leśna |   |
| 6 | Jak jest w Twojej gminie? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
Wysokie Mazowieckie to dwie gminy: w mieście do przedszkoli chodzi 173 dzieci na każde 100 mieszkających, w gminie wiejskiej obok 20. Najpewniej dzieci ze wsi chodzą do przedszkoli w mieście.
Jak jest w Twojej gminie?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #przedszkole #podlasie #ciekawostki #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – sprawdzę, ile dzieci chodzi tam do przedszkola.”

Plik dla generatora: `23-absurd-przedszkola.json`.
