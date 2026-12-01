# 18 – To czy to?: gdzie więcej czytelników bibliotek – Poznań czy Łódź

Rolka-quiz: jedno pytanie, widz ma ok. 3 s na typ (sceny `zagadka`: mapa neutralna, wartości i legenda jako „?”, pasek odliczania pod tezą), potem odpowiedź i jedno zdanie kontekstu – w tej samej rolce. Bez zwycięzców i bez punktacji miast: pytanie wybrane dlatego, że odpowiedź zaskakuje.

| Pole | Treść |
|---|---|
| Seria (robocza) / filar | To czy to? / Polska w skali |
| Formuła hooka | pytanie A czy B od pierwszej klatki |
| Data publikacji | 2026-12-18 (piątek), 19:30 |
| Wskaźnik i poziom | `library-readers-per-1000`, powiat (Poznań `3064`, Łódź `1061`), rok 2025; scena 4 – rok 2002 |
| **Teza** | „Gdzie więcej czytelników:” / „Poznań czy Łódź?” |
| Progi kartogramu | 100 / 125 / 150 / 250 |
| Liczby – sprawdzone w `public/data` | 2025: Łódź 210 (18. z 380), Poznań 129; 2002: Poznań 194, Łódź 183. Łódź jest wyżej od 2011 r. bez przerwy (w latach 2022–2024 skok do 238 – dlatego mówimy „co piąty”, nie rekord). BDL: **do potwierdzenia** |
| Odpowiedź | ok. 0:10 – Łódź; kontekst: w 2002 r. było odwrotnie |
| Dlaczego zaskakuje | większość obstawi Poznań; dobra wiadomość o Łodzi bez porównywania „kto lepszy” |
| Pytanie końcowe | „Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Łódź |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, generator z trybem `zagadka`): 26,6 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 60)
| # | Lektor | Kamera | Zakreślenie | Liczba pod mapą | Mapa / tryb |
|---|---|---|---|---|---|
| 1 | W którym mieście więcej osób korzysta z bibliotek publicznych: w Poznaniu czy w Łodzi? | Poznań + Łódź |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 2 | Zatrzymaj film i wpisz swój typ w komentarzu. |  |  | – |  **zagadka** (mapa i wartości jako „?”, pasek odliczania) |
| 3 | W Łodzi: dwustu dziesięciu czytelników na tysiąc mieszkańców, czyli co piąty. W Poznaniu stu dwudziestu dziewięciu. |  | Łódź | czytelników bibliotek na 1000 mieszkańców, Łódź |  odsłona |
| 4 | W dwa tysiące drugim roku było odwrotnie: Poznań miał ich więcej niż Łódź. |  | Poznań | czytelników bibliotek na 1000 mieszkańców w 2002 roku, Poznań (rok 2002) |   |
| 5 | Trafiłeś? Jakie pytanie zadać następnym razem? Napisz w komentarzu. | powrót do sceny 1 |  | – |   |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi. Nazwa serii jest tylko roboczą etykietą: nie pada w lektorze i nie ma jej na ekranie.

## Pakiet publikacji
**TikTok / Instagram**
```
W którym mieście więcej osób korzysta z bibliotek publicznych: w Poznaniu czy w Łodzi? Odpowiedź w filmie (ok. 0:10).
Wpisz swój typ, zanim zobaczysz odpowiedź.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #biblioteki #lodz #poznan #faktografia
```
**Przypięty komentarz (TikTok, IG):** „Odpowiedź od 0:10. Wpisz swój typ, zanim obejrzesz.”

**Relacja IG:** rano ankieta „Gdzie więcej czytelników bibliotek? Poznań / Łódź”; wieczorem odpowiedź z rolką.

Plik dla generatora: `18-to-czy-to-poznan-lodz.json`.
