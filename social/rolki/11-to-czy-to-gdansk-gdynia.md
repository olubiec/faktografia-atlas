# 11 – To czy to?: gdzie więcej seniorów – Gdańsk czy Gdynia

Rolka-quiz: jedno pytanie, widz ma ok. 3 s na typ (sceny `zagadka`: mapa neutralna, wartości i legenda jako „?”, pasek odliczania pod tezą), potem odpowiedź i jedno zdanie kontekstu – w tej samej rolce. Bez zwycięzców i bez punktacji miast: pytanie wybrane dlatego, że odpowiedź zaskakuje.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | To czy to? / Polska w skali |
| Formuła hooka | pytanie A czy B od pierwszej klatki |
| Data publikacji | 2026-12-11 (piątek), 19:30 |
| Wskaźnik i poziom | `share-65plus`, powiat (Gdańsk `2261`, Gdynia `2262`), rok 2025; scena 4 – rok 2003 w liczbie pod mapą |
| **Teza** | „Gdzie więcej seniorów:” / „Gdańsk czy Gdynia?” |
| Progi kartogramu | 19 / 21 / 23 / 26 |
| Liczby – sprawdzone w `public/data` | 2025: Gdynia 24,2%, Gdańsk 20,9%; 2003: Gdynia 14,0%, Gdańsk 14,1% (szereg rośnie równo, bez skoków). BDL: **do potwierdzenia** |
| Odpowiedź | ok. 0:10 – Gdynia; kontekst: w 2003 r. oba miasta miały po 14% |
| Dlaczego zaskakuje | Gdynia uchodzi za „młode miasto”, a ma starszych mieszkańców niż Gdańsk; jeszcze 20 lat temu nie było różnicy |
| Uwaga | „seniorzy” = 65 lat i więcej (GUS); bez ocen „lepiej/gorzej” |
| Pytanie końcowe | „Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Gdynia |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 25,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 56)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | Gdzie większa część mieszkańców ma sześćdziesiąt pięć lat albo więcej: w Gdańsku czy w Gdyni? | Gdańsk + Gdynia |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 2 | Zatrzymaj film i wpisz swój typ w komentarzu. |  |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 3 | W Gdyni: ponad dwadzieścia cztery procent. W Gdańsku prawie dwadzieścia jeden. |  | Gdynia | % mieszkańców w wieku 65+, Gdynia |  odsłona |
| 4 | A w dwa tysiące trzecim roku oba miasta miały po czternaście procent seniorów. |  |  | % mieszkańców w wieku 65+ w 2003 roku, Gdynia (rok 2003) |   |
| 5 | Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
Gdzie większa część mieszkańców ma 65 lat albo więcej: w Gdańsku czy w Gdyni? Odpowiedź w filmie (ok. 0:10).
Wpisz swój typ, zanim zobaczysz odpowiedź.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #gdansk #gdynia #ciekawostki #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Odpowiedź od 0:10. Wpisz swój typ, zanim obejrzesz.”

**Relacja IG:** rano ankieta „Gdzie więcej seniorów? Gdańsk / Gdynia”; wieczorem odpowiedź z rolką.

Plik dla generatora: `11-to-czy-to-gdansk-gdynia.json`.
