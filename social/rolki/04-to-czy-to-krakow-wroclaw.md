# 04 – To czy to?: gdzie więcej nowych mieszkań – Kraków czy Wrocław

Rolka-quiz: jedno pytanie, widz ma ok. 3 s na typ (sceny `zagadka`: mapa neutralna, wartości i legenda jako „?”, pasek odliczania pod tezą), potem odpowiedź i jedno zdanie kontekstu – w tej samej rolce. Bez zwycięzców i bez punktacji miast: pytanie wybrane dlatego, że odpowiedź zaskakuje.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | To czy to? / Kasa i mieszkania |
| Formuła hooka | pytanie A czy B od pierwszej klatki |
| Data publikacji | 2026-12-04 (piątek), 19:30 |
| Wskaźnik i poziom | `dwellings-per-1000`, powiat (miasta na prawach powiatu: Kraków `1261`, Wrocław `0264`, Rzeszów `1863`), rok 2025 |
| **Teza** | „Gdzie więcej mieszkań:” / „Kraków czy Wrocław?” (jednostka „nowe mieszkania na 1000 mieszkańców” w linijce pod legendą) |
| Progi kartogramu | 2 / 4 / 6 / 10 |
| Liczby – sprawdzone w `public/data` | Wrocław 11,4 (8. z 380 powiatów), Kraków 9,8 (18.), Rzeszów 15,6 (1. z 380). BDL: **do potwierdzenia** przed nagraniem |
| Odpowiedź | ok. 0:10 – Wrocław; kontekst: najwięcej buduje Rzeszów |
| Dlaczego zaskakuje | Kraków kojarzy się z boomem budowlanym, a na mieszkańca więcej oddaje Wrocław; a obu wyprzedza Rzeszów |
| Pytanie końcowe | „Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Wrocław |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 25,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 56)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | Gdzie oddaje się więcej nowych mieszkań na tysiąc mieszkańców: w Krakowie czy we Wrocławiu? | Kraków + Wrocław |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 2 | Zatrzymaj film i wpisz swój typ w komentarzu. |  |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 3 | Więcej oddaje Wrocław: ponad jedenaście na tysiąc osób. W Krakowie prawie dziesięć. |  | Wrocław | nowych mieszkań na 1000 mieszkańców, Wrocław |  odsłona |
| 4 | A najwięcej spośród wszystkich powiatów w Polsce buduje Rzeszów: ponad piętnaście na tysiąc. | Rzeszów | Rzeszów | nowych mieszkań na 1000 mieszkańców, Rzeszów |   |
| 5 | Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
Gdzie oddaje się więcej nowych mieszkań na mieszkańca: w Krakowie czy we Wrocławiu? Odpowiedź w filmie (ok. 0:10).
Wpisz swój typ, zanim zobaczysz odpowiedź.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #mieszkania #krakow #wroclaw #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Odpowiedź od 0:10. Wpisz swój typ, zanim obejrzesz – i napisz, jakie pytanie zadać następnym razem.”

**Relacja IG:** w dniu premiery rano naklejka-ankieta „Gdzie więcej nowych mieszkań na mieszkańca? Kraków / Wrocław”; wieczorem relacja z rolką i odpowiedzią (ten sam dzień).

Plik dla generatora: `04-to-czy-to-krakow-wroclaw.json`.
