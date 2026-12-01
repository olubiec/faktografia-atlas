# 11 – Pojedynek: Gdańsk kontra Gdynia

| Pole | Treść |
|---|---|
| Rama / filar | Pojedynek / Polska podzielona |
| Formuła hooka | Kontrast dwóch miejsc |
| Data publikacji | 2026-12-11 (piątek), 19:30 |
| Wskaźnik i poziom | `dwellings-per-1000`, powiat (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Gdańsk kontra Gdynia.” / „Pięć rund.” → na końcu „Które miasta zestawić następne?” |
| Progi kartogramu | 2,5 / 3,5 / 5 / 8 |
| Liczby – sprawdzone w `public/data` | powiaty (miasta): nowe mieszkania na 1000: 11,8 / 3,6; las: 6,6 / 15,3%; płace: 10 955,78 / 9 792,86 zł; bezrobocie: 3,0 / 2,8%; noclegi na 1000: 7 459 / 1 860,41 (4,0 raza). **3:2 dla Gdańska.** BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | remis 2:2 przed ostatnią rundą |
| Uwaga do mapy i tezy | Runda „seniorzy” z `SERIE.md` zamieniona na bezrobocie: przy seniorach nie ma jasnego „lepiej” (to ocena wieku ludzi). Każda runda ma teraz oczywistego zwycięzcę. Wskaźnik, progi i podpis zmieniają się od sceny; `wynik` + `pojedynek` (generator od commita `cfe5203`). Sprawdź w kadrze, czy etykiety Gdańska i Gdyni na siebie nie nachodzą (w podglądzie stoją blisko). |
| Pytanie końcowe | „Które miasta zestawić następne? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Gdańsk |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,3 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 64)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Gdańsk kontra Gdynia, pięć rund. | Gdańsk + Gdynia | – | – | dwellings-per-1000 |
| 2 | Nowe mieszkania: Gdańsk prawie dwanaście na tysiąc osób, Gdynia niecałe cztery. | – | – / Gdańsk 11,8, Gdynia 3,6 | – | dwellings-per-1000, wynik 1 : 0 |
| 3 | Las: Gdynia ponad piętnaście procent powierzchni, Gdańsk niecałe siedem. | – | – / Gdańsk 6,6, Gdynia 15,3 | – | forest-cover, wynik 1 : 1 |
| 4 | Płace: Gdańsk prawie jedenaście tysięcy brutto, Gdynia niecałe dziesięć. | – | – / Gdańsk 10 956, Gdynia 9 793 | – | avg-wage, wynik 2 : 1 |
| 5 | Bezrobocie: Gdynia dwa przecinek osiem procent, Gdańsk trzy. | – | – / Gdańsk 3,0, Gdynia 2,8 | – | unemployment-rate, wynik 2 : 2 |
| 6 | Noclegi turystów na mieszkańca: Gdańsk ma ich cztery razy więcej. | – | – / Gdańsk 7 459, Gdynia 1 860 | – | tourist-nights-per-1000, wynik 3 : 2 |
| 7 | Wygrywa Gdańsk, trzy do dwóch. | – | – / Gdańsk 7 459, Gdynia 1 860 | – | tourist-nights-per-1000, wynik 3 : 2 |
| 8 | Które miasta zestawić następne? Napisz w komentarzu. | powrót do sceny 1 | – | faktografia.eu (adres zamiast liczby) | tourist-nights-per-1000, wynik 3 : 2 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Gdańsk kontra Gdynia w pięciu liczbach z GUS: mieszkania, las, płace, bezrobocie i turyści. Wynik 3:2.
Które miasta zestawić następne?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #trójmiasto #gdańsk #gdynia #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.”

Plik dla generatora: `11-pojedynek-gdansk-gdynia.json`.
